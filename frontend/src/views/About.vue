<template>
  <page-wrapper max-width="wide">
    <section class="hero">
      <img
        :src="require('@/assets/brenden.jpg')"
        :alt="about.hero.name"
        width="720"
        height="900"
        class="hero-photo"
      />
      <div class="hero-body">
        <p class="hero-role muted">
          {{ about.hero.role }}<br />{{ about.hero.location }}
        </p>
        <!-- scripts/prerender.js waits for the `page-title` class. -->
        <h1 class="page-title hero-headline">{{ about.hero.headline }}</h1>
        <p class="hero-tagline">{{ about.hero.tagline }}</p>

        <div class="hero-links">
          <v-btn
            v-for="link in about.hero.links"
            :key="link.label"
            :to="link.to"
            color="link"
            size="large"
            :variant="link.primary ? 'flat' : 'outlined'"
          >
            {{ link.label }}
          </v-btn>
        </div>
      </div>
    </section>

    <!-- The numbers worth skimming before reading anything. -->
    <dl class="facts">
      <div v-for="fact in about.facts" :key="fact.label" class="fact">
        <dt class="fact-label muted">{{ fact.label }}</dt>
        <dd class="fact-value">{{ fact.value }}</dd>
      </div>
    </dl>

    <section class="about-section">
      <h2 class="section-heading">Background</h2>
      <div>
        <p v-for="(paragraph, index) in about.intro" :key="index" class="prose">
          {{ paragraph }}
        </p>
      </div>
    </section>

    <section class="about-section">
      <h2 class="section-heading">What I work on</h2>
      <div>
        <div v-for="area in about.focusAreas" :key="area.title" class="area">
          <h3 class="area-title">{{ area.title }}</h3>
          <p class="prose">{{ area.description }}</p>
          <p class="area-tech muted">{{ area.technologies.join(', ') }}</p>
        </div>
      </div>
    </section>

    <section class="about-section">
      <h2 class="section-heading">Right now</h2>
      <ul class="currently">
        <li v-for="item in about.currently" :key="item" class="prose">
          {{ item }}
        </li>
      </ul>
    </section>

    <section class="about-section">
      <h2 class="section-heading">Contact</h2>
      <div>
        <p class="prose">{{ about.contact.prompt }}</p>
        <v-btn
          :href="`mailto:${about.contact.email}`"
          color="link"
          size="large"
          variant="flat"
          class="mt-4"
        >
          Get in touch
        </v-btn>
      </div>
    </section>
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
/* Hero: a small photo above the text on a phone, a portrait beside it once
   there is room. */
.hero-photo {
  display: block;
  width: 96px;
  height: 96px;
  margin-bottom: 1.25rem;
  border-radius: var(--radius-card);
  object-fit: cover;
  object-position: 50% 35%;
}

.hero-role {
  font-size: var(--font-small);
  line-height: 1.5;
}

.hero-headline {
  margin-top: 0.75rem;
  font-size: var(--font-hero);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.hero-tagline {
  max-width: 34rem;
  margin-top: 1.25rem;
  font-size: var(--font-page-subtitle);
  line-height: 1.55;
  text-wrap: pretty;
  color: rgb(var(--v-theme-muted));
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

/* Facts: a ruled table rather than tiles. */
.facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem 1.25rem;
  margin-top: var(--section-gap);
  padding: 1.5rem 0;
  border-top: var(--hairline);
}

.fact {
  /* The label comes first for screen readers, the figure first by eye. */
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}

.fact-value {
  font-family: var(--font-mono);
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1.2;
}

.fact-label {
  margin-top: 0.5rem;
  font-size: var(--font-small);
  line-height: 1.4;
}

/* Sections */
.about-section {
  display: grid;
  gap: 1.25rem;
  padding: clamp(1.5rem, 4vw, 2.5rem) 0;
  border-top: var(--hairline);
}

.area + .area {
  margin-top: 1.75rem;
}

.area-title {
  margin-bottom: 0.25rem;
  font-size: var(--font-body);
  font-weight: 600;
}

.area-tech {
  margin-top: 0.5rem;
  font-size: var(--font-small);
  line-height: 1.5;
}

.currently {
  padding: 0;
  list-style: none;
}

@media (min-width: 700px) {
  .hero {
    display: grid;
    grid-template-columns: 1fr clamp(220px, 32%, 340px);
    gap: clamp(2rem, 5vw, 4rem);
    align-items: center;
  }

  .hero-photo {
    order: 1;
    width: 100%;
    height: auto;
    margin: 0;
    aspect-ratio: 4 / 5;
  }

  .facts {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 900px) {
  .about-section {
    grid-template-columns: 13rem 1fr;
    gap: 2rem;
  }
}
</style>
