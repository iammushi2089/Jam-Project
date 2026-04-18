import { Link } from "react-router-dom";

function PreviewCards() {

  return (
    <section className="preview-section">

      <div className="preview-container">

        <div className="preview-box">

          <h2>About Us</h2>

          <p>
            Learn more about ShoeHaven, our mission,
            and our commitment to quality footwear.
          </p>

          <Link to="/about">Learn More</Link>

        </div>


        <div className="preview-box">

          <h2>Register</h2>

          <p>
            Create an account to track orders,
            save favorites, and enjoy exclusive deals.
          </p>

          <Link to="/register">Sign Up</Link>

        </div>


        <div className="preview-box">

          <h2>Contact</h2>

          <p>
            Need help with sizes or availability?
            Message us and we'll assist you.
          </p>

          <Link to="/contact">Contact Us</Link>

        </div>

      </div>

    </section>
  );
}

export default PreviewCards;