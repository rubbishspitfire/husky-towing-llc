import "./App.css";
import logo from "./assets/logo.png";
import hero from "./assets/hero.png";

function App() {
  return (
    <div className="site">
      <header className="hero">
        <nav className="nav">
          <div className="brand">
            <img
            src={logo}
            alt="Husky Towing LLC Logo"
            className="site-logo"
          />

            <div>
              <h1>Husky Towing LLC</h1>
              <p>Owner / Operator • Broker Ready</p>
            </div>
          </div>
        </nav>

        <section className="hero-grid">
          <div className="hero-text">
            <span className="badge">Dry Van • Flatbed • Nationwide OTR</span>
            <h2>Carrier Information Brokers Need — Visible Immediately.</h2>
            <p>
              Professional carrier profile with equipment, location, MC/DOT,
              contact info, and insurance limits.
            </p>
          </div>

          <div className="broker-card">
            <h3>Broker Quick Info</h3>
            <p><strong>MC:</strong> 1712007</p>
            <p><strong>DOT:</strong> 4371030</p>
            <p><strong>Equipment:</strong> Dry Van • Flatbed • Reefer</p>
            <p><strong>Phone:</strong> (678) 425-4494</p>
            <p><strong>Email:</strong> pauldocks231@gmail.com</p>
          </div>
        </section>
      </header>

      <main>
  <section className="section">
    <h2>Carrier Packet Available</h2>

    <p className="section-text">
      Broker onboarding documents including COI, W-9,
      operating authority, and carrier information
      are available upon request.
    </p>

    <div className="cta-row">
      <a
        className="primary-btn"
        href="mailto:pauldocks231@gmail.com"
      >
        Request Broker Setup
      </a>
    </div>
  </section>

  <section className="section">
    <h2>Lane Preferences</h2>

    <div className="features">
      <div>
        <h3>Nationwide OTR</h3>
        <p>
          Freight opportunities across the United States.
        </p>
      </div>

      <div>
        <h3>Regional Lanes</h3>
        <p>
          Regional freight opportunities depending on availability.
        </p>
      </div>

      <div>
        <h3>Local Lanes</h3>
        <p>
          Local opportunities available when scheduling allows.
        </p>
      </div>

      <div>
        <h3>Direct Dispatch</h3>
        <p>
          Brokers communicate directly with the owner/operator.
        </p>
      </div>
    </div>
  </section>

  <section className="section dark-section">
  <h2>Compliance & Insurance</h2>

  <div className="features">
    <div>
      <h3>Auto Liability</h3>
      <p>$1,000,000</p>
    </div>

    <div>
      <h3>Cargo Coverage</h3>
      <p>$100,000</p>
    </div>

    <div>
      <h3>Broker Ready</h3>
      <p>COI, W-9 and Authority Available</p>
    </div>

    <div>
      <h3>Direct Dispatch</h3>
      <p>Owner / Operator Communication</p>
    </div>
  </div>
</section>

</main>

<footer className="footer">
  <h3>Husky Towing LLC</h3>

  <p>Owner / Operator • Nationwide OTR • Broker Ready</p>

  <p>(678) 425-4494</p>

  <p>pauldocks231@gmail.com</p>
</footer>

    </div>
  );
}

export default App;