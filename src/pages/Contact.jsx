import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify'; 
import '../contact.min.css';

const Contact = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const sendMessage = async (name, email, message) => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) throw new Error("Failed to send message");
      toast.success(" Your message has been sent successfully!");
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to send message. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const messageContent = e.target.message.value.trim();

    if (!name || !email || !messageContent) {
      toast.error("⚠️ Please fill in all fields.");
      return;
    }

    await sendMessage(name, email, messageContent);
    e.target.reset();
  };

  return (
    <>
      <header className="navbar">
        <Link to="/" className="logo">FreshTech</Link>
        <button
          id="menuToggle"
          className="menu-toggle"
          onClick={handleToggleMenu}
        >
          &#9776;
        </button>
        <ul id="navLinks" className={`nav-links ${menuOpen ? 'show' : ''}`}>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/cart">Cart (<span id="cartCount">0</span>)</Link></li>
          <li><Link to="/contact" className="active">Contact</Link></li>
        </ul>
      </header>

      <main className="contact-page">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Fill out the form and we’ll respond shortly.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="6" placeholder="Your message..." required></textarea>

          <button type="submit" className="btn">Send Message</button>
        </form>
      </main>

      <footer>
        <p>&copy; 2025 FreshTech. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Contact;
