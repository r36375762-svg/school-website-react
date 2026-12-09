const facilities = [
  ["📚", "Library", "A welcoming space for reading, research and discovering new ideas."],
  ["💻", "Computer Lab", "Technology experiences that build digital confidence and practical skills."],
  ["🔬", "Science Learning", "Hands-on activities that encourage students to observe, question and experiment."],
  ["🏀", "Sports & Play", "Opportunities to stay active, build teamwork and enjoy healthy competition."],
  ["🎨", "Creative Arts", "Space to express ideas through art, music, craft and performance."],
  ["🩺", "Student Well-being", "A caring environment that values safety, health and emotional well-being."]
];
function Facilities() {
  return (
    <>
      <section className="page-hero facilities-hero"><div className="container"><span className="eyebrow light">ROOM TO EXPLORE</span><h1>Our facilities</h1><p>Spaces and experiences that make every school day inspiring.</p></div></section>
      <section className="section container"><div className="section-heading"><span className="eyebrow">MADE FOR LEARNING</span><h2>Everything students need to thrive.</h2><p>We aim to provide a safe, welcoming and stimulating environment for all learners.</p></div>
        <div className="facility-grid">{facilities.map(([icon, title, text]) => <article className="facility-card" key={title}><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="container facility-banner"><img src="/src/assets/sports-day.svg" alt="Students taking part in school sports activities" /><div><span className="eyebrow">LEARNING BEYOND THE CLASSROOM</span><h2>Discover what you love.</h2><p>From team sports to creative projects, students are encouraged to try new things and find their strengths.</p></div></section>
    </>
  );
}
export default Facilities;
