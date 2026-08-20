<template>
  <page-wrapper
    title="Projects"
    subtitle="A collection of projects I've worked on, showcasing various technologies and skills"
    max-width="wide"
  >
    <!-- Projects Grid -->
    <v-row>
      <v-col
        v-for="(project, index) in projects"
        :key="index"
        cols="12"
        md="6"
        class="mb-6"
      >
        <v-card class="project-card" elevation="4" hover>
          <!-- Project Image -->
          <v-img
            :src="project.image"
            :aspect-ratio="16 / 9"
            cover
            class="project-image"
          >
            <div class="project-overlay">
              <v-chip
                v-for="tech in project.technologies"
                :key="tech"
                class="ma-1"
                size="small"
              >
                {{ tech }}
              </v-chip>
            </div>
          </v-img>

          <!-- Project Content -->
          <v-card-title class="headline">
            {{ project.title }}
          </v-card-title>

          <v-card-subtitle class="pb-2">
            {{ project.subtitle }}
          </v-card-subtitle>

          <v-card-text>
            <p class="project-description">
              {{ project.description }}
            </p>

            <!-- Key Features -->
            <div class="mt-3">
              <h4 class="mb-2">Key Features:</h4>
              <ul class="feature-list">
                <li v-for="feature in project.features" :key="feature">
                  {{ feature }}
                </li>
              </ul>
            </div>
          </v-card-text>

          <!-- Action Buttons -->
          <v-card-actions class="card-actions">
            <v-btn
              v-if="project.codeLink"
              :href="project.codeLink"
              target="_blank"
              color="primary"
              variant="elevated"
              prepend-icon="mdi-github"
            >
              View Code
            </v-btn>

            <v-btn
              v-if="project.liveLink"
              :href="project.liveLink"
              target="_blank"
              color="primary"
              variant="elevated"
              prepend-icon="mdi-open-in-new"
            >
              Live Demo
            </v-btn>

            <v-spacer class="d-none d-sm-flex"></v-spacer>

            <v-chip
              :color="project.status === 'Completed' ? 'success' : 'warning'"
              size="small"
              class="status-chip"
              :class="{ 'status-completed': project.status === 'Completed' }"
            >
              {{ project.status }}
            </v-chip>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Call to Action -->
    <div class="text-center mt-8">
      <p class="subtitle-1 mb-4">
        Interested in collaborating or have a project in mind?
      </p>
      <v-btn
        href="mailto:brendenrunion@gmail.com"
        color="primary"
        size="large"
        prepend-icon="mdi-email"
      >
        Get In Touch
      </v-btn>
    </div>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';

export default {
  name: 'projects-page',
  components: {
    PageWrapper,
  },
  data() {
    return {
      projects: [
        {
          title: 'GLCM X-ray Classifier',
          subtitle: 'Machine Learning Medical Imaging',
          description:
            'A computer vision project that leverages Gray-Level Co-occurrence Matrix (GLCM) texture analysis to classify X-ray images. Built with Python and scikit-learn, this project demonstrates advanced image processing techniques for medical imaging applications.',
          image:
            'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          technologies: [
            'Python',
            'scikit-learn',
            'OpenCV',
            'NumPy',
            'Matplotlib',
          ],
          features: [
            'GLCM texture feature extraction from X-ray images',
            'Support Vector Machine (SVM) classification',
            'Image preprocessing and normalization pipeline',
            'Performance evaluation with accuracy metrics',
            'Visualization of classification results',
          ],
          liveLink: null,
          codeLink: 'https://github.com/bdog18/glcm-xray-classifier',
          status: 'Completed',
        },
        {
          title: 'AutoDocGen',
          subtitle: 'AI-Powered Documentation Generator',
          description:
            'An intelligent documentation generation tool that leverages Large Language Models to automatically create comprehensive docstrings for Python code. Currently supports Python with planned expansion to JavaScript and C# codebases.',
          image:
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          technologies: ['Python', 'OpenAI API', 'AST Parsing', 'CLI'],
          features: [
            'Automatic Python docstring generation using LLM',
            'AST-based code analysis for context understanding',
            'Command-line interface for batch processing',
            'Support for multiple docstring formats (Google, NumPy)',
            'Planned multi-language support (JavaScript, C#)',
          ],
          liveLink: null,
          codeLink: 'https://github.com/bdog18/auto-doc-generator',
          status: 'In Progress',
        },
      ],
    };
  },
  computed: {},
  methods: {},
};
</script>

<style scoped>
.project-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  border-radius: var(--radius-card);
  overflow: hidden;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
}

.project-image {
  position: relative;
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, transparent 100%);
  padding: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.project-overlay .v-chip {
  opacity: 0.9;
  background-color: rgba(var(--v-theme-secondary), 0.9) !important;
}

.project-description {
  font-size: var(--font-body);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.feature-list {
  padding-left: 1.2rem;
  margin: 0;
}

.feature-list li {
  font-size: var(--font-small);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.v-card-title {
  font-size: var(--font-card-title) !important;
  font-weight: 600 !important;
  line-height: 1.3 !important;
  padding-bottom: 0.5rem !important;
  /* v-card-title truncates to one line by default, which clips longer names
     on narrow cards. */
  white-space: normal;
  overflow-wrap: break-word;
}

.v-card-subtitle {
  font-size: var(--font-small) !important;
  opacity: 0.8;
  font-weight: 500 !important;
  white-space: normal;
}

.v-card-text {
  flex-grow: 1;
  padding-top: 1rem !important;
}

.card-actions {
  margin-top: auto;
  /* Buttons and the status chip wrap onto a second line instead of
     overflowing the card on a phone. */
  flex-wrap: wrap;
  padding: var(--content-padding-tight) 1rem 1rem 1rem !important;
  border-top: 1px solid rgba(var(--v-theme-on-surface), 0.12);
}

.status-chip {
  opacity: 0.9 !important;
  background-color: rgba(var(--v-theme-warning), 0.9) !important;
  color: rgb(var(--v-theme-on-surface)) !important;
}

.status-chip.status-completed {
  background-color: rgba(var(--v-theme-success), 0.9) !important;
}

.status-chip.v-chip--variant-elevated {
  background-color: rgba(var(--v-theme-warning), 0.9) !important;
  color: rgb(var(--v-theme-on-surface)) !important;
}

.status-chip.status-completed.v-chip--variant-elevated {
  background-color: rgba(var(--v-theme-success), 0.9) !important;
}

/* Lift-on-hover is a pointer affordance; it just causes jitter on touch. */
@media (hover: none) {
  .project-card:hover {
    transform: none;
  }
}
</style>
