<template>
  <page-wrapper
    title="About Me"
    subtitle="Get to know more about my background, experience, and passion for data science and software engineering"
    max-width="wide"
  >
    <!-- Text with Inline Image -->
    <div class="about-me-text">
      <!-- Floating Profile Image -->
      <div class="image-float-wrapper">
        <v-img
          :src="require('@/assets/brenden1.png')"
          alt="Brenden Runion Profile Picture"
          class="about-me-image"
        />
      </div>

      <!-- Introduction -->
      <p class="text-h6 font-weight-medium">Hi, I'm Brenden Runion!</p>
      <p>
        I'm a <strong>Data Scientist</strong> and
        <strong>Full-Stack Engineer</strong> with a deep interest in turning
        data into actionable insights and scalable solutions. I specialize in
        applying statistical analysis, machine learning, and modern data
        engineering practices to solve real-world problems in meaningful ways.
      </p>

      <!-- Experience -->
      <p>
        I bring hands-on experience with <strong>ETL pipelines</strong>,
        <strong>machine learning model development</strong>, and
        <strong>end-to-end data workflows</strong>. I've built semantic search
        engines using Wikipedia data, designed and trained deep learning models
        for image classification, and developed web-based data tools using
        frameworks like C#, LINQ, and Vue.js. I work comfortably with
        technologies such as Python, Spark, Scikit-Learn, Pandas, and NumPy to
        build robust data systems that support business goals.
      </p>

      <p>
        I'm currently working as a <strong>Full Stack Engineer</strong>, where I
        build scalable web applications and backend services that integrate
        seamlessly with data pipelines and databases. I work across the stack
        using technologies like C#, LINQ, JavaScript, Vue.js, SQL, and REST APIs
        to deliver responsive, user-focused solutions. This role has sharpened
        my ability to design systems end-to-end—from frontend components to
        backend architecture and data flow.
      </p>

      <p>
        In addition to my engineering work, I have hands-on experience with
        <strong>machine learning</strong>, <strong>data analysis</strong>, and
        <strong>ETL development</strong>. My portfolio includes projects such as
        building a semantic search engine using Wikipedia data and FAISS,
        training custom neural networks for image classification, and conducting
        exploratory analysis on datasets like the Global Terrorism Database. I
        work comfortably with technologies such as Python, Spark, Scikit-Learn,
        Pandas, and PySpark to build robust data systems that support business
        goals. I use tools like Jupyter, Git, and Docker in my daily workflow.
      </p>

      <!-- Education and Background -->
      <p>
        With a strong academic foundation—dual bachelor's degrees in Sociology
        and Statistics, and an
        <strong>M.S. in Data Science from the University of Denver</strong>
        (4.0 GPA)—I combine technical expertise with a nuanced understanding of
        human behavior and social systems. This helps me approach data
        challenges with both analytical rigor and contextual awareness.
      </p>

      <!-- Soft Skills and Growth Mindset -->
      <p>
        I'm a collaborative problem-solver who values communication, continuous
        learning, and impact. I'm currently learning Spanish to broaden my
        communication skills, and I thrive in environments that encourage
        curiosity, cross-functional teamwork, and innovation.
      </p>
    </div>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';

export default {
  name: 'about-me',
  components: {
    PageWrapper,
  },
};
</script>

<style scoped>
.about-me-text {
  font-size: var(--font-body);
}

.about-me-text p {
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.image-float-wrapper {
  float: right;
  /* Grows with the column but never dominates a tablet-width page. */
  width: clamp(180px, 35%, 320px);
  margin: 0 0 1rem 1.5rem;
  border: 4px solid rgba(var(--v-theme-on-surface), 0.2);
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.3s ease;
}

.about-me-image {
  width: 100%;
  height: auto;
  display: block;
}

/* Below this the float leaves too little room for a readable line length, so
   the image goes full width above the text instead. */
@media (max-width: 720px) {
  .image-float-wrapper {
    float: none;
    width: min(100%, 320px);
    margin: 0 auto 1.25rem auto;
  }
}
</style>
