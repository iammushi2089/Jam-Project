import heroImg from "../images/24.webp";

function About() {
  return (
    <main>

      {/* ABOUT INTRO GLASS CARD */}
      <section className="content">
        <div className="container00">
          <div className="glass-card">
            <h1>About Our Store</h1>

            <p>
              Shoe Haven is more than a store — it’s a home for every step you take.
              We believe shoes are not just fashion, they are comfort, confidence,
              and part of your everyday story.
            </p>

            <p>
              From school days to city nights, we’ve got a pair made for you.
            </p>
          </div>
        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="highlights2">
        <div className="container">
          <h1>Why Choose us</h1>

          <ul>
            <li>100% authentic and quality footwear</li>
            <li>Affordable prices for students</li>
            <li>Fast and safe delivery</li>
            <li>Variety of sizes and styles</li>
            <li>Easy return and exchange policy</li>
          </ul>

        </div>
      </section>


      {/* PASSION SECTION */}
      <section className="content">
        <div className="container">

          <h1>Our Passion for Footwear</h1>

          <p style={{color: "white"}}>
            At Shoe Haven, our passion goes beyond selling shoes. We are committed to helping people find footwear that 
            matches their lifestyle, personality, and daily needs. Each pair we offer is carefully selected with comfort, 
            durability, and style in mind.

            We understand that the right shoes can boost confidence and support you throughout long days, busy schedules, and important
            moments. That’s why we focus on quality materials, thoughtful designs, and reliable performance in every product we provide.

            Shoe Haven continues to grow with our customers, always aiming to deliver footwear that feels good, looks great, and supports every step of your journey.
          </p>

        </div>
      </section>


      {/* HERO IMAGE */}
      <div className="hero-image1">
        <img src={heroImg} alt="img" />
      </div>


      {/* QUOTE */}
      <section className="quote-section">
        <div className="container2">
          <blockquote>
            Every step tells a story — choose shoes that walk with your dreams.
          </blockquote>
        </div>
      </section>


    </main>
  );
}

export default About;