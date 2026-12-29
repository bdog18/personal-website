<template>
  <figure class="chart">
    <figcaption class="chart-title">{{ comparison.title }}</figcaption>

    <ul class="chart-rows">
      <li v-for="row in comparison.rows" :key="row.label">
        <div class="chart-row-text">
          <span>{{ row.label }}</span>
          <span class="chart-value">{{ row.display }}</span>
        </div>
        <!-- Decorative: the text above already carries the value. -->
        <div class="chart-track" aria-hidden="true">
          <div
            class="chart-bar"
            :class="{ 'chart-bar--result': row.result }"
            :style="{ width: percent(row.value) }"
          ></div>
          <div class="chart-baseline" :style="{ left: baselineAt }"></div>
        </div>
      </li>
    </ul>

    <p class="chart-key muted">
      <span class="chart-key-line" aria-hidden="true"></span>Baseline
    </p>
    <p v-if="comparison.note" class="chart-note muted">{{ comparison.note }}</p>
  </figure>
</template>

<script>
export default {
  name: 'result-chart',
  props: {
    // See `comparison` in `@/data/projects`. Bars always start at zero.
    comparison: {
      type: Object,
      required: true,
    },
  },
  computed: {
    baselineAt() {
      return this.percent(
        this.comparison.rows.find((row) => row.baseline).value,
      );
    },
  },
  methods: {
    percent(value) {
      return `${(value / this.comparison.max) * 100}%`;
    },
  },
};
</script>

<style scoped>
.chart {
  padding: var(--content-padding);
  border: var(--hairline);
  border-radius: var(--radius-card);
  background-color: rgb(var(--v-theme-surface));
}

.chart-title {
  font-weight: 500;
  line-height: 1.4;
}

.chart-rows {
  display: grid;
  gap: 1.25rem;
  margin-top: 1.25rem;
  padding: 0;
  list-style: none;
}

.chart-row-text {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  font-size: var(--font-small);
  line-height: 1.4;
}

.chart-value {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 500;
}

.chart-track {
  position: relative;
  height: 12px;
  margin-top: 0.5rem;
  border-radius: 4px;
  background-color: rgb(var(--v-theme-raised));
}

.chart-bar {
  height: 100%;
  border-radius: 4px;
  background-color: rgba(var(--v-theme-on-surface), 0.35);
}

.chart-bar--result {
  background-color: rgb(var(--v-theme-link));
}

/* The site's signature: every measured result is read against its baseline. */
.chart-baseline {
  position: absolute;
  top: -4px;
  bottom: -4px;
  width: 2px;
  margin-left: -1px;
  background-color: rgb(var(--v-theme-on-surface));
  box-shadow: 0 0 0 1px rgb(var(--v-theme-surface));
}

.chart-key {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.25rem;
  font-size: var(--font-meta);
}

.chart-key-line {
  width: 2px;
  height: 14px;
  background-color: rgb(var(--v-theme-on-surface));
}

.chart-note {
  margin-top: 0.5rem;
  font-size: var(--font-meta);
  line-height: 1.5;
}
</style>
