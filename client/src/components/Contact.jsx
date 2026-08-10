import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      console.log("API URL:", import.meta.env.VITE_API_URL);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("API response:", data);
      if (response.ok) {
        setStatus(data.message);

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("Unable to send message. Please try again.");
    }
  };

 return (
  <section className="contact" id="contact">
    <div className="contact-container">

      <p className="section-label">
        CONTACT
      </p>

      <h2 className="section-title">
        Let's Work Together
      </h2>

      <div className="contact-content">

        <div className="contact-info">

          <h3>
            Have a project or opportunity?
          </h3>

          <p>
            Feel free to reach out to me. I'm always
            interested in discussing new opportunities,
            projects, and ideas.
          </p>

          <div className="contact-details">

            <p>
              <strong>Email:</strong>
              <br />
              your-email@example.com
            </p>

            <p>
              <strong>GitHub:</strong>
              <br />
              github.com/yourusername
            </p>

            <p>
              <strong>LinkedIn:</strong>
              <br />
              linkedin.com/in/yourusername
            </p>

          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />

          {status && (
            <p className="form-status">
              {status}
            </p>
          )}

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  </section>
);
}

export default Contact;