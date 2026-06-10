export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-icon">&lt;/&gt;</span>
              <span>AI<span className="gradient-text">Dev</span></span>
            </a>
            <p className="footer__tagline">
              Профессиональная разработка AI-решений и программного обеспечения
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <h4>Услуги</h4>
              <a href="#services">AI & ML</a>
              <a href="#services">Веб-разработка</a>
              <a href="#services">Мобильные приложения</a>
              <a href="#services">Backend</a>
            </div>
            <div className="footer__col">
              <h4>Навигация</h4>
              <a href="#about">Обо мне</a>
              <a href="#portfolio">Портфолио</a>
              <a href="#process">Процесс</a>
              <a href="#contact">Контакты</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} AIDev. Все права защищены.</p>
        </div>
      </div>

      <style>{`
        .footer {
          padding: 60px 0 30px;
          border-top: 1px solid var(--color-border);
          background: var(--color-bg);
        }
        .footer__inner {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: 60px;
          padding-bottom: 40px;
          border-bottom: 1px solid var(--color-border);
        }
        .footer__logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 1.3rem;
          font-weight: 800;
          margin-bottom: 16px;
        }
        .footer__logo-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--gradient-primary);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 700;
          color: white;
        }
        .footer__tagline {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
          max-width: 300px;
        }
        .footer__links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .footer__col h4 {
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 16px;
          color: var(--color-text);
        }
        .footer__col a {
          display: block;
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          padding: 4px 0;
          transition: var(--transition);
        }
        .footer__col a:hover {
          color: var(--color-primary-light);
        }
        .footer__bottom {
          padding-top: 24px;
          text-align: center;
        }
        .footer__bottom p {
          font-size: 0.8rem;
          color: var(--color-text-secondary);
        }
        @media (max-width: 768px) {
          .footer__inner {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </footer>
  )
}
