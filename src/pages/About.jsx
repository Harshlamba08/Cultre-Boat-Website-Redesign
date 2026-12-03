import "./About.css";

import about1 from "../assets/about-1.jpeg";
import about2 from "../assets/about-2.jpg";
import about3 from "../assets/about-3.jpg";

function About() {
  const emailHref = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ? "mailto:sanya@cultreboat.com"
    : "https://mail.google.com/mail/?view=cm&fs=1&to=sanya@cultreboat.com";

  const people = [
    "MARKETERS",
    "COPYWRITERS",
    "THINKERS",
    "SOCIAL MEDIA ENTHUSIASTS",
    "VISUAL DESIGNERS",
  ];

  const process = [
    {
      number: "01",
      title: "DECODE THE BRAND",
      description:
        "Brand positioning and strategy that defines who the brand is and who it speaks to.",
    },
    {
      number: "02",
      title: "SHAPE THE IDENTITY",
      description:
        "Brand identity, visual vocabulary and tone of voice that carry the story consistently.",
    },
    {
      number: "03",
      title: "CREATE ACROSS MEDIA",
      description:
        "Print and digital design, campaigns and collaterals built from one brand system.",
    },
    {
      number: "04",
      title: "AMPLIFY AND GROW",
      description:
        "Content creation, influencer collaboration and creative consultancy to build engagement.",
    },
  ];

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">BEHIND THE CREATIVE CULTURE</span>

          <h1>
            WE CREATE
            <br />
            <span>EXPERIENCES</span>
            <br />
            THAT CONNECT
          </h1>

          <p>
            We are a creative studio bringing brands to life through thoughtful
            strategy, design and meaningful storytelling.
          </p>

          <a href="#our-story" className="about-hero-btn">
            DISCOVER OUR STORY <span>↗</span>
          </a>

          <div className="about-hero-note">
            CREATIVITY WITH PURPOSE. STORIES THAT MATTER.
          </div>
        </div>

        <div className="about-hero-visual">
          <div className="about-image-main">
            <img src={about1} alt="Creative production behind the scenes" />

            <span className="about-image-label">BEHIND THE SCENES</span>
          </div>

          <div className="about-image-small small-one">
            <img src={about2} alt="Creative team and production setup" />
          </div>

          <div className="about-image-small small-two">
            <img src={about3} alt="Creative styling and visual production" />
          </div>
        </div>

        <div className="about-hero-bottom">
          <span className="about-hero-number">01</span>
          <span className="about-hero-caption">CREATIVITY IN EVERY FRAME</span>
        </div>

        <a href="#our-story" className="about-scroll">
          <span></span>
          SCROLL TO EXPLORE
        </a>
      </section>

      {/* Our Story */}
      <section className="about-story" id="our-story">
        <div className="about-section-top">
          <span>02 / OUR STORY</span>
          <span>WHO WE ARE</span>
        </div>

        <div className="about-story-content">
          <div className="about-story-left">
            <span className="about-label">THE CREATIVE JOURNEY</span>

            <h2>
              EVERYBODY LOVES A GOOD STORY.{" "}
              <span>AND WE LOVE TO BUILD THEM.</span>
            </h2>
          </div>

          <div className="about-story-right">
            <p>
              We're a creative studio that specializes in brand strategy and
              digital creation, who enjoy a close working relationship with each
              of our clients and engaging in meaningful digital experiences.
            </p>

            <div className="about-story-highlight">
              <span>IDEAS WITH PURPOSE.</span>
              <span>CREATIVITY WITH IMPACT.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our People */}
      <section className="about-people">
        <div className="about-section-top">
          <span>03 / OUR PEOPLE</span>
          <span>THE MINDS BEHIND THE WORK</span>
        </div>

        <div className="about-people-content">
          <span className="about-label">ONE CREATIVE COMMUNITY</span>

          <h2>
            DIFFERENT MINDS. <span>ONE</span>
            <br />
            <span>CREATIVE SPIRIT.</span>
          </h2>

          <div className="people-tags">
            {people.map((person, index) => (
              <span className="people-tag" key={index}>
                {person}
              </span>
            ))}
          </div>

          <p className="about-people-description">
            WE'RE MARKETERS, COPYWRITERS, THINKERS, SOCIAL MEDIA ENTHUSIASTS,
            VISUAL DESIGNERS AND MOST IMPORTANTLY, COMMUNICATORS.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="about-experience">
        <div className="about-section-top">
          <span>04 / OUR EXPERIENCE</span>
          <span>BUILT ON EXPERIENCE</span>
        </div>

        <div className="about-experience-heading">
          <span className="about-label">OUR JOURNEY SO FAR</span>
          <h2>EXPERIENCE THAT SPEAKS</h2>
        </div>

        <div className="about-stats">
          <div className="about-stat">
            <h3>
              10<span>+</span>
            </h3>
            <p>YEARS OF EXPERIENCE</p>
          </div>

          <div className="about-stat">
            <h3>
              50<span>+</span>
            </h3>
            <p>BRANDS SERVED</p>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="about-process">
        <div className="about-section-top">
          <span>05 / HOW WE WORK</span>
          <span>OUR APPROACH</span>
        </div>

        <div className="about-process-heading">
          <span className="about-label">A THOUGHTFUL PROCESS</span>
          <h2>
            FROM FIRST IDEA <span>TO</span>
            <br />
            <span>LASTING IMPACT.</span>
          </h2>
        </div>

        <div className="process-grid">
          {process.map((item) => (
            <div className="process-card" key={item.number}>
              <span className="process-number">{item.number}</span>

              <span className="process-line"></span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="about-contact">
        <div className="about-section-top">
          <span>06 / LET'S CONNECT</span>
          <span>START A CONVERSATION</span>
        </div>

        <div className="about-contact-content">
          <span className="about-label">HAVE SOMETHING IN MIND?</span>

          <h2>
            HAVE A STORY <span>TO TELL?</span>
          </h2>

          <p>Let's create something meaningful together.</p>

          <a href={emailHref} className="about-contact-btn">
            START A CONVERSATION <span>↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export default About;
