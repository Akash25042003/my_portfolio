import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Footer from "./Footer";
import { useToast } from "../context/ToastContext";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const contactRef = collection(db, "messages");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(contactRef, {
        ...formData,
        createdAt: serverTimestamp(),
      });

      showToast("Message sent successfully!", "success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      showToast("Something went wrong!", "error");
    }

    setLoading(false);
  };

  const email = "akashakash93161@gmail.com";
  const phone = "9025559372";

  return (
    <motion.section
      id="contact"
      className="row d-flex justify-content-center gap-3 py-3 bg-dark"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Heading */}
      <motion.div
        className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold text-light"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Contact
      </motion.div>

      <motion.div
        className="text-center mt-3 fs-2 text-warning"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Feel free to contact me
      </motion.div>

      {/* Left Side */}
      <motion.div
        className="contact col-lg-4 col-md-7 d-flex flex-column align-items-center gap-3 bg-dark mt-5 mb-5 text-light"
        initial={{ x: -60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="d-flex flex-column gap-3 fs-4">
          <a href={`mailto:${email}`} className="text-white text-decoration-none">
            <i className="fa-solid fa-envelope me-2"></i>
            {email}
          </a>

          <a href={`tel:${phone}`} className="text-white text-decoration-none">
            <i className="fa-solid fa-phone me-2"></i>
            {phone}
          </a>

          <div className="d-flex gap-3 fs-3">
              <div className="contact-social mt-3">
              <a href="https://github.com/Akash25042003" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-github"></i>
              </a>
            </div>
            <div className="contact-social mt-3">
              <a href="https://www.linkedin.com/in/akash1225/" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
            <div className="contact-social mt-3">
              <a href={`https://wa.me/${phone}`}>
                <i className="fab fa-whatsapp whatsapp-icon"></i>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="col-lg-4 col-md-6 p-4 mt-5 mb-5 custom-form"
        initial={{ x: 60, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {["name", "email", "phone"].map((field, i) => (
          <motion.input
            key={field}
            type={field === "email" ? "email" : "text"}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            placeholder={field.toUpperCase()}
            className="w-100 p-2 mb-3 fs-5 border-0 rounded"
            required={field !== "phone"}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          />
        ))}

        <motion.textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message"
          className="w-100 p-2 fs-5 border-0 rounded"
          rows="4"
          required
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        />

        <motion.div
          className="d-flex justify-content-center mt-4"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <button
            type="submit"
            className="btn btn-primary fs-4"
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit"}
          </button>
        </motion.div>
      </motion.form>

      <Footer />
    </motion.section>
  );
};

export default Contact;
