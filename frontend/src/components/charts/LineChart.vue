<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart as ELineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import type { TimeSeriesPoint } from '@/types'

use([CanvasRenderer, ELineChart, GridComponent, TooltipComponent, LegendComponent])

const props = defineProps<{
  data: TimeSeriesPoint[]
  title?: string
  color?: string
  height?: string
}>()

const option = computed(() => ({
  tooltip: {
    trigger: 'axis',
    formatter: (params: any) => {
      const point = params[0]
      return `${point.name}: ${point.value}%`
    },
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    data: props.data.map(d => d.date),
    axisLine: { lineStyle: { color: '#e2e8f0' } },
    axisLabel: { color: '#64748b' },
  },
  yAxis: {
    type: 'value',
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: '#e2e8f0' } },
    axisLabel: { 
      color: '#64748b',
      formatter: '{value}%',
    },
  },
  series: [
    {
      type: 'line',
      data: props.data.map(d => d.value),
      smooth: true,
      lineStyle: { color: props.color || '#3b82f6', width: 3 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: props.color ? `${props.color}40` : '#3b82f640' },
            { offset: 1, color: props.color ? `${props.color}05` : '#3b82f605' },
          ],
        },
      },
      symbol: 'circle',
      symbolSize: 6,
      itemStyle: { color: props.color || '#3b82f6' },
    },
  ],
}))
</script>

<template>
  <div class="card">
    <h3 v-if="title" class="text-lg font-semibold text-dashboard-text mb-4">{{ title }}</h3>
    <v-chart 
      :option="option" 
      :style="{ height: height || '300px', width: '100%' }" 
      autoresize 
    />
  </div>
</template>
