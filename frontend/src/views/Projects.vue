<template>
  <page-wrapper
    title="Projects"
    subtitle="Things I've built end to end - two of them are running live, so you can try them right now"
    max-width="wide"
  >
    <!-- Featured projects: full width, above the grid. -->
    <section v-if="featuredProjects.length" class="featured-section">
      <project-card
        v-for="project in featuredProjects"
        :key="project.id"
        :project="project"
        featured
      />
    </section>

    <!-- Everything else -->
    <section v-if="otherProjects.length">
      <h2 class="section-heading">More Projects</h2>
      <v-row>
        <v-col
          v-for="project in otherProjects"
          :key="project.id"
          cols="12"
          md="6"
          class="mb-6"
        >
          <project-card :project="project" />
        </v-col>
      </v-row>
    </section>

    <!-- Call to Action -->
    <div class="text-center mt-8">
      <p class="subtitle-1 mb-4">
        Interested in collaborating or have a project in mind?
      </p>
      <v-btn
        href="mailto:brendenrunion@gmail.com"
        color="link"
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
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { projects } from '@/data/projects';

export default {
  name: 'projects-page',
  components: {
    PageWrapper,
    ProjectCard,
  },
  data() {
    return {
      projects,
    };
  },
  computed: {
    featuredProjects() {
      return this.projects.filter((project) => project.featured);
    },
    otherProjects() {
      return this.projects.filter((project) => !project.featured);
    },
  },
};
</script>

<style scoped>
.featured-section {
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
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
</style>
