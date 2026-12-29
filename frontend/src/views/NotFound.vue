<template>
  <page-wrapper title="Page not found" max-width="normal">
    <p>
      There's nothing at this address.
      <router-link to="/about">Go to the home page</router-link>.
    </p>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';

export default {
  name: 'not-found-page',
  components: {
    PageWrapper,
  },
};
</script>

<style scoped>
a {
  color: rgb(var(--v-theme-link));
}
</style>
