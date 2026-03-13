<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart as EBarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores'
import type { SkillsGapData } from '@/types'

use([CanvasRenderer, EBarChart, GridComponent, TooltipComponent, LegendComponent])

const props = defineProps<{
  data: SkillsGapData[]
  title?: string
  height?: string
}>()

const { t } = useI18n()
const uiStore = useUiStore()

function getSkillName(skill: { name: string; nameHe: string }) {
  return uiStore.locale === 'he' ? skill.nameHe : skill.name
}

const option = computed(() => {
  const topGaps = props.data.slice(0, 8)
  
  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const skill = topGaps[params[0].dataIndex]
        return `
          <strong>${getSkillName(skill.skill)}</strong><br/>
          ${t('skills.demand')}: ${skill.skill.demand.toLocaleString()}<br/>
          ${t('skills.supply')}: ${skill.skill.supply.toLocaleString()}<br/>
          ${t('skills.gap')}: ${skill.gap.toLocaleString()} (${skill.gapPercent.toFixed(1)}%)
        `
      },
    },
    legend: {
      data: [t('skills.demand'), t('skills.supply')],
      bottom: 0,
      textStyle: { color: '#64748b' },
    },
    grid: {
      left: '3%',
      right: '4%',
      top: '3%',
      bottom: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'value' as const,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'category' as const,
      data: topGaps.map(d => getSkillName(d.skill)),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
      inverse: true,
    },
    series: [
      {
        name: t('skills.demand'),
        type: 'bar',
        data: topGaps.map(d => d.skill.demand),
        itemStyle: { color: '#3b82f6', borderRadius: [0, 4, 4, 0] },
        barMaxWidth: 20,
      },
      {
        name: t('skills.supply'),
        type: 'bar',
        data: topGaps.map(d => d.skill.supply),
        itemStyle: { color: '#22c55e', borderRadius: [0, 4, 4, 0] },
        barMaxWidth: 20,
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
      :style="{ height: height || '400px', width: '100%' }" 
      autoresize 
    />
  </div>
</template>
