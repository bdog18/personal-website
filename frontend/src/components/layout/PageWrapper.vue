<template>
  <v-container fluid class="page-wrapper">
    <v-row justify="center">
      <v-col
        cols="12"
        :md="maxWidth === 'full' ? '12' : '10'"
        :lg="maxWidth === 'full' ? '12' : maxWidth === 'wide' ? '10' : '8'"
      >
        <v-card color="surface" class="page-card" :elevation="elevation">
          <!-- Page Header -->
          <div v-if="showHeader" class="page-header">
            <h1 class="page-title">{{ title }}</h1>
            <p v-if="subtitle" class="page-subtitle">{{ subtitle }}</p>
          </div>

          <!-- Page Content -->
          <div
            class="page-content"
            :class="{ 'pa-6': padding, 'pa-4': !padding }"
          >
            <slot></slot>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'page-wrapper',
  props: {
    title: {
      type: String,
      default: '',
    },
    subtitle: {
      type: String,
      default: '',
    },
    showHeader: {
      type: Boolean,
      default: true,
    },
    maxWidth: {
      type: String,
      default: 'normal',
      validator: (value) =>
        ['narrow', 'normal', 'wide', 'full'].includes(value),
    },
    elevation: {
      type: Number,
      default: 2,
    },
    padding: {
      type: Boolean,
      default: true,
    },
  },
};
</script>

<style scoped>
.page-wrapper {
  padding: 0 0 2rem 0;
  min-height: 100vh;
  min-width: auto;
}

.page-card {
  border-radius: 12px;
  overflow: hidden;
}

.page-header {
  background: linear-gradient(
    135deg,
    rgba(var(--v-theme-primary), 0.1) 0%,
    rgba(var(--v-theme-secondary), 0.05) 100%
  );
  padding: 2rem;
  text-align: center;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.page-title {
  font-size: 2.5rem !important;
  font-weight: 700 !important;
  margin-bottom: 0.5rem !important;
  color: rgb(var(--v-theme-on-surface));
}

.page-subtitle {
  font-size: 1.125rem !important;
  opacity: 0.8;
  margin-bottom: 0 !important;
  color: rgb(var(--v-theme-on-surface));
}

.page-content {
  background-color: rgb(var(--v-theme-surface));
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .page-wrapper {
    padding: 0 0 1rem 0;
  }

  .page-header {
    padding: 1.5rem;
  }

  .page-title {
    font-size: 2rem !important;
  }

  .page-subtitle {
    font-size: 1rem !important;
  }
}

@media (max-width: 600px) {
  .page-header {
    padding: 1rem;
  }

  .page-title {
    font-size: 1.75rem !important;
  }
}
</style>
