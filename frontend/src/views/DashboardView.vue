<script setup lang="ts">
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useIndicatorsStore } from '@/stores'
import { PageHeader, KpiCard, LoadingSpinner, ErrorMessage } from '@/components/common'
import { LineChart } from '@/components/charts'

const { t } = useI18n()
const indicatorsStore = useIndicatorsStore()

onMounted(() => {
  indicatorsStore.fetchDashboardData()
})

function handleRetry() {
  indicatorsStore.clearError()
  indicatorsStore.fetchDashboardData()
}
</script>

<template>
  <div>
    <PageHeader 
      :title="t('dashboard.title')" 
      :subtitle="t('dashboard.last12Months')" 
    />

    <div v-if="indicatorsStore.loading && !indicatorsStore.hasData" class="flex justify-center py-12">
      <LoadingSpinner size="lg" />
    </div>

    <ErrorMessage 
      v-else-if="indicatorsStore.error" 
      :message="indicatorsStore.error"
      @retry="handleRetry"
    />

    <template v-else-if="indicatorsStore.kpiSummary">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard
          :title="t('dashboard.unemployment')"
          :value="indicatorsStore.kpiSummary.unemployment.value"
          :change="indicatorsStore.kpiSummary.unemployment.change"
          :trend="indicatorsStore.kpiSummary.unemployment.trend"
          format="percent"
          invert-trend
        />
        <KpiCard
          :title="t('dashboard.jobPostings')"
          :value="indicatorsStore.kpiSummary.jobPostings.value"
          :change="indicatorsStore.kpiSummary.jobPostings.change"
          :trend="indicatorsStore.kpiSummary.jobPostings.trend"
          format="number"
        />
        <KpiCard
          :title="t('dashboard.participation')"
          :value="indicatorsStore.kpiSummary.participation.value"
          :change="indicatorsStore.kpiSummary.participation.change"
          :trend="indicatorsStore.kpiSummary.participation.trend"
          format="percent"
        />
        <KpiCard
          :title="t('dashboard.avgWage')"
          :value="indicatorsStore.kpiSummary.avgWage.value"
          :change="indicatorsStore.kpiSummary.avgWage.change"
          :trend="indicatorsStore.kpiSummary.avgWage.trend"
          format="currency"
        />
      </div>

      <LineChart
        v-if="indicatorsStore.unemploymentTrend"
        :data="indicatorsStore.unemploymentTrend.data"
        :title="t('dashboard.unemploymentTrend')"
        color="#ef4444"
        height="350px"
      />
    </template>
  </div>
</template>
