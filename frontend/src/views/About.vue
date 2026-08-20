<template>
  <page-wrapper
    title="About Me"
    subtitle="Engineer and data scientist in Denver - five years building the systems a state health agency runs on"
    max-width="wide"
  >
    <!-- Hero: photo, who I am, and the ways out of this page. -->
    <section class="hero">
      <div class="hero-image-wrapper">
        <v-img
          :src="require('@/assets/brenden1.png')"
          alt="Brenden Runion"
          class="hero-image"
        />
      </div>

      <div class="hero-body">
        <h2 class="hero-name">{{ about.hero.name }}</h2>
        <p class="hero-role">{{ about.hero.role }}</p>
        <p class="hero-location">
          <v-icon class="hero-location-icon">mdi-map-marker</v-icon>
          {{ about.hero.location }}
        </p>
        <p class="hero-tagline">{{ about.hero.tagline }}</p>

        <div class="hero-links">
          <v-btn
            v-for="link in about.hero.links"
            :key="link.label"
            :to="link.to"
            :href="link.href"
            :target="link.href ? '_blank' : undefined"
            :rel="link.href ? 'noopener noreferrer' : undefined"
            color="primary"
            :variant="link.primary ? 'elevated' : 'outlined'"
            :prepend-icon="link.icon"
            class="hero-link"
          >
            {{ link.label }}
          </v-btn>
        </div>
      </div>
    </section>

    <!-- The numbers worth skimming before reading anything. -->
    <div class="fact-row">
      <div v-for="fact in about.facts" :key="fact.label" class="fact">
        <span class="fact-value">{{ fact.value }}</span>
        <span class="fact-label">{{ fact.label }}</span>
      </div>
    </div>

    <section class="about-section">
      <h3 class="section-heading">Background</h3>
      <p v-for="(paragraph, index) in about.intro" :key="index" class="prose">
        {{ paragraph }}
      </p>
    </section>

    <section class="about-section">
      <h3 class="section-heading">What I Work On</h3>
      <v-row>
        <v-col
          v-for="area in about.focusAreas"
          :key="area.title"
          cols="12"
          md="4"
        >
          <v-card class="focus-card" elevation="2">
            <v-icon class="focus-icon">{{ area.icon }}</v-icon>
            <h4 class="focus-title">{{ area.title }}</h4>
            <p class="focus-description">{{ area.description }}</p>
            <div class="focus-tech">
              <span
                v-for="tech in area.technologies"
                :key="tech"
                class="tech-chip"
              >
                {{ tech }}
              </span>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <section class="about-section">
      <h3 class="section-heading">Right Now</h3>
      <ul class="currently-list">
        <li v-for="item in about.currently" :key="item">
          <v-icon class="currently-icon">mdi-chevron-right</v-icon>
          <span>{{ item }}</span>
        </li>
      </ul>
    </section>

    <!-- Call to Action -->
    <div class="text-center mt-8">
      <p class="subtitle-1 mb-4">{{ about.contact.prompt }}</p>
      <v-btn
        :href="`mailto:${about.contact.email}`"
        color="primary"
        size="large"
        prepend-icon="mdi-email"
      >
        Get In Touch
      </v-btn>
    </div>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';
import { about } from '@/data/about';

export default {
  name: 'about-me',
  components: {
    PageWrapper,
  },
  data() {
    return {
      about,
    };
  },
};
</script>

<style scoped>
/* Hero
   -------------------------------------------------------------------------- */
.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(1rem, 3vw, 2rem);
  margin-bottom: var(--section-gap);
}

.hero-image-wrapper {
  /* Grows with the page but never crowds out the text column beside it. */
  flex: 0 0 clamp(160px, 28%, 260px);
  border: 4px solid rgba(var(--v-theme-on-surface), 0.2);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(var(--v-theme-primary), 0.2);
}

.hero-image {
  width: 100%;
  height: auto;
  display: block;
}

.hero-body {
  /* min-width: 0 keeps a long tagline from forcing the row to overflow. */
  flex: 1 1 20rem;
  min-width: 0;
}

.hero-name {
  font-size: clamp(1.4rem, 1.1rem + 1.2vw, 2rem);
  font-weight: 700;
  line-height: 1.2;
}

.hero-role {
  font-size: var(--font-page-subtitle);
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
  margin-top: 0.2rem;
}

.hero-location {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--font-small);
  opacity: 0.75;
  margin-top: 0.35rem;
}

.hero-location-icon {
  font-size: 1rem !important;
}

.hero-tagline {
  font-size: var(--font-body);
  line-height: 1.6;
  margin-top: 0.9rem;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.1rem;
}

/* Facts
   -------------------------------------------------------------------------- */
.fact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: var(--section-gap);
}

.fact {
  /* Tiles share the row evenly but wrap rather than squeezing a stat below
     legibility, matching the metric tiles on the project cards. */
  flex: 1 1 clamp(9rem, 22%, 14rem);
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  background: rgba(var(--v-theme-on-surface), 0.06);
  border: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.fact-value {
  display: block;
  font-size: clamp(1.1rem, 1rem + 0.6vw, 1.5rem);
  font-weight: 700;
  line-height: 1.2;
  color: rgb(var(--v-theme-primary));
}

.fact-label {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.75rem;
  line-height: 1.35;
  opacity: 0.75;
}

/* Sections
   -------------------------------------------------------------------------- */
.about-section {
  margin-bottom: var(--section-gap);
}

.section-heading {
  font-size: var(--font-card-title);
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.prose {
  font-size: var(--font-body);
  line-height: 1.7;
  margin-bottom: 1.1rem;
}

.prose:last-child {
  margin-bottom: 0;
}

/* Focus areas
   -------------------------------------------------------------------------- */
.focus-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: var(--content-padding);
  border-radius: var(--radius-card);
  background: rgba(var(--v-theme-on-surface), 0.03);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.focus-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15) !important;
}

.focus-icon {
  font-size: 2rem !important;
  color: rgb(var(--v-theme-primary));
}

.focus-title {
  font-size: var(--font-body);
  font-weight: 700;
  line-height: 1.3;
}

.focus-description {
  font-size: var(--font-small);
  line-height: 1.55;
}

.focus-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  /* Pins the chips to the bottom so cards of differing text length line up. */
  margin-top: auto;
  padding-top: 0.6rem;
}

.tech-chip {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(var(--v-theme-primary), 0.12);
  border: 1px solid rgba(var(--v-theme-primary), 0.3);
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: nowrap;
}

/* Right now
   -------------------------------------------------------------------------- */
.currently-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.currently-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  font-size: var(--font-body);
  line-height: 1.6;
  margin-bottom: 0.75rem;
}

.currently-icon {
  color: rgb(var(--v-theme-primary));
  font-size: 1.25rem !important;
  /* Nudges the chevron onto the text baseline of the first line. */
  margin-top: 0.15rem;
}

/* Lift-on-hover is a pointer affordance; it just causes jitter on touch. */
@media (hover: none) {
  .focus-card:hover {
    transform: none;
  }
}

/* Below this the photo beside the text leaves too little room for a readable
   line length, so it goes above the text instead. */
@media (max-width: 720px) {
  .hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-image-wrapper {
    flex: 0 0 auto;
    width: min(100%, 260px);
    align-self: center;
  }
}
</style>
