import { Link } from 'react-router-dom'

export default function Features() {
  return (
    <section className="features-page">
      <h2>Features</h2>

      <div className="features">
        <Link to="/solar" className="feature">☀️ Solar Powered</Link>
        <Link to="/fan" className="feature">🌀 Instant Cooling</Link>
        <Link to="/design" className="feature">🎨 Personalized Design</Link>
        <Link to="/eco" className="feature">🌱 Eco Friendly</Link>
      </div>
    </section>
  )
}
