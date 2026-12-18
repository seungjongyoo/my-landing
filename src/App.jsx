import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand}>
            <span className="brand-mark" aria-hidden="true">
              {content.brandMark}
            </span>
            <span>{content.brand}</span>
          </a>
          <nav className="main-nav" aria-label={content.navigationLabel}>
            {content.navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#waitlist">
            {content.hero.action}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {content.hero.eyebrow}
              </p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href="#waitlist">
                {content.hero.action}
                <span className="button-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <p className="hero-footnote">{content.hero.reviewLabel}</p>
            </div>

            <div className="hero-art" aria-label={content.hero.visualLabel}>
              <div className="art-spark art-spark-one" aria-hidden="true">
                ✦
              </div>
              <div className="art-spark art-spark-two" aria-hidden="true">
                ✳
              </div>
              <div className="review-card">
                <div className="review-card-top">
                  <span className="review-avatar" aria-hidden="true">
                    {content.brandMark}
                  </span>
                  <span className="review-card-label">{content.hero.visualLabel}</span>
                  <span className="review-dots" aria-hidden="true">
                    •••
                  </span>
                </div>
                <div className="food-illustration" aria-hidden="true">
                  <span className="food-steam food-steam-one" />
                  <span className="food-steam food-steam-two" />
                  <span className="food-bowl">
                    <span className="food-broth" />
                    <span className="food-noodle food-noodle-one" />
                    <span className="food-noodle food-noodle-two" />
                    <span className="food-topping food-topping-one" />
                    <span className="food-topping food-topping-two" />
                  </span>
                  <span className="food-chopstick chopstick-one" />
                  <span className="food-chopstick chopstick-two" />
                </div>
                <div className="review-card-bottom">
                  <div>
                    <p className="restaurant-name">{content.hero.visualRestaurant}</p>
                    <p className="restaurant-caption">{content.hero.visualDescription}</p>
                  </div>
                  <span className="review-check" aria-hidden="true">
                    ✓
                  </span>
                </div>
              </div>
              <div className="floating-note">
                <span className="note-check" aria-hidden="true">
                  ✓
                </span>
                <span>{content.hero.reviewCount}</span>
              </div>
              <span className="art-orbit art-orbit-one" aria-hidden="true" />
              <span className="art-orbit art-orbit-two" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-bottom page-width" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="section problem-section" id="problem">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.problem.eyebrow}
              title={content.problem.title}
              centered
            />
            <div className="problem-grid">
              {content.problem.cards.map((card, index) => (
                <article className="problem-card" key={card.title}>
                  <span className={`problem-icon problem-icon-${index + 1}`} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-decoration" aria-hidden="true">
                    {index === 0 ? '？' : index === 1 ? '…' : '↗'}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="how-it-works">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.process.eyebrow}
              title={content.process.title}
              centered
            />
            <div className="process-grid">
              {content.process.steps.map((step, index) => (
                <article className="process-step" key={step.title}>
                  <div className="step-number">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {index < content.process.steps.length - 1 && (
                      <span className="step-connector" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              centered
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section standards-section" id="standards">
          <div className="page-width standards-layout">
            <SectionHeading
              eyebrow={content.standards.eyebrow}
              title={content.standards.title}
            />
            <div className="standards-grid">
              {content.standards.cards.map((card) => (
                <article className={`standard-card standard-card-${card.kind}`} key={card.label}>
                  <span className="standard-symbol" aria-hidden="true">
                    {card.kind === 'excluded' ? '×' : '✓'}
                  </span>
                  <h3>{card.label}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="updates-section" id="updates">
          <div className="updates-inner page-width">
            <div className="updates-copy">
              <p className="eyebrow">{content.updates.eyebrow}</p>
              <h2>{content.updates.title}</h2>
              <p>{content.updates.description}</p>
            </div>
            <div className="updates-status">
              <span className="status-icon" aria-hidden="true">
                ✦
              </span>
              <p>{content.updates.status}</p>
            </div>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              {content.brandMark}
            </span>
            <span>{content.brand}</span>
          </a>
          <p>{content.footer.note}</p>
          <a
            className="back-to-top"
            href="#top"
            aria-label={content.backToTopLabel}
          >
            ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
