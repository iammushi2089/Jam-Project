import map1 from "../images/map1.png";
import map2 from "../images/map2.jpg";
import map3 from "../images/map3.jpg";
import { useState } from "react";

function Contact() {

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      e.target.reset();
    }, 3000);
  };

  return (
    <main>

      <section className="content">
        <div className="container">

          <h1>Contact Us</h1>

          {/* CONTACT FORM */}
          <form className="form" id="contactForm" onSubmit={handleSubmit}>

            <label>Name</label>
            <input type="text" placeholder="Enter your full name" required />

            <label>Email</label>
            <input type="email" placeholder="Enter your email address" required />

            <label>Message</label>
            <textarea placeholder="Ask about sizes, availability, or orders"></textarea>

            <button type="submit">
              {loading ? "Processing..." : "Send Message"}
            </button>

          </form>


          {/* Loading Spinner */}
          {loading && (
            <div className="form-loader" id="formLoader"></div>
          )}

          {/* Processing Text */}
          {loading && (
            <div className="form-processing-text" id="formProcessingText">
              Submitting your message, please wait...
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="form-status" id="formStatus">
              Message sent successfully!
            </div>
          )}


          <h1>Location</h1>

          {/* MAP IMAGES */}
          <section className="highlights">
            <div className="container0">
              <img src={map2} alt="img" />
              <img src={map1} alt="img" />
              <img src={map3} alt="img" />
            </div>
          </section>


          <h1>Helpful Resources</h1>

          {/* TABLE */}
          <table border="1" width="100%" cellPadding="10">

            <thead>
              <tr>
                <th>Guide</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Shoe Size Guide</td>
                <td>Learn how to measure your feet and choose the correct size</td>
              </tr>

              <tr>
                <td>Care Tips</td>
                <td>How to clean and maintain sneakers and leather shoes</td>
              </tr>

              <tr>
                <td>Delivery Info</td>
                <td>Shipping time, payment methods, and return policy</td>
              </tr>
            </tbody>

          </table>


          {/* EXTERNAL LINKS */}
          <ul className="highlights2">

            <h1>External Links</h1>

            <li>
              <a href="https://www.nike.com/size-fit" target="_blank" rel="noreferrer">
                Shoe Size Guide – How to find your perfect fit
              </a>
            </li>

            <li>
              <a href="https://www.wikihow.com/Clean-Shoes" target="_blank" rel="noreferrer">
                Shoe Care Tips – Keep your shoes fresh and clean
              </a>
            </li>

            <li>
              <a href="https://www.lazada.com.ph" target="_blank" rel="noreferrer">
                Online Shopping Reference – Secure buying guide
              </a>
            </li>

          </ul>

        </div>
      </section>

    </main>
  );
}

export default Contact;