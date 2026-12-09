function About() {
  return (
    <>
      <section className="page-hero about-hero"><div className="container"><span className="eyebrow light">GET TO KNOW US</span><h1>About our school</h1><p>A welcoming community where every student is encouraged to learn and grow.</p></div></section>
      <section className="section container split-section">
        <div><span className="eyebrow">OUR STORY</span><h2>Growing together since day one.</h2><p>Sawan Sr. Sec. School is built on the belief that every child has the ability to do wonderful things. We provide a supportive environment where students can explore their interests, learn from challenges and celebrate progress.</p><p>Our school brings together committed teachers, curious learners and supportive families to create a community focused on achievement and well-being.</p></div>
        <img className="rounded-image" src="/src/assets/school-campus.svg" alt="Illustration of the school campus" />
      </section>
      <section className="soft-section section"><div className="container values-grid">
        <article><span className="eyebrow">OUR VISION</span><h2>A brighter future for all.</h2><p>To nurture confident, thoughtful and capable learners who contribute positively to society.</p></article>
        <article><span className="eyebrow">OUR MISSION</span><h2>Make learning meaningful.</h2><p>To deliver quality education through caring relationships, engaging teaching and opportunities for every student.</p></article>
        <article><span className="eyebrow">OUR VALUES</span><h2>Character matters.</h2><p>Respect, honesty, curiosity, responsibility and teamwork guide everything we do.</p></article>
      </div></section>
    </>
  );
}
export default About;
