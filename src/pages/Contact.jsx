import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="page-hero contact-hero"><div className="container"><span className="eyebrow light">WE WOULD LOVE TO HEAR FROM YOU</span><h1>Contact us</h1><p>Questions about our school? Send us a message.</p></div></section>
      <section className="section container contact-layout">
        <div className="contact-info"><span className="eyebrow">GET IN TOUCH</span><h2>Let's start a conversation.</h2><p>Our team will be happy to help with general enquiries and information about the school.</p>
          <div className="contact-detail"><span>📍</span><div><strong>Address</strong><p>Model Town, Your City, Punjab, India</p></div></div>
          <div className="contact-detail"><span>☎</span><div><strong>Phone</strong><p>+91 98765 43210</p></div></div>
          <div className="contact-detail"><span>✉</span><div><strong>Email</strong><p>info@abcschool.edu.in</p></div></div>
          <div className="contact-detail"><span>◷</span><div><strong>Office hours</strong><p>Monday – Saturday, 9:00 AM – 3:00 PM</p></div></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send an enquiry</h3>
          <label>Your name<input name="name" value={form.name} onChange={handleChange} required placeholder="Enter your name" /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" /></label>
          <label>Subject<input name="subject" value={form.subject} onChange={handleChange} required placeholder="How can we help?" /></label>
          <label>Message<textarea name="message" value={form.message} onChange={handleChange} required rows="5" placeholder="Write your message..." /></label>
          <button className="btn btn-primary" type="submit">Send message</button>
          {submitted && <p className="form-success">Thank you, {form.name}! This demo form is working locally. Connect an email service or backend to receive messages.</p>}
        </form>
      </section>
    </>
  );
}
export default Contact;
