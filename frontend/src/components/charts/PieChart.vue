<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart as EPieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, EPieChart, TooltipComponent, LegendComponent])

interface PieDataItem {
  name: string
  value: number
}

const props = defineProps<{
  data: PieDataItem[]
  title?: string
  height?: string
  showLegend?: boolean
  donut?: boolean
}>()

const colors = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  '#06b6d4', '#ec4899', '#84cc16', '#f97316', '#6366f1',
  '#14b8a6', '#eab308', '#a855f7', '#22c55e', '#0ea5e9',
]

const option = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)',
  },
  legend: props.showLegend ? {
    orient: 'vertical',
    left: 'left',
    textStyle: { color: '#64748b' },
  } : undefined,
  series: [
    {
      type: 'pie',
      radius: props.donut ? ['40%', '70%'] : '70%',
      center: ['50%', '50%'],
      data: props.data.map((d, i) => ({
        ...d,
        itemStyle: { color: colors[i % colors.length] },
      })),
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
      label: {
        formatter: '{b}\n{d}%',
        color: '#64748b',
      },
    },
  ],
}))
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
