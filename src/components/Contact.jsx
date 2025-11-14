import { useState } from "react";
import { db } from "../firebase"; // adjust path if needed
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Footer from "./Footer";
import { useToast } from "../context/ToastContext";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
const { showToast } = useToast();


  const [loading, setLoading] = useState(false);

  // Firebase collection reference
  const contactRef = collection(db, "messages");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(contactRef, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        createdAt: serverTimestamp(),
      });

      showToast("Message sent successfully!", "success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error adding message: ", error);
      showToast("Something went wrong. Try again!", "error");
    }

    setLoading(false);
  };

  // Contact details
  const email = "akashakash93161@gmail.com";
  const phone = "9025559372";
  const emailLink = `mailto:${email}`;
  const emailLinkWithSubject = `mailto:${email}?subject=Hello%20there!`;
  const phoneLink = `tel:${phone}`;
  const whatsappLink = `https://wa.me/${phone}?text=Hello%20there!`;
  const githubLink = "https://github.com/Akash25042003";
  const linkedinLink = "https://www.linkedin.com/in/akash1225/";
  const headingStyle = { color: "#ff6f61 !important" };

  return (
    <section
      className="row d-flex flex-row justify-content-center gap-3 py-3 bg-dark"
      id="contact"
    >
      <div className="d-flex justify-content-start ms-5 text-decoration-underline align-items-center fs-1 portfolio_heading fw-bold">
        Contact
      </div>
      <div className="text-center mt-3 fs-2" style={headingStyle}>
          Feel free to contact me
        </div>

      {/* Left Side */}
      <div className="contact col-lg-4 col-md-7 d-flex flex-column justify-content-start align-items-center gap-3 bg-dark mt-5 mb-5">

        <div className="d-flex flex-column justify-content-center gap-3">
          <div>
            <a href={emailLink} className="d-flex align-items-center gap-2 text-decoration-none text-white">
              <i className="fa-solid fa-square-envelope fs-5"></i>
              <div className="fs-4">{email}</div>
            </a>
          </div>
          <div>
            <a href={phoneLink} className="d-flex align-items-center gap-2 text-decoration-none text-white">
              <i className="fa-solid fa-phone contact-phone overflow-hidden"></i>
              <div className="contact-phone fs-4">{phone}</div>
            </a>
          </div>

          <div className="social text-light d-flex flex-row justify-content-start gap-3 fs-4 p-3">
            <div className="contact-social">
              <a href={phoneLink} className="mobile">
                <i className="fa-solid fa-phone"></i>
              </a>
            </div>
            <div className="contact-social">
              <a href={emailLinkWithSubject}>
                <i className="fa-solid fa-square-envelope"></i>
              </a>
            </div>
            <div className="contact-social">
              <a href={githubLink} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-github"></i>
              </a>
            </div>
            <div className="contact-social">
              <a href={linkedinLink} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
            <div className="contact-social">
              <a href={whatsappLink}>
                <i className="fab fa-whatsapp whatsapp-icon"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="col-lg-4 col-md-6 col-sm-6 p-4 flex-column gap-3 justify-content-center align-content-center mt-5 mb-5 custom-form"
      >
        <div className="mt-3 w-100">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-100 p-2 rounded-end border-0 fs-5"
            required
          />
        </div>
        <div className="mt-3 w-100">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email ID"
            className="w-100 p-2 rounded-end border-0 fs-5"
            required
          />
        </div>
        <div className="mt-3 w-100">
          <input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-100 p-2 rounded-end border-0 fs-5"
          />
        </div>
        <div className="mt-3 w-100 text-box">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Text..."
            className="w-100 h-100 p-2 rounded-end border-0 fs-5"
            required
          ></textarea>
        </div>
        <div className="d-flex justify-content-center mb-3 mt-4">
          <button
            type="submit"
            className="btn btn-primary fs-3 text-center submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
      <Footer />
    </section>
  );
};

export default Contact;
