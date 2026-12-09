import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow light">WELCOME TO ABC PUBLIC SCHOOL</span>
          <h1>Where young minds<br /><em>grow and shine.</em></h1>
          <p>We inspire curiosity, build confidence and prepare students to make a positive difference in the world.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/about">Discover our school</Link>
            <Link className="btn btn-outline" to="/contact">Contact us</Link>
          </div>
        </div>
        <div className="hero-note"><strong>25+</strong><span>Years of<br />learning together</span></div>
      </section>

      <section className="stats container">
        <div><strong>1,200+</strong><span>Happy students</span></div>
        <div><strong>75+</strong><span>Dedicated teachers</span></div>
        <div><strong>30+</strong><span>Learning spaces</span></div>
        <div><strong>100%</strong><span>Committed to growth</span></div>
      </section>

      <section className="section container intro-grid">
        <div className="image-frame"><img src="/src/assets/students-learning.svg" alt="Students learning together in a classroom" /></div>
        <div className="section-copy">
          <span className="eyebrow">A PLACE TO BELONG</span>
          <h2>Education that goes beyond the classroom.</h2>
          <p>At ABC Public School, learning is an exciting journey. Our caring teachers encourage students to ask questions, explore ideas and develop the skills they need for life.</p>
          <Link className="text-link" to="/about">Learn more about us <span>→</span></Link>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHAT MAKES US DIFFERENT</span>
            <h2>Learning for every possibility</h2>
            <p>A balanced school experience that helps each child thrive.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><span className="feature-icon">📘</span><h3>Strong Academics</h3><p>Clear concepts, creative thinking and a love of lifelong learning.</p></article>
            <article className="feature-card"><span className="feature-icon">🌱</span><h3>Personal Growth</h3><p>Building responsibility, confidence, kindness and good character.</p></article>
            <article className="feature-card"><span className="feature-icon">⚽</span><h3>Beyond Books</h3><p>Sports, arts and activities that help students discover their talents.</p></article>
          </div>
        </div>
      </section>

      <section className="cta container">
        <div><span className="eyebrow light">YOUR CHILD'S JOURNEY STARTS HERE</span><h2>Let's make great things happen.</h2><p>Get in touch with our school team to learn more.</p></div>
        <Link className="btn btn-light" to="/contact">Get in touch <span>→</span></Link>
      </section>
    </>
  );
}

export default Home;
