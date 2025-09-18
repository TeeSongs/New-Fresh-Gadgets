import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';


const Contact = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => setMenuOpen(!menuOpen);

  const sendMessage = async (name, email, message) => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error("Failed to send message");
      toast.success("✅ Your message has been sent successfully!");
    } catch (error) {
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

  // Motion variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <>
      <main className="max-w-lg mx-auto p-6 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-gray-900">
            Contact Us
          </motion.h2>
          <motion.p variants={item} className="text-gray-600">
            We’d love to hear from you! Fill out the form and we’ll respond shortly.
          </motion.p>

          <motion.form
            variants={container}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 text-left"
          >
            <motion.label variants={item}>Name</motion.label>
            <motion.input
              variants={item}
              type="text"
              name="name"
              placeholder="Your name"
              className="p-3 border rounded-lg w-full"
              required
            />

            <motion.label variants={item}>Email</motion.label>
            <motion.input
              variants={item}
              type="email"
              name="email"
              placeholder="you@example.com"
              className="p-3 border rounded-lg w-full"
              required
            />

            <motion.label variants={item}>Message</motion.label>
            <motion.textarea
              variants={item}
              name="message"
              rows="6"
              placeholder="Your message..."
              className="p-3 border rounded-lg w-full"
              required
            />

            <motion.button
              variants={item}
              type="submit"
              className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
            >
              Send Message
            </motion.button>
          </motion.form>
        </motion.div>
      </main>
    </>
  );
};

export default Contact;
