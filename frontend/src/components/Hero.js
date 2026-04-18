import heroLogo from "../images/jj.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        <div className="hero-image">
          <img src={heroLogo} alt="ShoeHaven Logo"/>
        </div>

        <div className="hero-text">
          <h2>Welcome to</h2>
          <h1>ShoeHaven</h1>

          <p>
            your go-to place for comfortable, stylish, and affordable footwear.
            We believe that the right pair of shoes can boost confidence,
            support your daily activities, and express your personality.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Hero;