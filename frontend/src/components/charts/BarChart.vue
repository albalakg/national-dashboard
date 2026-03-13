<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart as EBarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, EBarChart, GridComponent, TooltipComponent])

interface BarDataItem {
  name: string
  value: number
}

const props = defineProps<{
  data: BarDataItem[]
  title?: string
  color?: string
  height?: string
  horizontal?: boolean
  valueFormatter?: (value: number) => string
}>()

const option = computed(() => {
  const categoryAxis = {
    type: 'category' as const,
    data: props.data.map(d => d.name),
    axisLine: { lineStyle: { color: '#e2e8f0' } },
    axisLabel: { color: '#64748b', interval: 0, rotate: props.horizontal ? 0 : 30 },
  }
  
  const valueAxis = {
    type: 'value' as const,
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: '#e2e8f0' } },
    axisLabel: { color: '#64748b' },
  }

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const point = params[0]
        const value = props.valueFormatter 
          ? props.valueFormatter(point.value) 
          : point.value
        return `${point.name}: ${value}`
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: props.horizontal ? valueAxis : categoryAxis,
    yAxis: props.horizontal ? categoryAxis : valueAxis,
    series: [
      {
        type: 'bar',
        data: props.data.map(d => d.value),
        itemStyle: { 
          color: props.color || '#3b82f6',
          borderRadius: props.horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
        },
        barMaxWidth: 40,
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
      :style="{ height: height || '300px', width: '100%' }" 
      autoresize 
    />
  </div>
</template>
