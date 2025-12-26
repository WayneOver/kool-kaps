import fanImg from "../assets/fan.jpg";

export default function Fan() {
  return (
    <section className="feature-page">
      <div className="feature-container">
        <img
          src={fanImg}
          alt="Instant Cooling Fan"
          className="feature-image"
        />

        <div className="feature-text">
          <h1>Instant Cooling Fan</h1>
          <p>
            Kool Kaps features a silent, high-efficiency cooling fan that provides
            immediate airflow to reduce heat and sweat.
          </p>
          <p>
            Designed for long outdoor use, it delivers comfort even in extreme
            summer conditions.
          </p>
        </div>
      </div>
    </section>
  );
}
