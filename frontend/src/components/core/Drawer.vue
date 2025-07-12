<template>
  <v-navigation-drawer
    app
    :value="visible"
    :width="drawerWidth"
    class="custom-drawer"
    @update:width="emitWidth"
  >
    <div class="drawer-header">
      <div class="image-container">
        <v-img
          :src="require('@/assets/brenden_zoom.png')"
          aspect-ratio="1/1"
          :cover="true"
          class="drawer-image"
        />
      </div>
    </div>

    <div class="drawer-content">
      <v-list class="navigation-list">
        <v-list-item
          v-for="(item, index) in navigationItems"
          :key="index"
          :href="item.link"
          target="_self"
          rel="noopener noreferrer"
          class="nav-item"
          density="comfortable"
        >
          <div class="nav-item-content">
            <span class="nav-text">{{ item.title }}</span>
          </div>
        </v-list-item>
      </v-list>
    </div>

    <div class="social-links">
      <a
        v-for="(item, index) in socialItems"
        :key="index"
        :href="item.link"
        :target="
          item.link.includes('github.com') || item.link.includes('linkedin.com')
            ? '_blank'
            : '_self'
        "
        rel="noopener noreferrer"
        class="social-link"
      >
        <v-icon class="social-icon">{{ item.icon }}</v-icon>
      </a>
    </div>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'core-drawer',
  components: {},
  props: {
    visible: Boolean,
  },
  emits: ['update-width'],
  data: () => ({
    drawerWidth: '20vw',
    drawerMax: 200,
    navigationItems: [
      {
        title: 'About',
        link: '/about',
      },
      {
        title: 'Projects',
        link: '/projects',
      },
      {
        title: 'Resume',
        link: '/resume',
      },
    ],
    socialItems: [
      {
        link: 'https://github.com/bdog18',
        icon: 'mdi-github',
      },
      {
        link: 'https://www.linkedin.com/in/brenden-runion',
        icon: 'mdi-linkedin',
      },
      {
        link: 'mailto:brendenrunion@gmail.com',
        icon: 'mdi-email',
      },
    ],
  }),
  computed: {
    drawerWidthInPx() {
      const width = Math.min(
        (parseFloat(this.drawerWidth) * window.innerWidth) / 100,
        this.drawerMax,
      );
      return width;
    },
  },
  watch: {
    visible() {
      this.emitWidth();
    },
  },
  mounted() {
    this.emitWidth(); // Call emitWidth on mount to trigger the event initially
  },
  methods: {
    emitWidth() {
      this.$emit('update-width', this.drawerWidthInPx);
    },
  },
};
</script>

<style scoped>
.custom-drawer {
  background: linear-gradient(
    180deg,
    rgb(var(--v-theme-surface)) 0%,
    rgba(var(--v-theme-primary), 0.02) 100%
  ) !important;
  border-right: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  backdrop-filter: blur(10px);
  width: 20vw !important;
  max-width: 200px !important;
}

.drawer-header {
  background: linear-gradient(
    135deg,
    rgba(var(--v-theme-primary), 0.1) 0%,
    rgba(var(--v-theme-secondary), 0.05) 100%
  );
  padding: 1.5rem;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.image-container {
  display: flex;
  justify-content: center;
}

.drawer-image {
  width: 100%;
  max-width: 150px;
  border-radius: 8px;
  border: 3px solid rgba(var(--v-theme-on-surface), 0.2);
  box-shadow: 0 4px 20px rgba(var(--v-theme-primary), 0.2);
  transition: all 0.3s ease;
}

.drawer-image:hover {
  transform: scale(1.02);
  border-color: rgba(var(--v-theme-primary), 0.5);
  box-shadow: 0 6px 25px rgba(var(--v-theme-primary), 0.3);
}

.drawer-content {
  padding: 1rem 0;
  flex-grow: 1;
}

.navigation-list {
  background: transparent !important;
  padding: 0 0.5rem;
}

.nav-item {
  margin-bottom: 0.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  background: transparent !important;
}

.nav-item:hover {
  background: rgba(var(--v-theme-primary), 0.1) !important;
  transform: translateX(4px);
}

.nav-item-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0.5rem;
}

.nav-text {
  font-size: 1rem;
  font-weight: 500;
  color: rgb(var(--v-theme-on-surface));
  text-decoration: none;
  transition: color 0.3s ease;
}

.nav-item:hover .nav-text {
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
}

.social-links {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 0 1rem;
}

.social-link {
  color: rgb(var(--v-theme-on-surface));
  text-decoration: none;
  padding: 0.75rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  background: rgba(var(--v-theme-surface), 0.5);
  border: 1px solid rgba(var(--v-theme-on-surface), 0.12);
  backdrop-filter: blur(5px);
}

.social-link:hover {
  background: rgba(var(--v-theme-primary), 0.1);
  border-color: rgba(var(--v-theme-primary), 0.3);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(var(--v-theme-primary), 0.2);
}

.social-icon {
  font-size: 1.25rem !important;
  color: rgb(var(--v-theme-on-surface));
  transition: color 0.3s ease;
}

.social-link:hover .social-icon {
  color: rgb(var(--v-theme-primary));
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .drawer-header {
    padding: 1rem;
  }

  .drawer-image {
    max-width: 120px;
  }

  .social-links {
    gap: 0.5rem;
  }

  .social-link {
    padding: 0.5rem;
  }
}
</style>
