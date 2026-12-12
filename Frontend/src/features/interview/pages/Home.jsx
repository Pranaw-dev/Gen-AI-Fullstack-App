import { useState, useRef } from "react";
import "../style/home.scss";

// Maximum resume size: 5 MB
const MAX_RESUME_SIZE = 5 * 1024 * 1024;

const SAMPLE_JOB_DESCRIPTION = `
JOB TITLE: Graduate Software Engineer - Backend Development

EXPERIENCE: 0-1 Years (Entry-Level)

We are looking for a motivated Graduate Software Engineer
with a strong foundation in programming, backend development,
database management, and software engineering principles.

KEY RESPONSIBILITIES:

1. Develop backend applications using Node.js, Express.js, and Java.
2. Design and integrate RESTful APIs.
3. Work with MongoDB and MySQL databases.
4. Implement authentication using JWT.
5. Integrate backend services with React.js applications.
6. Debug application issues and write maintainable code.

REQUIRED SKILLS:

- JavaScript and Java programming.
- Node.js and Express.js.
- REST API development.
- MongoDB and MySQL.
- JWT authentication.
- React.js, HTML, and CSS.
- Git and GitHub.
- Object-Oriented Programming.
- Problem-solving and debugging.
`;

const Home = () => {
  const [jobDescription, setJobDescription] = useState("");

  // Resume file state
  const [resumeFile, setResumeFile] = useState(null);

  // Resume validation error
  const [resumeError, setResumeError] = useState("");

  // Reference to the actual file input
  const resumeInputRef = useRef(null);

  // Handle resume selection and validation
  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    // Check PDF extension and MIME type
    const isPDF =
      file.name.toLowerCase().endsWith(".pdf") &&
      (!file.type || file.type === "application/pdf");

    if (!isPDF) {
      setResumeFile(null);
      setResumeError("Only PDF files are allowed.");
      event.target.value = "";
      return;
    }

    // Check maximum file size
    if (file.size > MAX_RESUME_SIZE) {
      setResumeFile(null);
      setResumeError("Resume size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    // File passed validation
    setResumeFile(file);
    setResumeError("");
  };

  // Handle resume removal
  const handleRemoveResume = () => {
    setResumeFile(null);
    setResumeError("");

    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
  };

  // Load sample job description
const handleLoadSampleRole = () => {
  setJobDescription(SAMPLE_JOB_DESCRIPTION.trim());
};

// Clear job description
const handleClearJobDescription = () => {
  setJobDescription("");
};

  return (
    <main className="home">
      <div className="home__container">
        <header className="home__hero">
          <h1>
            Create Your Custom <span>Interview Plan</span>
          </h1>
          <p>
            Let our AI analyze the job requirements and your unique profile to
            build a tailored interview strategy.
          </p>
        </header>

        {/* UI layer only: form behaviour will be added through hooks/state/API later. */}
        <section className="strategy-card" aria-label="Interview plan details">
          <div className="strategy-card__body">
            <section className="form-panel form-panel--job">
              <div className="section-heading">
                <div className="section-heading__title">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8V6m-11 0h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 4h16m-10 0v2h4v-2" />
                  </svg>
                  <h2>Target Job Description</h2>
                </div>
                <span className="tag tag--required">Required</span>
              </div>

              <label className="sr-only" htmlFor="jobDescription">
                Target job description
              </label>
              <textarea
                className="text-field text-field--job"
                id="jobDescription"
                name="jobDescription"
                maxLength={5000}
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder={
                  "Paste the full job description here...\n\ne.g. 'Backend Engineer requires experience with Node.js, REST APIs, databases, and authentication...'"
                }
              />


              <div className="field-footer">
                <div
                  className="field-footer__actions"
                  aria-label="Job description actions"
                >
                  <button
                    type="button"
                    className="text-action"
                    onClick={handleLoadSampleRole}
                  >
                    Load sample role
                  </button>

                  <button
                    type="button"
                    className="text-action text-action--muted"
                    onClick={handleClearJobDescription}
                  >
                    Clear
                  </button>
                </div>

                <span className="character-count">
                  {jobDescription.length.toLocaleString("en-US")} / 5,000 chars
                </span>
              </div>

            </section>

            <section className="form-panel form-panel--profile">
              <div className="section-heading">
                <div className="section-heading__title">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0H5Z" />
                  </svg>
                  <h2>Your Profile</h2>
                </div>
              </div>

              <div className="resume-field">
                <div className="field-label-row">
                  <label className="field-label" htmlFor="resume">
                    Upload Resume
                  </label>
                  <span className="tag tag--recommended">Best Results</span>
                </div>

                <div className="upload-zone">

                  {/* Resume file input */}
                  <input
                    ref={resumeInputRef}
                    className="upload-zone__input"
                    id="resume"
                    name="resume"
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleResumeChange}
                    aria-describedby="resumeHint"
                  />

                  {resumeFile ? (

                    // Show selected resume
                    <div className="resume-selected">

                      <div className="resume-selected__details">

                        <span className="resume-selected__name">
                          {resumeFile.name}
                        </span>

                        <span className="resume-selected__meta">
                          {(resumeFile.size / 1024).toFixed(0)} KB · Attached
                        </span>

                      </div>

                      <button
                        type="button"
                        className="resume-selected__remove"
                        onClick={handleRemoveResume}
                      >
                        Remove
                      </button>

                    </div>

                  ) : (

                    // Show upload area
                    <label
                      className="upload-zone__label"
                      htmlFor="resume"
                    >

                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7.5 18.5H6a4 4 0 0 1-.6-7.95A6.5 6.5 0 0 1 18 9.2a4.7 4.7 0 0 1-.5 9.3h-1.2M12 15V5m0 0L8.5 8.5M12 5l3.5 3.5" />
                      </svg>

                      <span className="upload-zone__title">
                        Click to upload
                      </span>

                      <span className="upload-zone__hint" id="resumeHint">
                        PDF only (Max 5 MB)
                      </span>

                    </label>

                  )}

                </div>

                {/* Display validation errors */}
                {resumeError && (
                  <p className="resume-error" role="alert">
                    {resumeError}
                  </p>
                )}
              </div>

              <div className="or-divider" aria-hidden="true">
                <span />
                <small>OR</small>
                <span />
              </div>

              <div className="self-description-field">
                <label className="field-label" htmlFor="selfDescription">
                  Quick Self-Description
                </label>
                <textarea
                  className="text-field text-field--description"
                  id="selfDescription"
                  name="selfDescription"
                  rows={4}
                  placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                />
              </div>

              <div className="info-callout">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5m0-8h.01" />
                </svg>
                <p>
                  Either a <strong>Resume</strong> or a <strong>Self Description</strong> is
                  required to generate a personalized plan.
                </p>
              </div>
            </section>
          </div>

          <footer className="strategy-card__footer">
            <div className="generation-note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>AI-Powered Strategy Generation</span>
            </div>

            <button type="button" className="generate-button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15ZM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15Z" />
              </svg>
              <span>Generate My Interview Strategy</span>
            </button>
          </footer>
        </section>
      </div>
    </main>
  );
};

export default Home;
