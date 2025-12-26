import solarImg from "../assets/solar.jpg";

export default function Solar() {
  return (
    <section className="feature-page">
      <div className="feature-container">
        <img
          src={solarImg}
          alt="Solar Powered Kool Kaps"
          className="feature-image"
        />

        <div className="feature-text">
          <h1>Solar Powered – No Battery Needed</h1>
          <p>
            Kool Kaps uses advanced solar panels integrated directly into the
            cap. It works instantly under sunlight with no batteries, no
            charging, and zero maintenance.
          </p>

          <p>
            This makes Kool Kaps lightweight, eco-friendly, and perfect for
            extreme summer conditions.
          </p>
        </div>
      </div>
    </section>
  );
}
