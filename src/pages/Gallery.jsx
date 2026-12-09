const photos = [
  ["students-learning.svg", "Learning together", "Classroom"],
  ["school-campus.svg", "Our school campus", "Campus"],
  ["sports-day.svg", "Active school life", "Sports"]
];
function Gallery() {
  return (
    <>
      <section className="page-hero gallery-hero"><div className="container"><span className="eyebrow light">LIFE AT ABC</span><h1>School gallery</h1><p>A glimpse of the learning, friendship and activities that make our school special.</p></div></section>
      <section className="section container"><div className="section-heading left"><span className="eyebrow">MOMENTS THAT MATTER</span><h2>Our school, in pictures.</h2><p>These sample illustrations can be replaced with your school's actual photographs.</p></div>
        <div className="gallery-grid">{photos.map(([file, title, category]) => <figure className="gallery-card" key={file}><img src={`/src/assets/${file}`} alt={title} /><figcaption><span>{category}</span><strong>{title}</strong></figcaption></figure>)}</div>
      </section>
    </>
  );
}
export default Gallery;
