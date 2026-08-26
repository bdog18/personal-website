<template>
  <page-wrapper
    title="Writing"
    subtitle="Longer notes on what worked, what didn't, and why"
    max-width="wide"
  >
    <v-row v-if="writings.length">
      <v-col
        v-for="writing in writings"
        :key="writing.id"
        cols="12"
        md="6"
        class="mb-6"
      >
        <writing-card :writing="writing" />
      </v-col>
    </v-row>
    <p v-else class="empty-state">Nothing published yet - check back soon.</p>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';
import WritingCard from '@/components/writing/WritingCard.vue';
import { writings } from '@/data/writings';

export default {
  name: 'writing-page',
  components: {
    PageWrapper,
    WritingCard,
  },
  data() {
    return {
      writings: writings.filter((entry) => entry.status === 'published'),
    };
  },
};
</script>

<style scoped>
.empty-state {
  font-size: var(--font-body);
  opacity: 0.7;
  text-align: center;
  padding: var(--content-padding);
}
</style>
