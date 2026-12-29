<template>
  <v-app>
    <core-bar />

    <v-main>
      <div class="shell">
        <router-view />
        <core-footer />
      </div>
    </v-main>
  </v-app>
</template>

<script>
import CoreBar from './components/core/Bar.vue';
import CoreFooter from './components/core/Footer.vue';

export default {
  name: 'app',

  components: {
    CoreBar,
    CoreFooter,
  },
};
</script>

<style>
html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  /* Keep iOS from inflating text when a phone is rotated to landscape. */
  -webkit-text-size-adjust: 100%;
}

/* Keeps the footer at the bottom of the window on short pages. */
.shell {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--bar-height));
  min-height: calc(100dvh - var(--bar-height));
}
</style>
