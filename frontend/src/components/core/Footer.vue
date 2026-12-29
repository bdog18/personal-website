<template>
  <footer class="footer">
    <div class="footer-inner">
      <span class="muted"
        >{{ about.hero.name }}, {{ about.hero.location }}</span
      >
      <nav class="footer-links" aria-label="Contact">
        <a :href="`mailto:${about.contact.email}`">Email</a>
        <a
          v-for="link in about.contact.links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          >{{ link.label }}</a
        >
      </nav>
    </div>
  </footer>
</template>

<script>
import { about } from '@/data/about';

export default {
  name: 'core-footer',
  data() {
    return { about };
  },
};
</script>

<style scoped>
.footer {
  margin-top: auto;
  padding: 0 var(--page-gutter) env(safe-area-inset-bottom);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 1.5rem;
  max-width: 1080px;
  margin: 0 auto;
  padding: 1rem 0;
  border-top: var(--hairline);
  font-size: var(--font-small);
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  /* A full-height tap target on a phone. */
  display: inline-flex;
  align-items: center;
  min-width: 44px;
  min-height: 44px;
  color: rgb(var(--v-theme-on-background));
  text-decoration: none;
  transition: color var(--ease);
}

.footer-links a:hover {
  color: rgb(var(--v-theme-link));
}
</style>
