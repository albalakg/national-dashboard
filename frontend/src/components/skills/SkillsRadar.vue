<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { RadarChart as ERadarChart } from 'echarts/charts'
import { RadarComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { useUiStore } from '@/stores'

use([CanvasRenderer, ERadarChart, RadarComponent, TooltipComponent, LegendComponent])

interface CategoryData {
  category: string
  name: string
  nameHe: string
  value: number
}

const props = defineProps<{
  data: CategoryData[]
  title?: string
  height?: string
}>()

const uiStore = useUiStore()

const option = computed(() => {
  const maxValue = Math.max(...props.data.map(d => d.value))
  
  return {
    tooltip: {
      trigger: 'item',
    },
    radar: {
      indicator: props.data.map(d => ({
        name: uiStore.locale === 'he' ? d.nameHe : d.name,
        max: maxValue * 1.2,
      })),
      shape: 'polygon',
      splitNumber: 5,
      axisName: {
        color: '#64748b',
        fontSize: 12,
      },
      splitLine: {
        lineStyle: { color: '#e2e8f0' },
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(59, 130, 246, 0.02)', 'rgba(59, 130, 246, 0.05)'],
        },
      },
      axisLine: {
        lineStyle: { color: '#e2e8f0' },
      },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: props.data.map(d => d.value),
            name: 'Demand',
            areaStyle: {
              color: 'rgba(59, 130, 246, 0.3)',
            },
            lineStyle: {
              color: '#3b82f6',
              width: 2,
            },
            itemStyle: {
              color: '#3b82f6',
            },
          },
        ],
      },
    ],
  }
})
</script>

<template>
  <div class="card">
    <h3 v-if="title" class="text-lg font-semibold text-dashboard-text mb-4">{{ title }}</h3>
    <v-chart 
      :option="option" 
      :style="{ height: height || '350px', width: '100%' }" 
      autoresize 
    />
  </div>
</template>
