import designImg from "../assets/design.jpg";

export default function Design() {
  return (
    <section className="feature-page">
      <div className="feature-container">
        <img
          src={designImg}
          alt="Personalized Design"
          className="feature-image"
        />

        <div className="feature-text">
          <h1>Personalized Designs</h1>
          <p>
            Make your Kool Kaps truly yours. Customize colors, add your name,
            logos, or unique patterns.
          </p>
          <p>
            Perfect for individuals, teams, events, and brand promotions.
          </p>
        </div>
      </div>
    </section>
  );
}
