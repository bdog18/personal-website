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
          href="/Brenden-Runion-Resume.pdf"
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
          <h1>Brenden Runion</h1>
          <p class="contact">
            brendenrunion@gmail.com ❖ (307) 274-6129 ❖ Denver, Colorado
          </p>

          <hr />

          <h2>WORK EXPERIENCE</h2>
          <div>
            <div class="experience-header">
              <strong>Gannett Peak Technical Services</strong>
              <span>Jun 2021 - Present</span>
            </div>
            <div class="subtitle-info">
              <p>Full Stack Software Engineer</p>
              <p>Cheyenne, WY (Remote)</p>
            </div>
            <ul>
              <li>
                Lead Engineer for Wyoming Department of Health's Behavioral
                Health Management System (BHMS), creating full stack solutions
                using C#, SQL Server, and Vue.js.
              </li>
              <li>
                Designed and implemented 20+ dynamic reports using SQL and Power
                BI.
              </li>
              <li>
                Engineered a HIPAA-compliant Medicaid claims ingestion pipeline.
              </li>
              <li>
                Developed automated Python ETL pipelines consolidating data from
                APIs, CSVs, and databases.
              </li>
              <li>
                Optimized Power BI data models and implemented Selenium
                regression testing.
              </li>
            </ul>
          </div>

          <h2>EDUCATION</h2>
          <div>
            <div class="experience-header">
              <strong>University of Denver</strong>
              <span>Jan 2024 - Jun 2025</span>
            </div>
            <div class="subtitle-info">
              M.S. Data Science
              <em>Denver, CO</em>
            </div>

            <div class="experience-header">
              <strong>University of Wyoming</strong>
              <span>Aug 2017 - Jun 2023</span>
            </div>
            <div class="subtitle-info">
              B.S. Statistics, B.A. Sociology
              <em>Laramie, WY</em>
            </div>
          </div>

          <h2>PROJECTS</h2>
          <div>
            <strong class="experience-header"
              >BHMS - Medicaid Claims Integration</strong
            >
            <ul>
              <li>
                Integrated Medicaid claims with BHMS via a custom C# application
                using secure, auditable processes.
              </li>
              <li>
                Ensured HIPAA compliance with secure data handling and audit
                logs.
              </li>
            </ul>
            <strong class="experience-header"
              >BHMS - Data Analytics & Reporting</strong
            >
            <ul>
              <li>
                Developed 20+ dynamic reports with Vue.js and SQL, delivering
                insights on service utilization, provider comparisons, and
                demographic trends.
              </li>
              <li>
                Created exportable reports (Excel, PDF) and optimized SQL
                queries for large datasets, improving report load times.
              </li>
            </ul>
            <strong class="experience-header"
              >High Country Behavioral Health - Data Integration</strong
            >
            <ul>
              <li>
                Built a recurring, automated ETL pipeline using Python to
                consolidate data from BambooHR, Intuit, and InSync DB into SQL
                Server.
              </li>
              <li>
                Developed Power BI-optimized SQL views, reducing report latency
                and empowering end users to create their own reports.
              </li>
            </ul>
          </div>

          <h2>TECHNICAL SKILLS</h2>
          <ul>
            <li>
              <strong>Programming:</strong> Python, SQL, C#, JavaScript, R
            </li>
            <li>
              <strong>Frameworks:</strong> Vue.js, .NET8, Flask, LINQ, .NET
              Framework
            </li>
            <li><strong>Databases:</strong> MSSQL, MySQL, NoSQL</li>
            <li>
              <strong>ML & AI:</strong> Scikit-Learn, TensorFlow, PyTorch,
              XGBoost, Pandas, NumPy
            </li>
            <li>
              <strong>Visualization:</strong> Matplotlib, Seaborn, Plotly, Power
              BI
            </li>
            <li>
              <strong>Big Data & Cloud:</strong> Azure Databricks, PySpark,
              Docker
            </li>
          </ul>
        </div>
      </div>
    </div>
  </page-wrapper>
</template>

<script>
import PageWrapper from '@/components/layout/PageWrapper.vue';

export default {
  name: 'resume-page',
  components: {
    PageWrapper,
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
