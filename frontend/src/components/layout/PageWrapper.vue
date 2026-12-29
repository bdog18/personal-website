<template>
  <div class="page" :class="`page--${maxWidth}`">
    <header v-if="title" class="page-header">
      <h1 class="page-title">{{ title }}</h1>
      <p v-if="subtitle" class="page-subtitle">{{ subtitle }}</p>
    </header>

    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'page-wrapper',
  props: {
    // Leave empty on a page that brings its own h1. That h1 still needs the
    // `page-title` class: scripts/prerender.js waits for it.
    title: {
      type: String,
      default: '',
    },
    subtitle: {
      type: String,
      default: '',
    },
    maxWidth: {
      type: String,
      default: 'normal',
      validator: (value) => ['normal', 'wide'].includes(value),
    },
  },
};
</script>

<style scoped>
.page {
  box-sizing: content-box;
  /* 100% minus the gutters, since content-box adds them back on. */
  width: calc(100% - 2 * var(--page-gutter));
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 4rem) var(--page-gutter) var(--section-gap);
}

.page--normal {
  max-width: 800px;
}

.page--wide {
  max-width: 1080px;
}

.page-header {
  margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
}

.page-title {
  font-size: var(--font-page-title);
  font-weight: 500;
  line-height: 1.15;
  /* Long titles break rather than forcing the page to scroll sideways. */
  overflow-wrap: break-word;
  text-wrap: balance;
}

.page-subtitle {
  max-width: 60ch;
  margin-top: 0.75rem;
  font-size: var(--font-page-subtitle);
  line-height: 1.5;
  color: rgb(var(--v-theme-muted));
}
</style>
