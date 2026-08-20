<template>
  <v-container fluid class="page-wrapper">
    <v-row justify="center" no-gutters>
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
            :class="padding ? 'page-content--padded' : 'page-content--tight'"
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
  padding: var(--page-gutter);
  padding-bottom: var(--section-gap);
}

.page-card {
  border-radius: var(--radius-card);
  overflow: hidden;
}

.page-header {
  background: linear-gradient(
    135deg,
    rgba(var(--v-theme-primary), 0.1) 0%,
    rgba(var(--v-theme-secondary), 0.05) 100%
  );
  padding: clamp(1rem, 4vw, 2rem);
  text-align: center;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.page-title {
  font-size: var(--font-page-title) !important;
  font-weight: 700 !important;
  line-height: 1.2;
  margin-bottom: 0.5rem !important;
  color: rgb(var(--v-theme-on-surface));
  /* Long titles break rather than forcing the card to scroll sideways. */
  overflow-wrap: break-word;
}

.page-subtitle {
  font-size: var(--font-page-subtitle) !important;
  opacity: 0.8;
  margin-bottom: 0 !important;
  color: rgb(var(--v-theme-on-surface));
  overflow-wrap: break-word;
}

.page-content {
  background-color: rgb(var(--v-theme-surface));
}

.page-content--padded {
  padding: var(--content-padding);
}

.page-content--tight {
  padding: var(--content-padding-tight);
}
</style>
