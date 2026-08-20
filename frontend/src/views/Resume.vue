<template>
  <page-wrapper
    title="Resume"
    subtitle="Download my resume or view it below"
    max-width="wide"
    :padding="false"
  >
    <div class="resume-wrapper">
      <div class="resume-button">
        <v-btn
          color="primary"
          :href="resume.pdfPath"
          download
          prepend-icon="mdi-download"
          size="large"
          class="download-btn"
        >
          Download Resume (PDF)
        </v-btn>
      </div>

      <div class="resume-outer">
        <div class="resume-container light-forced">
          <h1>{{ resume.name }}</h1>
          <p class="contact">{{ resume.contact.join(' ❖ ') }}</p>

          <hr />

          <section v-for="section in resume.sections" :key="section.title">
            <h2>{{ section.title }}</h2>

            <div
              v-for="entry in section.entries || []"
              :key="entry.heading"
              class="entry"
            >
              <div class="experience-header">
                <strong>{{ entry.heading }}</strong>
                <span v-if="entry.headingMeta">{{ entry.headingMeta }}</span>
              </div>

              <div v-if="entry.subheading" class="subtitle-info">
                <p>{{ entry.subheading }}</p>
              </div>

              <p v-if="entry.note" class="entry-note">{{ entry.note }}</p>

              <ul v-if="entry.bullets">
                <li v-for="bullet in entry.bullets" :key="bullet">
                  {{ bullet }}
                </li>
              </ul>
            </div>

            <ul v-if="section.skills">
              <li v-for="skill in section.skills" :key="skill.label">
                <strong>{{ skill.label }}:</strong> {{ skill.value }}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';
import { resume } from '@/data/resume';

export default {
  name: 'resume-page',
  components: {
    PageWrapper,
  },
  data() {
    return {
      resume,
    };
  },
};
</script>

<style scoped>
.resume-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--content-padding-tight);
}

.resume-button {
  width: 100%;
  max-width: 800px;
  display: flex;
  justify-content: flex-start;
  margin-bottom: var(--section-gap);
}

.download-btn {
  max-width: 100%;
  /* The label is long enough to overflow a narrow phone at size="large". */
  min-width: 0;
}

.resume-outer {
  width: 100%;
  display: flex;
  justify-content: center;
}

/* Light theme forced for resume content */
.light-forced {
  --bg: #ffffff;
  --surface: #f9fafb;
  --textPrimary: #212121;
  --textSecondary: #757575;
  --lineColor: #181818;
}

.resume-container {
  max-width: 800px;
  width: 100%;
  padding: clamp(1rem, 4vw, 2rem);
  font-family: Garamond, GaramondMT, 'Cormorant Garamond', 'EB Garamond';
  background-color: var(--surface);
  color: var(--textPrimary);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  margin-bottom: 1.25rem;
}

.resume-container h1 {
  font-size: clamp(1.5rem, 1.1rem + 2vw, 2rem);
  text-align: center;
  font-weight: bold;
  margin-bottom: 8px;
}

.contact {
  text-align: center;
  color: var(--textSecondary);
  font-weight: 500;
  font-size: var(--font-small);
  margin-bottom: 16px;
  /* Keeps the phone number and location from forcing a horizontal scroll. */
  overflow-wrap: break-word;
}

.resume-container h2 {
  border-bottom: 2px solid var(--lineColor);
  font-size: var(--font-small);
  font-weight: bold;
  padding-top: 16px;
  padding-bottom: 4px;
  margin-top: 20px;
  margin-bottom: 12px;
}

/* Employer/date and role/location pairs sit side by side when there is room
   and stack once the column gets too narrow for both. */
.experience-header,
.subtitle-info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.15rem 1rem;
  font-size: var(--font-small);
  margin-bottom: 4px;
}

.experience-header {
  font-weight: bold;
}

.subtitle-info {
  font-style: normal;
  margin-bottom: 8px;
}

.subtitle-info p {
  margin: 0;
}

/* Separates stacked entries, e.g. the two schools under Education. */
.entry + .entry {
  margin-top: 14px;
}

.entry-note {
  font-size: var(--font-small);
  font-style: italic;
  line-height: 1.4;
  margin-bottom: 4px;
}

.resume-container ul {
  list-style-type: square;
  padding-left: 20px;
  margin-bottom: 16px;
}

.resume-container li {
  margin-bottom: 4px;
  font-size: var(--font-small);
  line-height: 1.4;
}

.resume-container hr {
  border: none;
  border-top: 2px solid var(--lineColor);
  margin: 16px 0;
}
</style>
