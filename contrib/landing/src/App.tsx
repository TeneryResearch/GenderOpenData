import './App.css'
import cwraLogo from './assets/brands/cwra-white.svg'
import genderOpenDataLogo from './assets/brands/genderopendata-white.svg'
import teneryLogo from './assets/brands/tenery-white.svg'

const mailchimpAction =
  'https://tenery.us10.list-manage.com/subscribe/post?u=67bfc74c6145e4fe6d48a7b62&id=730762447b&f_id=00f4c5e5f0'

function App() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />

      <header className="masthead">
        <img
          className="genderopendata-logo"
          src={genderOpenDataLogo}
          alt="GenderOpenData"
        />
      </header>

      <main className="hero-card">
        <section className="hero-copy">
          <p className="status-chip">Service Update</p>
          <h1>Maintenance in Progress</h1>
          <p className="lede">
            We are upgrading our infrastructure to ensure reliability. While 
            public access is on hold, our datasets remain intact. Please reach out to
            us directly if you need access to specific data or have any questions.
          </p>

          <div className="support-block">
            <p className="support-label">Need data access? Send us an e-mail:</p>
            <p><a
              href="mailto:hello@genderopendata.org"
            >
              hello@genderopendata.org
            </a></p>
          </div>
        </section>

        <aside className="signup-panel">
          <p className="panel-kicker">Stay in the loop</p>
          <h2 style={{marginBottom: '20px'}}>Stay updated on our progress</h2>
          <p className="panel-copy">
            Join the Tenery mailing list for periodic updates on our progress.
          </p>

          <form
            className="subscribe-form"
            action={mailchimpAction}
            method="post"
            target="_blank"
            noValidate
          >
            <label className="field-label" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              className="email-input"
              type="email"
              name="EMAIL"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="newsletter-company">
                Leave this field empty
              </label>
              <input
                id="newsletter-company"
                tabIndex={-1}
                type="text"
                name="b_67bfc74c6145e4fe6d48a7b62_730762447b"
              />
            </div>

            <button className="submit-button" type="submit">
              Subscribe
            </button>
          </form>
        </aside>
      </main>

      <footer className="partner-strip">
        <p className="partner-copy">
          GenderOpenData is a collaboration between <a href="https://cwra.africa/" target="_blank" rel="noreferrer noopener">Centre for Women's Rights Advocacy</a> and <a href="https://tenery.cc/" target="_blank" rel="noreferrer noopener">Tenery Research</a>.
        </p>

        <div className="partner-logos">
          <a href="https://cwra.africa/" target="_blank" rel="noreferrer noopener">
            <img className="partner-logo cwra-logo" src={cwraLogo} alt="CWRA" />
          </a>
          <a href="https://tenery.cc/" target="_blank" rel="noreferrer noopener">
            <img
              className="partner-logo tenery-logo"
              src={teneryLogo}
              alt="Tenery Research"
            />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
