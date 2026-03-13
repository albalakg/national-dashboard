<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart as ELineChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { useUiStore } from '@/stores'
import type { Skill } from '@/types'

use([CanvasRenderer, ELineChart, GridComponent])

const props = defineProps<{
  skill: Skill
  rank?: number
}>()

const uiStore = useUiStore()

const skillName = computed(() => 
  uiStore.locale === 'he' ? props.skill.nameHe : props.skill.name
)

const trendClass = computed(() => {
  if (props.skill.trend === 'up') return 'text-green-600'
  if (props.skill.trend === 'down') return 'text-red-600'
  return 'text-gray-500'
})

const trendIcon = computed(() => {
  if (props.skill.trend === 'up') return '↑'
  if (props.skill.trend === 'down') return '↓'
  return '→'
})

const sparklineOption = computed(() => ({
  grid: {
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  xAxis: {
    type: 'category' as const,
    show: false,
    data: props.skill.trendData.map(d => d.date),
  },
  yAxis: {
    type: 'value' as const,
    show: false,
    min: Math.min(...props.skill.trendData.map(d => d.value)) * 0.9,
  },
  series: [
    {
      type: 'line',
      data: props.skill.trendData.map(d => d.value),
      smooth: true,
      symbol: 'none',
      lineStyle: {
        color: props.skill.trend === 'up' ? '#22c55e' : props.skill.trend === 'down' ? '#ef4444' : '#6b7280',
        width: 2,
      },
      areaStyle: {
        color: props.skill.trend === 'up' 
          ? 'rgba(34, 197, 94, 0.1)' 
          : props.skill.trend === 'down' 
            ? 'rgba(239, 68, 68, 0.1)' 
            : 'rgba(107, 114, 128, 0.1)',
      },
    },
  ],
}))

function formatNumber(value: number): string {
  return value.toLocaleString()
}
</script>

<template>
  <div class="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
    <div 
      v-if="rank" 
      class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
      :class="rank <= 3 ? 'bg-primary-100 text-primary-700' : 'bg-gray-200 text-gray-600'"
    >
      {{ rank }}
    </div>
    
    <div class="flex-1 min-w-0">
      <p class="font-medium text-dashboard-text">{{ skillName }}</p>
      <p class="text-xs text-dashboard-muted">
        {{ formatNumber(skill.demand) }} demand
      </p>
    </div>
    
    <div class="w-20 h-8 flex-shrink-0">
      <v-chart 
        :option="sparklineOption" 
        style="height: 32px; width: 80px;" 
        autoresize 
      />
    </div>
    
    <div class="flex items-center gap-1 text-sm font-semibold min-w-[60px] justify-end" :class="trendClass">
      <span>{{ trendIcon }}</span>
      <span>{{ skill.demandChange >= 0 ? '+' : '' }}{{ skill.demandChange.toFixed(1) }}%</span>
    </div>
  </div>
</template>
