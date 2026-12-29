<template>
  <article class="project">
    <header>
      <div class="project-heading">
        <component
          :is="featured ? 'h2' : 'h3'"
          class="project-title"
          :class="{ 'project-title--featured': featured }"
        >
          {{ project.title }}
        </component>
        <span class="status" :class="`status--${project.status.tone}`">{{
          project.status.label
        }}</span>
      </div>
      <p class="project-subtitle muted">{{ project.subtitle }}</p>
    </header>

    <div class="project-body">
      <p class="project-description">{{ project.description }}</p>
      <p class="project-tech muted">{{ project.technologies.join(', ') }}</p>

      <div class="project-actions">
        <v-btn
          v-for="link in project.links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          color="link"
          size="large"
          :variant="link.primary ? 'flat' : 'outlined'"
        >
          {{ link.label }}
        </v-btn>
      </div>
    </div>

    <div class="project-evidence">
      <result-chart
        v-if="project.comparison"
        :comparison="project.comparison"
      />
      <img
        v-else-if="project.image"
        :src="project.image.src"
        :alt="project.image.alt"
        loading="lazy"
        class="project-image"
      />

      <dl class="metrics">
        <div v-for="metric in project.metrics" :key="metric.label">
          <dt class="metric-label muted">{{ metric.label }}</dt>
          <dd class="metric-value">{{ metric.value }}</dd>
        </div>
      </dl>
    </div>

    <details class="project-details">
      <summary>Technical details</summary>
      <ul>
        <li v-for="feature in project.features" :key="feature">
          {{ feature }}
        </li>
      </ul>
    </details>
  </article>
</template>

<script>
import ResultChart from '@/components/projects/ResultChart.vue';

export default {
  name: 'project-card',
  components: {
    ResultChart,
  },
  props: {
    // See `@/data/projects` for the expected shape.
    project: {
      type: Object,
      required: true,
    },
    // Larger title, one heading level up.
    featured: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.project {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  padding: clamp(1.75rem, 5vw, 3rem) 0;
  border-top: var(--hairline);
}

.project-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 1rem;
}

.project-title {
  font-size: var(--font-card-title);
  font-weight: 500;
  line-height: 1.25;
  overflow-wrap: break-word;
}

.project-title--featured {
  font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
}

.project-subtitle {
  margin-top: 0.25rem;
  line-height: 1.5;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--font-meta);
  color: rgb(var(--v-theme-muted));
  white-space: nowrap;
}

.status::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(var(--v-theme-on-surface), 0.4);
}

.status--live::before {
  background-color: #16a34a;
}

.status--progress::before {
  background-color: #d97706;
}

.project-description {
  max-width: 68ch;
  line-height: 1.65;
}

.project-tech {
  margin-top: 1rem;
  font-size: var(--font-small);
  line-height: 1.5;
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.project-image {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-card);
  object-fit: cover;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
  gap: 1rem 1.25rem;
}

.metrics:not(:first-child) {
  margin-top: 1.25rem;
}

.metrics > div {
  /* The label comes first for screen readers, the figure first by eye. */
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}

.metric-value {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.3;
}

.metric-label {
  margin-top: 0.25rem;
  font-size: var(--font-meta);
  line-height: 1.4;
}

.project-details summary {
  /* Hugs its text, but stays tall enough to tap. */
  width: fit-content;
  padding: 0.75rem 0.5rem 0.75rem 0;
  font-size: var(--font-small);
  font-weight: 500;
  line-height: 20px;
  color: rgb(var(--v-theme-link));
  cursor: pointer;
}

.project-details ul {
  max-width: 76ch;
  padding: 0.25rem 0 0 1.25rem;
}

.project-details li {
  font-size: 0.9375rem;
  line-height: 1.6;
}

.project-details li + li {
  margin-top: 0.5rem;
}

@media (min-width: 900px) {
  .project {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto auto 1fr;
    column-gap: 3.5rem;
  }

  .project > header {
    grid-column: 1 / -1;
  }

  /* Lets the details sit right under the text, however tall the chart is. */
  .project-evidence {
    grid-row: 2 / span 2;
    grid-column: 2;
  }
}
</style>
