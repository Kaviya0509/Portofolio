import React, { useState, useEffect, useRef } from "react";
import "./App.scss";
import kaviya from "./kavya.jpg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        menuRef.current &&
        menuBtnRef.current &&
        !menuRef.current.contains(e.target) &&
        !menuBtnRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <div>
      {/* Navbar */}
      <div className="portfolio">
        <nav className="navbar">
          <div className="logo">Kaviyapriya P</div>

          <div
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuBtnRef}
          >
            <i className="fa fa-bars"></i>
          </div>

          <ul
            className={`nav-links ${menuOpen ? "open" : ""}`}
            ref={menuRef}
          >
            <li>
              <a href="#home" className="active">
                Home
              </a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <button
              type="button"
              className="full-btn"
              data-bs-toggle="modal"
              data-bs-target="#aboutModal"
            >
              About Me
            </button>
          </ul>
        </nav>
      </div>

      {/* Home Section */}
      <section className="home-section" id="home">
        <div className="home-left">
          <h1>Hello, I'm <strong>Kaviyapriya</strong></h1>
          <h2 className="typing">Frontend Developer</h2>
          <p>I hope you're doing well</p>

          <div className="btn-group">
            <button className="hire-btn">Hire Me</button>
            <a href="./Resume.pdf" download>
              <button className="resume-btn">
                Resume <i className="fa-solid fa-download"></i>
              </button>
            </a>
          </div>

          <div className="social-icons">
            <a href="https://github.com/"><i className="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/feed/"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>

        <div className="home-right">
          <div className="image-wrapper">
            <img src={kaviya} alt="Kaviyapriya" className="move-img" />
          </div>
          <div className="badge">
            <i className="fa-solid fa-play"></i>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <h2 className="skills-header">My Skills <hr /></h2>
        <p className="skills-subtext">Here are my skills.</p>

        <div className="skills-container">
          <div className="skills-left">
            {[
              { name: "HTML", icon: "fa-html5", width: "85%" },
              { name: "CSS", icon: "fa-css3-alt", width: "80%" },
              { name: "JavaScript", icon: "fa-js", width: "75%" },
              { name: "Material UI", icon: "fa-m", width: "70%" },
              { name: "Bootstrap", icon: "fa-bootstrap", width: "70%" },
              { name: "Sass", icon: "fa-brands fa-sass", width: "80%" },
              { name: "Github", icon: "fa-brands fa-github", width: "80%" }
            ].map((skill, idx) => (
              <div className="skill" key={idx}>
                <div className="skill-name"><i className={`fa-brands ${skill.icon}`}></i> {skill.name}</div>
                <div className="progress-bar"><div className="progress" style={{ width: skill.width }}></div></div>
              </div>
            ))}
          </div>

          <div className="skills-right">
            {[
              { name: "React Js", icon: "fa-react" },
              { name: "Javascript", icon: "fa-brands fa-js" },
            ].map((skill, idx) => (
              <div className="skill-card" key={idx}>
                <i className={`fa-brands ${skill.icon}`}></i>
                <p>{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="roles-section" id="roles">
  <h2 className="roles-header">Roles & Responsibilities</h2>
  <div className="roles-container">
    <ul>
      <li>Developed responsive web applications using React.js, HTML5, CSS3, and JavaScript (ES6+).</li>
      <li>Implemented UI components, reusable React components, and custom hooks for dynamic functionality.</li>
      <li>Integrated REST APIs using Axios / Fetch to display and manage data efficiently.</li>
      <li>Collaborated with designers and backend developers to convert Figma designs into pixel-perfect web pages.</li>
      <li>Ensured cross-browser compatibility and responsive design across devices.</li>
      <li>Performed form validation using Formik and Yup and implemented error handling.</li>
      <li>Managed application state using Context API / Redux (if applicable).</li>
      <li>Optimized web pages for performance, speed, and SEO best practices.</li>
      <li>Participated in code reviews and debugging to maintain code quality.</li>
      <li>Assisted in deployment and version control using Git/GitHub.</li>
      <li>Implemented session-based authentication and worked on user login flows (OTP-based or traditional).</li>
    </ul>
  </div>
</section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <h2 className="projects-header">My Projects</h2>
        <div className="projects-container">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>This portfolio website showcases my journey and expertise as a front-end developer. It highlights my technical skills, featured projects, and professional background through an interactive and visually appealing design. Built using React, SCSS, and Bootstrap, the site ensures a smooth user experience across all devices. It reflects my passion for creating responsive, modern, and user-friendly web applications.</p>
          </div>

          <div className="project-card">
            <h3>Myclnq</h3>
            <p>Built a healthcare web application using React.js for doctor-patient communication. Implemented
              responsive UI components for appointment booking, chat, and patient management features. Integrated Firebase Authentication and Firestore for secure user login and real-time data storage.
           </p>
          </div>

          
          <div className="project-card">
            <h3>BharatVerse</h3>
            <p>Developed the BharatVerse web application using React.js and Redux. Built reusable components for event listings, cultural content, and community interactions. Integrated RESTful APIs for user authentication, content management, and real-time updates.</p>
          </div>

          
          <div className="project-card">
            <h3>SPM</h3>
            <p>SPM – Synclovis Project Management is a web application similar to Clockify where employees can track their working hours, daily tasks, and project activities. The system includes time tracking, reporting, user management, attendance logging, and analytics.</p>
          </div>

          
          <div className="project-card">
            <h3>iPhone Store</h3>
            <p>Discover the latest iPhones and accessories at our store, where innovation meets style. Explore a wide range of models designed to keep you connected and productive. Enjoy expert guidance, exceptional service, and exclusive deals on every purchase. Elevate your mobile experience with cutting-edge technology at your fingertips.</p>
          </div>
        </div>
      </section>

      {/* Bootstrap Modal */}
      <div
        className="modal fade"
        id="aboutModal"
        tabIndex="-1"
        aria-labelledby="aboutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content about-modal">
            <div className="modal-body text-center p-5">
              <h2 id="aboutModalLabel" className="mb-3">About Me</h2>
              <p>
                Hi there, I'm <strong>Kaviyapriya</strong>, a passionate Frontend
                Developer who loves creating beautiful and functional web
                experiences.
              </p>
              <p>
                I have experience with HTML, CSS, JavaScript, React, Bootstrap,
                and Sass. I enjoy learning new technologies and improving my
                design skills.
              </p>
              <div className="contact-info mt-4">
                <p><i className="fa-solid fa-location-dot"></i> Bangalore,560100</p>
                <p><i className="fa-solid fa-envelope"></i> kaviyapriya9510@gmail.com</p>
                <p><i className="fa-solid fa-phone"></i> +91 9361589540</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-icons">
        <i className="fa-brands fa-react"></i>
        <i className="fa-brands fa-node-js"></i>
        <i className="fa-brands fa-js"></i>
      </footer>
    </div>
  );
}

export default App;