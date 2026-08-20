<template>
  <v-card class="writing-card" elevation="4" hover :to="`/writing/${writing.id}`">
    <div class="writing-body">
      <div class="writing-meta">
        <span v-if="writing.date" class="writing-date">{{ writing.date }}</span>
        <span v-if="writing.date && writing.readTime" class="writing-dot"
          >&middot;</span
        >
        <span v-if="writing.readTime" class="writing-read-time">{{
          writing.readTime
        }}</span>
      </div>

      <h3 class="writing-title">{{ writing.title }}</h3>
      <p class="writing-subtitle">{{ writing.subtitle }}</p>
      <p class="writing-summary">{{ writing.summary }}</p>

      <span class="writing-cta">
        Read the full writeup
        <v-icon class="writing-cta-icon">mdi-arrow-right</v-icon>
      </span>
    </div>
  </v-card>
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
.writing-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-card);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.writing-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15) !important;
}

.writing-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: var(--content-padding);
}

.writing-meta {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-small);
  opacity: 0.7;
}

.writing-title {
  font-size: var(--font-card-title);
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: break-word;
}

.writing-subtitle {
  font-size: var(--font-small);
  font-weight: 500;
  opacity: 0.8;
}

.writing-summary {
  font-size: var(--font-body);
  line-height: 1.6;
}

.writing-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.4rem;
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
  font-size: var(--font-small);
}

.writing-cta-icon {
  font-size: 1rem !important;
}

@media (hover: none) {
  .writing-card:hover {
    transform: none;
  }
}
</style>
