<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  value: number | string
  change?: number
  trend?: 'up' | 'down' | 'stable'
  format?: 'number' | 'percent' | 'currency'
  invertTrend?: boolean
}>()

const formattedValue = computed(() => {
  if (typeof props.value === 'string') return props.value
  
  switch (props.format) {
    case 'percent':
      return `${props.value.toFixed(1)}%`
    case 'currency':
      return `₪${props.value.toLocaleString()}`
    default:
      return props.value.toLocaleString()
  }
})

const formattedChange = computed(() => {
  if (props.change === undefined) return ''
  const sign = props.change >= 0 ? '+' : ''
  return `${sign}${props.change.toFixed(1)}%`
})

const trendColor = computed(() => {
  if (!props.trend || props.trend === 'stable') return 'text-dashboard-muted'
  
  const isPositive = props.trend === 'up'
  const invertLogic = props.invertTrend
  
  if (invertLogic) {
    return isPositive ? 'text-red-600' : 'text-green-600'
  }
  return isPositive ? 'text-green-600' : 'text-red-600'
})

const trendIcon = computed(() => {
  if (props.trend === 'up') return '↑'
  if (props.trend === 'down') return '↓'
  return '→'
})
</script>

<template>
  <div class="kpi-card">
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <p class="kpi-label">{{ title }}</p>
        <p class="kpi-value mt-2">{{ formattedValue }}</p>
      </div>
      <div 
        v-if="change !== undefined" 
        class="kpi-trend"
        :class="trendColor"
      >
        <span>{{ trendIcon }}</span>
        <span>{{ formattedChange }}</span>
      </div>
    </div>
  </div>
</template>
