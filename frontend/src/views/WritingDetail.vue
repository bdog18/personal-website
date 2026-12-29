<template>
  <page-wrapper
    v-if="writing"
    :title="writing.title"
    :subtitle="writing.subtitle"
    max-width="normal"
  >
    <div class="writing-meta">
      <span v-if="writing.date">{{ writing.date }}</span>
      <span v-if="writing.date && writing.readTime" class="dot">&middot;</span>
      <span v-if="writing.readTime">{{ writing.readTime }}</span>
    </div>

    <router-link
      v-if="writing.relatedProject"
      to="/projects"
      class="related-project"
    >
      <v-icon class="related-project-icon">$rocket-launch-outline</v-icon>
      Part of a project - see it on the Projects page
    </router-link>

    <section
      v-for="section in writing.sections"
      :key="section.heading"
      class="writing-section"
    >
      <h2 class="section-heading">{{ section.heading }}</h2>
      <p
        v-for="(paragraph, index) in section.paragraphs"
        :key="index"
        class="prose"
      >
        {{ paragraph }}
      </p>
    </section>

    <div class="back-link">
      <v-btn to="/writing" variant="outlined" prepend-icon="$arrow-left">
        Back to Writing
      </v-btn>
    </div>
  </page-wrapper>

  <page-wrapper v-else title="Not found" max-width="normal">
    <p class="prose">
      No writeup at this address.
      <router-link to="/writing">Back to Writing</router-link>.
    </p>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';
import { writings } from '@/data/writings';
import { updateHead } from '@/utils/head';

export default {
  name: 'writing-detail-page',
  components: {
    PageWrapper,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  computed: {
    writing() {
      return writings.find(
        (entry) => entry.id === this.id && entry.status === 'published'
      );
    },
  },
  watch: {
    // `immediate` covers the initial load; the watcher itself covers
    // navigating in place from one /writing/:id to another, since Vue
    // Router reuses this component instance rather than remounting it.
    writing: {
      immediate: true,
      handler(writing) {
        if (!writing) {
          updateHead({
            title: 'Page not found | Brenden Runion',
            description: 'No writeup at this address.',
            path: this.$route.path,
          });
          return;
        }
        updateHead({
          title: `${writing.title} | Brenden Runion`,
          description: writing.summary,
          path: `/writing/${writing.id}`,
          ogType: 'article',
          article: {
            publishedTime: writing.date,
            author: 'Brenden Runion',
          },
        });
      },
    },
  },
};
</script>

<style scoped>
.writing-meta {
  font-size: var(--font-small);
  opacity: 0.7;
  margin-bottom: 0.75rem;
}

.dot {
  margin: 0 0.3rem;
}

.related-project {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: var(--font-small);
  color: rgb(var(--v-theme-link));
  text-decoration: none;
  margin-bottom: var(--section-gap);
}

.related-project-icon {
  font-size: 1rem !important;
}

.writing-section {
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

.back-link {
  display: flex;
  justify-content: center;
  padding-top: var(--content-padding-tight);
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}
</style>
