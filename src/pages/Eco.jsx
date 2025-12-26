import ecoImg from "../assets/eco.jpg";

export default function Eco() {
  return (
    <section className="feature-page">
      <div className="feature-container">
        <img
          src={ecoImg}
          alt="Eco Friendly Technology"
          className="feature-image"
        />

        <div className="feature-text">
          <h1>Eco-Friendly Technology</h1>
          <p>
            Kool Kaps runs entirely on renewable solar energy, eliminating the
            need for batteries and reducing electronic waste.
          </p>
          <p>
            A smart step toward sustainability and a cleaner future.
          </p>
        </div>
      </div>
    </section>
  );
}
