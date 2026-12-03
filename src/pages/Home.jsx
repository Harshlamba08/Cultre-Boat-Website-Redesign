import { useNavigate } from "react-router-dom";
import "../pages/Home.css";

import design1 from "../assets/design-1.webp";
import design2 from "../assets/design-2.webp";
import design3 from "../assets/design-3.webp";
import design4 from "../assets/design-4.webp";
import design5 from "../assets/design-5.webp";
import design6 from "../assets/design-6.webp";
import design7 from "../assets/design-7.webp";

function Home() {
  const navigate = useNavigate();

  const emailHref = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ? "mailto:sanya@cultreboat.com"
    : "https://mail.google.com/mail/?view=cm&fs=1&to=sanya@cultreboat.com";

  const scrollToWork = () => {
    document.getElementById("selected-work")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <h1>CREATIVE CULTURE BOLD IDEAS</h1>

        <p>
          We bring brands to life through design, PR and social storytelling.
        </p>

        <button onClick={scrollToWork}>EXPLORE OUR WORK</button>

        <div className="hero-collage">
          <div className="collage-image image-one">
            <img src={design4} alt="Fashion campaign" />
            <span className="image-label">DESIGN</span>
          </div>

          <div className="collage-image image-two">
            <img src={design5} alt="Fashion editorial" />
            <span className="image-label">PR</span>
          </div>

          <div className="collage-image image-three">
            <img src={design6} alt="Creative brand campaign" />
            <span className="image-label">SOCIAL</span>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services" id="services">
        <div className="services-heading">
          <span>WHAT WE DO</span>
          <h2>
            CREATIVITY THAT
            <br />
            MAKES AN IMPACT.
          </h2>
        </div>

        <div className="services-grid">
          <div className="service-item">
            <span className="service-number">01 /</span>
            <h2>DESIGN</h2>
            <p>
              Building distinctive visual identities and digital experiences
              that make brands unforgettable.
            </p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-item">
            <span className="service-number">02 /</span>
            <h2>PUBLIC RELATIONS</h2>
            <p>
              Creating meaningful connections, brand visibility and stories that
              people want to talk about.
            </p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-item">
            <span className="service-number">03 /</span>
            <h2>SOCIAL</h2>
            <p>
              Turning creative ideas into engaging digital content that builds
              communities.
            </p>
            <span className="service-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="selected-work" id="selected-work">
        <h2>SELECTED WORK</h2>

        <div className="work-grid">
          <div className="work-item">
            <img src={design1} alt="Fashion brand identity campaign" />
            <h3>BRAND IDENTITY</h3>
          </div>

          <div className="work-item">
            <img src={design7} alt="Fashion digital experience project" />
            <h3>DIGITAL EXPERIENCE</h3>
          </div>

          <div className="work-item">
            <img src={design3} alt="Fashion social campaign" />
            <h3>SOCIAL CAMPAIGN</h3>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview">
        <div className="about-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>
            A CREATIVE STUDIO FOR
            <span> CULTURE-DRIVEN BRANDS</span>
          </h2>

          <p>
            We are a creative studio bringing brands to life through strategy,
            design and digital storytelling. We create meaningful experiences
            that connect brands with culture.
          </p>

          <button onClick={() => navigate("/about")}>
            MORE ABOUT US <span>↗</span>
          </button>
        </div>

        <div className="about-image">
          <img src={design2} alt="Cultre Boat creative fashion campaign" />
          <span className="about-image-caption">CREATIVITY MEETS CULTURE</span>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-cta" id="contact">
        <h2>HAVE A STORY TO TELL?</h2>
        <p>LET'S WORK TOGETHER</p>

        <a className="contact-button" href={emailHref}>
          GET IN TOUCH
        </a>
      </section>
    </main>
  );
}

export default Home;
