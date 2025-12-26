import { Link } from "react-router-dom";

import solarImg from "../assets/solar.jpg";
import fanImg from "../assets/fan.jpg";
import designImg from "../assets/design.jpg";
import ecoImg from "../assets/eco.jpg";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <header className="hero">
        <div className="hero-content">
          <h1>Kool Kaps</h1>
          <p className="tagline">Your Comfort! Our Promise!</p>

          <div className="hero-buttons">
            <button
              className="cta"
              onClick={() =>
                document.getElementById("features").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Features
            </button>

            <Link to="/order" className="cta buy">
              Buy / Order
            </Link>
          </div>
        </div>
      </header>

      {/* FEATURES SECTION */}
      <section className="features" id="features">
        <Link to="/solar" className="feature-card">
          <img src={solarImg} alt="Solar Powered Cap" />
          <h3>Solar Powered</h3>
          <p>No battery. Pure sunlight energy.</p>
        </Link>

        <Link to="/fan" className="feature-card">
          <img src={fanImg} alt="Cooling Fan Cap" />
          <h3>Instant Cooling</h3>
          <p>Built-in fan for summer comfort.</p>
        </Link>

        <Link to="/design" className="feature-card">
          <img src={designImg} alt="Personalized Cap" />
          <h3>Personalized Design</h3>
          <p>Your style. Your identity.</p>
        </Link>

        <Link to="/eco" className="feature-card">
          <img src={ecoImg} alt="Eco Friendly Cap" />
          <h3>Eco-Friendly</h3>
          <p>Clean energy. Green future.</p>
        </Link>
      </section>
    </>
  );
}
