
import { useState, useEffect } from "react";
import "./default.css";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");

  useEffect(() => {
    const titles = {
      Home: "Welcome",
      Introduction: "Introduction",
      Contract: "Course Contract",
      About: "About",
    };

    document.title = `Duyen Bachu's Disco Bunny | ITIS3135 | ${titles[currentPage]}`;
  }, [currentPage]);

  const pages = [
    { name: "Home", label: "Home" },
    { name: "Introduction", label: "Introduction" },
    { name: "Contract", label: "Course Contract" },
    { name: "About", label: "About" },
  ];

  function navigateTo(page) {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

  function renderPage() {
    switch (currentPage) {
      case "Home":
        return (
          <>
            <section id="home" aria-labelledby="home-heading">
              <h2 id="home-heading">Welcome</h2>

              <p>
                Welcome to my ITIS 3135 course website! I am Duyen Bachu,
                and this website showcases my learning, assignments, and
                projects in Front-End Web Application Development at UNC
                Charlotte.
              </p>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/bunny.png`}
                  alt="White bunny mascot with bows on its ears"
                  width="200"
                  height="200"
                />
                <figcaption>Welcome to the Disco Bunny Bakery!</figcaption>
              </figure>

              <p>
                Throughout this course, I will be developing websites
                and completing projects using HTML, CSS, JavaScript,
                and other web development tools. This website brings
                together my coursework and practice projects in one place.
              </p>
            </section>

            <section id="projects" aria-labelledby="projects-heading">
              <h2 id="projects-heading">My FreeCodeCamp Projects</h2>

              <p>
                Explore my Responsive Web Design practice projects
                through the links below. These projects share one theme:
                <strong> Disco Bunny Bakery</strong>, a late-night bakery
                where every treat comes with a little sparkle.
              </p>

              <ul>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/survey.html">
                    Survey
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/cards.html">
                    Playing Cards
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/inventory.html">
                    Inventory
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/documentation.html">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/product.html">
                    Product Landing Page
                  </a>
                </li>
              </ul>
            </section>

            <section id="course-pages" aria-labelledby="course-pages-heading">
              <h2 id="course-pages-heading">
                Explore My Other Course Pages
              </h2>

              <p>
                Visit my other course pages to learn more about my
                background, coursework, and assignments.
              </p>

              <ul>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("Introduction");
                    }}
                  >
                    Introduction
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/introduction_form.html">
                    Introduction Form
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/class_introductions.html">
                    Class Introductions
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("About");
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/website_evaluations.html">
                    Website Evaluations
                  </a>
                </li>
                <li>
                  <a href="https://webpages.charlotte.edu/dbachu/itis3135/pictures.html">
                    Everything Pictures
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("Contract");
                    }}
                  >
                    Course Contract
                  </a>
                </li>
              </ul>
            </section>
          </>
        );

      case "Introduction":
        return (
          <>
            <h2>Introduction</h2>

            <section aria-labelledby="intro-heading">
              <h6 id="intro-heading" className="intro-name">
                Duyen 'DJ' Bachu ~ Disco Bunny
              </h6>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/bunny.png`}
                  alt="White bunny mascot with bows on its ears"
                  width="160"
                  height="160"
                />
                <figcaption>
                  Disco Bunny, the mascot of my course website.
                </figcaption>
              </figure>

              <p>
                Hi, my name is Duyen (you can call me DJ or Jemima), and I am
                a senior at UNC Charlotte. I am a Computer Science major with
                a concentration in Cybersecurity. Outside of school, I like
                to bake, play sports, and spend time with my friends.
              </p>
            </section>

            <section aria-labelledby="background-heading">
              <h3 id="background-heading">My Background</h3>

              <ul>
                <li>
                  <strong>Personal Background:</strong> I was raised in
                  Bengaluru, KA, India, and moved to North Carolina several
                  years ago.
                </li>
                <li>
                  <strong>Professional Background:</strong> I have experience
                  working on academic and team-based software development
                  projects. I am continuing to build my technical and
                  professional skills.
                </li>
                <li>
                  <strong>Academic Background:</strong> I am currently
                  pursuing a Bachelor's Degree in Computer Science with a
                  concentration in Cybersecurity and minors in Mathematics
                  and Software Systems. I plan to graduate in Spring 2027.
                </li>
                <li>
                  <strong>Primary Work Computer:</strong> Lenovo Slim 7 Pro X,
                  Windows 11.
                </li>
                <li>
                  <strong>Alternate Computer:</strong> None currently.
                </li>
                <li>
                  <strong>Primary Work Location:</strong> UNC Charlotte campus.
                </li>
                <li>
                  <strong>Backup Work Computer and Location:</strong> None
                  currently.
                </li>
              </ul>
            </section>

            <section aria-labelledby="courses-heading">
              <h3 id="courses-heading">Courses I'm Taking, and Why</h3>

              <ol>
                <li>
                  Current Courses
                  <ol>
                    <li>
                      <strong>
                        ITIS 3135 - Front-End Web App Development:
                      </strong>
                      To get more experience with web development. (
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo("Contract");
                        }}
                      >
                        Course Contract
                      </a>)
                    </li>
                    <li>
                      <strong>
                        ITCS 3153 - Intro Artificial Intelligence:
                      </strong>
                      To learn more about AI.
                    </li>
                    <li>
                      <strong>
                        ITIS 4246 - Competitive Cyber Defense:
                      </strong>
                      To gain more knowledge about cybersecurity.
                    </li>
                    <li>
                      <strong>
                        ITIS 4166 - Backend Application Development:
                      </strong>
                      To learn about backend development.
                    </li>
                    <li>
                      <strong>STAT 3110 - Applied Regression:</strong>
                      To fulfill mathematics minor requirements and
                      strengthen my statistical knowledge.
                    </li>
                    <li>
                      <strong>
                        ITSC 4155 - Software Development Projects:
                      </strong>
                      To gain more team project experience and complete
                      projects that I can include in my resume.
                    </li>
                  </ol>
                </li>
              </ol>
            </section>

            <section aria-labelledby="quote-heading">
              <h3 id="quote-heading">My Favorite Quote</h3>

              <blockquote>
                <p>“We loved because he first loved us.”</p>
                <p>- 1 John 4:19</p>
              </blockquote>
            </section>

            <section aria-labelledby="fun-fact-heading">
              <h3 id="fun-fact-heading">Funny or Interesting Item</h3>
              <p>
                I can wiggle my ears and move each of my eyes individually.
              </p>
            </section>

            <section aria-label="Additional website links">
              <p>
                Explore my{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("Home");
                  }}
                >
                  course projects
                </a>{" "}
                or visit my <a href="../">personal homepage</a>.
              </p>
            </section>
          </>
        );

      case "Contract":
        return (
          <>
            <h2>Course Contract</h2>

            <section>
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/bunny.png`}
                  alt="White bunny mascot with bows on its ears"
                  width="150"
                  height="150"
                />
                <figcaption>
                  Disco Bunny, the mascot of my course website.
                </figcaption>
              </figure>

              <div className="contract-content">
                <p>
                  I,{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("Introduction");
                    }}
                  >
                    Duyen Jemima Bachu
                  </a>
                  , agree to abide by the terms of the course contract in my
                  Fall 2026, ITIS 3135, Front-End Web Application Development
                  course with my instructor, Professor D.I. von Briesen.
                </p>

                <p>
                  I understand that all work that I do on publicly available
                  online tools will be available to the world and will not put
                  information there that is inappropriate for schoolwork, or
                  that I wish to keep private. I also understand that it is my
                  work that counts for attendance, not logins or simply showing
                  up for class.
                </p>

                <p>
                  As such, failure to turn in assignments may show as absences.
                  I also understand that, given the structure and content of
                  this class, it is possible to find many examples online or
                  view my classmates' code directly. I swear that I will only
                  use these resources to learn and will not copy and paste code
                  except where I have properly given credit, and never from
                  my classmates.
                </p>

                <div className="signature">
                  <p>
                    Signed:{" "}
                    <em>Duyen Jemima Bachu, November 30, 2026</em>
                  </p>
                </div>
              </div>
            </section>
          </>
        );

      case "About":
        return (
          <section
            className="course-about"
            aria-labelledby="about-heading"
          >
            <h2 id="about-heading">About</h2>

            <figure>
              <img
                src={`${import.meta.env.BASE_URL}images/me.png`}
                alt="Photo of Duyen Bachu"
                width="250"
                height="250"
              />
              <figcaption>Duyen Bachu</figcaption>
            </figure>

            <figure>
              <img
                src={`${import.meta.env.BASE_URL}images/bunny.png`}
                alt="White bunny mascot with bows on its ears"
                width="160"
                height="160"
              />
              <figcaption>
                Disco Bunny, the mascot for this course website.
              </figcaption>
            </figure>

            <p>
              This page is built in part to demonstrate work for the
              Charlotte class ITIS 3135 - Front-End Web Application
              Development for those sections run by Mr. von Briesen.
              You may find additional information about this course at{" "}
              <a href="https://divonbriesen.github.io/teaching/itis3135/">
                ITIS3135 Course Hub
              </a>.
            </p>

            <p>
              This course seeks to provide students relevant experience
              in front-end web application development by building
              multiple websites using a variety of tools and techniques.
              Throughout the semester, students practice HTML, CSS,
              website organization, validation, and accessibility.
            </p>

            <h3>Tools Used in This Course</h3>

            <ul>
              <li>Visual Studio Code (VS Code)</li>
              <li>Emmet within VS Code</li>
              <li>SFTP via FileZilla</li>
              <li>Git via GitHub Desktop and GitHub.com</li>
              <li>Various browser developer tools</li>
              <li>The Accumulus Validator</li>
              <li>HTML and CSS validation tools</li>
            </ul>

            <h3>Websites and Projects</h3>

            <p>
              The sites students will build, and which this page links
              to, should include the following projects:
            </p>

            <ul>
              <li>
                A personal home portfolio for presenting the student's
                background, interests, and work.
              </li>
              <li>
                A course site containing assignments and projects
                completed throughout ITIS 3135.
              </li>
              <li>
                A design firm website representing a fictitious or
                aspirational design or consulting firm named after
                the student.
              </li>
              <li>
                A Crappy Page intentionally demonstrating poor web
                design practices so students can learn what to avoid.
              </li>
              <li>
                A whimsical product company website featuring a
                creative product and its information.
              </li>
              <li>
                A student, colleague, or peer management tool for
                organizing information and activities.
              </li>
              <li>
                A client project website developed to meet a client's
                needs and requirements.
              </li>
            </ul>

            <h3>Later Course Projects</h3>

            <p>
              Later projects provide opportunities to apply the skills
              learned earlier in the semester to more detailed and
              practical website development tasks.
            </p>

            <ul>
              <li>A course website</li>
              <li>A Crappy Page project</li>
              <li>A whimsical product company project</li>
              <li>A client project website</li>
            </ul>
          </section>
        );

      default:
        return (
          <section>
            <h2>Welcome</h2>
          </section>
        );
    }
  }

  return (
    <div className="website">
      <header className="site-header">
        <h1>Duyen Bachu's Disco Bunny | ITIS3135</h1>

        <p className="tagline">
          <em>Front-End Web Application Development</em>
        </p>

        <nav aria-label="Main navigation">
          <ul>
            {pages.map((page) => (
              <li key={page.name}>
                <a
                  href="#"
                  aria-current={
                    currentPage === page.name ? "page" : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    navigateTo(page.name);
                  }}
                >
                  {page.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="secondary" aria-label="Other sites">
          <ul>
            <li>
              <a href="https://webpages.charlotte.edu/dbachu/">
                Personal Home
              </a>
            </li>
            <li>
              <a href="https://webpages.charlotte.edu/dbachu/itis3135/stuff/BaD%20PaGe%20!.htm">
                Crappy Page
              </a>
            </li>
            <li>
              <a href="https://webpages.charlotte.edu/dbachu/itis3135/hobby/">
                Hobby
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        {renderPage()}
      </main>

      <footer className="site-footer">
        <nav aria-label="External profiles">
          <a href="https://webpages.charlotte.edu/dbachu/">CLT Web</a>
          {" | "}
          <a href="https://duyen05jemima.github.io/">GitHub.io</a>
          {" | "}
          <a href="https://github.com/duyen05jemima">GitHub</a>
          {" | "}
          <a href="https://www.freecodecamp.org/dbachu">freeCodeCamp</a>
          {" | "}
          <a href="https://www.codecademy.com/profiles/dbachu">Codecademy</a>
          {" | "}
          <a href="https://www.linkedin.com/in/duyen-bachu-9570a33b0/">
            LinkedIn
          </a>
        </nav>

        <p>
          Page designed by{" "}
          <a href="https://webpages.charlotte.edu/dbachu/duyenjemimadesigns.com/">
            Duyen Jemima Bachu Designs
          </a>{" "}
          ©2026
        </p>

        <p>
          Certified in: No formal certifications earned yet.
          Completed Responsive Web Design practice projects through
          freeCodeCamp.
        </p>

        <p className="tagline">
          <em>Front-End Web Application Development</em>
        </p>

        <div
          id="validators"
          style={{
            display: "block",
            visibility: "visible",
            opacity: 1,
            backgroundColor: "#ffffff",
            color: "#000000",
            border: "3px solid #000000",
            padding: "20px",
            margin: "20px auto",
            textAlign: "center",
            width: "90%",
            boxSizing: "border-box",
          }}
        >
          <h2>HTML and CSS Validators</h2>

          <p>
            <a
              href="https://validator.w3.org/nu/?doc=https%3A%2F%2Fwebpages.charlotte.edu%2Fdbachu%2Fitis3135%2F"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#0000ee",
                display: "inline-block",
                fontWeight: "bold",
                textDecoration: "underline",
              }}
            >
              HTML Validator
            </a>
          </p>

          <p>
            <a
              href="https://jigsaw.w3.org/css-validator/validator?uri=https%3A%2F%2Fwebpages.charlotte.edu%2Fdbachu%2Fitis3135%2F&profile=css3"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#0000ee",
                display: "inline-block",
                fontWeight: "bold",
                textDecoration: "underline",
              }}
            >
              CSS Validator
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
