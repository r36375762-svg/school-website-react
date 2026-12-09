const stages = [
  { number: "01", title: "Primary School", years: "Classes I – V", text: "Building strong foundations in language, mathematics, science and creative expression." },
  { number: "02", title: "Middle School", years: "Classes VI – VIII", text: "Encouraging independent thinking, collaboration and deeper subject understanding." },
  { number: "03", title: "Secondary School", years: "Classes IX – X", text: "Developing subject confidence, study skills and readiness for future opportunities." }
];
function Academics() {
  return (
    <>
      <section className="page-hero academics-hero"><div className="container"><span className="eyebrow light">LEARN WITH PURPOSE</span><h1>Academics</h1><p>Strong foundations. Curious minds. Confident futures.</p></div></section>
      <section className="section container"><div className="section-heading left"><span className="eyebrow">OUR LEARNING JOURNEY</span><h2>Every stage matters.</h2><p>Our learning programme supports students as their skills, interests and confidence develop.</p></div>
        <div className="stage-grid">{stages.map(stage => <article className="stage-card" key={stage.number}><span className="stage-number">{stage.number}</span><h3>{stage.title}</h3><b>{stage.years}</b><p>{stage.text}</p></article>)}</div>
      </section>
      <section className="soft-section section"><div className="container subject-wrap"><div><span className="eyebrow">A BROAD CURRICULUM</span><h2>Knowledge meets creativity.</h2><p>Students learn through a range of subjects and practical experiences that connect classroom learning with the world around them.</p></div><div className="subject-list"><span>English & Languages</span><span>Mathematics</span><span>Science</span><span>Social Studies</span><span>Computer Education</span><span>Art, Music & Physical Education</span></div></div></section>
    </>
  );
}
export default Academics;
