<template>
  <page-wrapper
    title="Projects"
    subtitle="Things I've built end to end - three of them are running live, so you can try them right now"
    max-width="wide"
  >
    <project-card
      v-for="project in featuredProjects"
      :key="project.id"
      :project="project"
      featured
    />

    <section v-if="otherProjects.length">
      <h2 class="section-heading more-heading">More projects</h2>
      <project-card
        v-for="project in otherProjects"
        :key="project.id"
        :project="project"
      />
    </section>

    <section class="contact">
      <p>Interested in collaborating or have a project in mind?</p>
      <v-btn
        :href="`mailto:${email}`"
        color="link"
        size="large"
        variant="flat"
        class="mt-4"
      >
        Get in touch
      </v-btn>
    </section>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { about } from '@/data/about';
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
      email: about.contact.email,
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
.more-heading {
  padding: 1.5rem 0;
  border-top: var(--hairline);
}

.contact {
  padding-top: clamp(1.75rem, 5vw, 3rem);
  border-top: var(--hairline);
}
</style>
