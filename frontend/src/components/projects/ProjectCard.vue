<template>
  <!-- Secondary links deliberately take no `color`: the dark theme's primary
       (#12429b) sits at roughly 1.4:1 against the card surface, so an outlined
       primary button all but vanishes there. Inheriting the surface text color
       stays legible in both themes and keeps the live-demo button dominant. -->
  <v-card
    class="project-card"
    :class="{ 'project-card--featured': featured }"
    :style="{ '--cover-gradient': project.cover.gradient }"
    elevation="4"
    hover
  >
    <div class="project-layout">
      <!-- Cover. There are no screenshots yet, so a gradient + icon panel
           stands in; setting `cover.image` on the project swaps a real one in
           without touching this component. -->
      <div
        class="project-cover"
        :class="{ 'project-cover--photo': project.cover.image }"
      >
        <v-img
          v-if="project.cover.image"
          :src="project.cover.image"
          :alt="project.cover.alt"
          cover
          class="cover-image"
        />
        <v-icon v-else class="cover-icon">{{ project.cover.icon }}</v-icon>

        <div v-if="featured" class="featured-badge">
          <v-icon class="featured-badge-icon">mdi-star-four-points</v-icon>
          <span>Featured Project</span>
        </div>

        <v-chip
          size="small"
          class="status-chip"
          :class="`status-chip--${project.status.tone}`"
        >
          {{ project.status.label }}
        </v-chip>

        <div class="cover-tech">
          <span
            v-for="tech in project.technologies"
            :key="tech"
            class="tech-chip"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <!-- Body -->
      <div class="project-body">
        <div class="project-heading">
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-subtitle">{{ project.subtitle }}</p>
        </div>

        <p class="project-description">{{ project.description }}</p>

        <div
          v-if="project.metrics && project.metrics.length"
          class="metric-row"
        >
          <div
            v-for="metric in project.metrics"
            :key="metric.label"
            class="metric"
          >
            <span class="metric-value">{{ metric.value }}</span>
            <span class="metric-label">{{ metric.label }}</span>
          </div>
        </div>

        <div v-if="project.features && project.features.length">
          <h4 class="feature-heading">Highlights</h4>
          <ul class="feature-list">
            <li v-for="feature in project.features" :key="feature">
              {{ feature }}
            </li>
          </ul>
        </div>

        <div class="card-actions">
          <v-btn
            v-for="link in project.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            :color="link.primary ? 'primary' : undefined"
            :variant="link.primary ? 'elevated' : 'outlined'"
            :prepend-icon="link.icon"
            class="action-btn"
          >
            {{ link.label }}
          </v-btn>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
export default {
  name: 'project-card',
  props: {
    // See `@/data/projects` for the expected shape.
    project: {
      type: Object,
      required: true,
    },
    // Renders the hero variant: side-by-side on desktop, larger type, badge.
    featured: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.project-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  border-radius: var(--radius-card);
  overflow: hidden;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
}

.project-layout {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

/* Cover
   ------------------------------------------------------------------------ */
.project-cover {
  position: relative;
  aspect-ratio: 16 / 9;
  background-image: var(--cover-gradient);
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Soft off-centre highlight so the flat gradient reads as a surface rather
   than a swatch. */
.project-cover::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 30% 25%,
    rgba(255, 255, 255, 0.25) 0%,
    transparent 60%
  );
}

.cover-image {
  position: absolute;
  inset: 0;
}

/* Photos run from near-white (the x-ray) to busy and saturated (the paint
   decks), so darken the bottom rather than trusting any one image to give the
   tech chips something readable to sit on. The badge and status chip bring
   their own backgrounds and need no help. */
.project-cover--photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, transparent 45%);
}

.cover-icon {
  position: relative;
  font-size: clamp(2.75rem, 7vw, 5rem) !important;
  color: rgba(255, 255, 255, 0.92);
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.35));
}

.featured-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: var(--font-small);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.featured-badge-icon {
  font-size: 1rem !important;
  color: #ffd76a;
}

.cover-tech {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 1.5rem 0.6rem 0.6rem 0.6rem;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, transparent 100%);
}

.project-cover--photo .cover-tech,
.project-cover--photo .featured-badge {
  /* Sit above the scrim painted by ::after. */
  z-index: 1;
}

.project-cover--photo .cover-tech {
  background: none;
}

.tech-chip {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: nowrap;
}

/* Body
   ------------------------------------------------------------------------ */
.project-body {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  flex: 1;
  padding: var(--content-padding);
}

.project-title {
  font-size: var(--font-card-title);
  font-weight: 600;
  line-height: 1.3;
  /* Long project names wrap instead of forcing the card to scroll. */
  overflow-wrap: break-word;
}

.project-subtitle {
  font-size: var(--font-small);
  font-weight: 500;
  opacity: 0.8;
  margin-top: 0.15rem;
}

.project-description {
  font-size: var(--font-body);
  line-height: 1.6;
}

/* Metrics
   ------------------------------------------------------------------------ */
.metric-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.metric {
  /* Tiles share the row evenly but drop to their own line rather than
     squeezing a stat below legibility. */
  flex: 1 1 clamp(7rem, 30%, 11rem);
  padding: 0.55rem 0.7rem;
  border-radius: 10px;
  background: rgba(var(--v-theme-on-surface), 0.06);
  border: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.metric-value {
  display: block;
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.3rem);
  font-weight: 700;
  line-height: 1.2;
}

.metric-label {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.75rem;
  line-height: 1.3;
  opacity: 0.7;
}

/* Highlights
   ------------------------------------------------------------------------ */
.feature-heading {
  font-size: var(--font-small);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  opacity: 0.75;
  margin-bottom: 0.4rem;
}

.feature-list {
  padding-left: 1.2rem;
  margin: 0;
}

.feature-list li {
  font-size: var(--font-small);
  line-height: 1.5;
  margin-bottom: 0.5rem;
}

/* Actions
   ------------------------------------------------------------------------ */
.card-actions {
  display: flex;
  align-items: center;
  /* Buttons and the status chip wrap onto a second line instead of
     overflowing the card on a phone. */
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: var(--content-padding-tight);
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.status-chip {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 1;
  opacity: 0.9 !important;
  background-color: rgba(var(--v-theme-warning), 0.9) !important;
  color: rgb(var(--v-theme-on-surface)) !important;
}

.status-chip--success,
.status-chip--success.v-chip--variant-elevated {
  background-color: rgba(var(--v-theme-success), 0.9) !important;
}

/* Featured variant
   ------------------------------------------------------------------------ */
.project-card--featured .project-title {
  font-size: clamp(1.4rem, 1.1rem + 1.2vw, 2rem);
}

.project-card--featured .project-subtitle {
  font-size: var(--font-page-subtitle);
}

.project-card--featured .metric {
  flex-basis: clamp(9rem, 45%, 16rem);
}

/* Side-by-side only once there is room for both a cover and a readable
   column of text; below this the cover stays on top like a normal card. */
@media (min-width: 900px) {
  .project-card--featured .project-layout {
    flex-direction: row;
  }

  .project-card--featured .project-cover {
    flex: 0 0 38%;
    aspect-ratio: auto;
  }

  .project-card--featured .project-body {
    flex: 1 1 auto;
    min-width: 0;
  }
}

/* Lift-on-hover is a pointer affordance; it just causes jitter on touch. */
@media (hover: none) {
  .project-card:hover {
    transform: none;
  }
}
</style>
