<template>
  <router-link :to="`/writing/${writing.id}`" class="writing">
    <p class="writing-meta muted">
      {{ [writing.date, writing.readTime].filter(Boolean).join(' · ') }}
    </p>
    <h2 class="writing-title">{{ writing.title }}</h2>
    <p class="muted">{{ writing.subtitle }}</p>
    <p class="writing-summary">{{ writing.summary }}</p>
    <span class="writing-cta">Read the full writeup</span>
  </router-link>
</template>

<script>
export default {
  name: 'writing-card',
  props: {
    // See `@/data/writings` for the expected shape.
    writing: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.writing {
  display: grid;
  gap: 0.5rem;
  padding: clamp(1.5rem, 4vw, 2rem) 0;
  border-top: var(--hairline);
  line-height: 1.6;
  color: inherit;
  text-decoration: none;
}

.writing-meta {
  font-size: var(--font-meta);
}

.writing-title {
  font-size: var(--font-card-title);
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: break-word;
  transition: color var(--ease);
}

.writing:hover .writing-title {
  color: rgb(var(--v-theme-link));
}

.writing-summary {
  margin-top: 0.25rem;
}

.writing-cta {
  margin-top: 0.5rem;
  font-weight: 500;
  color: rgb(var(--v-theme-link));
}
</style>
