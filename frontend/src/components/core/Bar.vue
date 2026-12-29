<template>
  <v-app-bar flat height="60" color="background" class="app-bar">
    <div class="bar-inner">
      <router-link to="/about" class="wordmark">Brenden Runion</router-link>

      <nav class="bar-links" aria-label="Main">
        <router-link
          v-for="item in navigationItems"
          :key="item.link"
          :to="item.link"
          class="bar-link"
          :class="{ 'bar-link--active': $route.path.startsWith(item.link) }"
        >
          {{ item.title }}
        </router-link>
      </nav>

      <v-btn
        :icon="themeIcon"
        :aria-label="`Switch to ${isDark ? 'light' : 'dark'} theme`"
        variant="text"
        size="44"
        @click="toggleTheme"
      />

      <!-- Phones: the four links do not fit beside the name, so they collapse. -->
      <v-menu>
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            icon="$menu"
            aria-label="Open navigation menu"
            variant="text"
            size="44"
            class="menu-button"
          />
        </template>
        <v-list class="menu-list" min-width="200" elevation="3" rounded="lg">
          <v-list-item
            v-for="item in navigationItems"
            :key="item.link"
            :to="item.link"
            :title="item.title"
          />
        </v-list>
      </v-menu>
    </div>
  </v-app-bar>
</template>

<script>
import { useTheme } from 'vuetify';

export default {
  name: 'core-bar',
  setup() {
    const theme = useTheme();

    // Restore saved theme on component mount
    const savedTheme = localStorage.getItem('theme') || 'light';
    theme.global.name.value = savedTheme;

    return { theme };
  },
  data() {
    return {
      navigationItems: [
        { title: 'About', link: '/about' },
        { title: 'Projects', link: '/projects' },
        { title: 'Resume', link: '/resume' },
        { title: 'Writing', link: '/writing' },
      ],
    };
  },
  computed: {
    isDark() {
      return this.theme.global.name.value === 'dark';
    },
    themeIcon() {
      return this.isDark ? '$weather-night' : '$weather-sunny';
    },
  },
  watch: {
    // Phone browsers tint their own toolbar with this color.
    isDark: {
      immediate: true,
      handler() {
        document.querySelector('meta[name="theme-color"]').content =
          this.theme.global.current.value.colors.background;
      },
    },
  },
  methods: {
    toggleTheme() {
      const newTheme = this.isDark ? 'light' : 'dark';
      this.theme.global.name.value = newTheme;
      localStorage.setItem('theme', newTheme);
    },
  },
};
</script>

<style scoped>
.app-bar {
  border-bottom: var(--hairline);
}

.bar-inner {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: calc(1080px + 2 * var(--page-gutter));
  margin: 0 auto;
  padding: 0 var(--page-gutter);
}

.wordmark {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-right: auto;
  font-size: 1.0625rem;
  font-weight: 600;
  white-space: nowrap;
  color: rgb(var(--v-theme-on-background));
  text-decoration: none;
}

.bar-links {
  display: none;
  gap: 0.25rem;
  margin-right: 0.5rem;
}

.bar-link {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 0.75rem;
  border-radius: 8px;
  font-size: var(--font-small);
  color: rgb(var(--v-theme-muted));
  text-decoration: none;
  transition:
    color var(--ease),
    background-color var(--ease);
}

.bar-link:hover {
  color: rgb(var(--v-theme-on-background));
}

.bar-link--active {
  color: rgb(var(--v-theme-on-background));
  background-color: rgb(var(--v-theme-raised));
}

/* Lines the last icon up with the page edge rather than its own padding. */
.menu-button {
  margin-right: -10px;
}

@media (min-width: 700px) {
  .bar-links {
    display: flex;
  }

  .menu-button {
    display: none;
  }
}
</style>
