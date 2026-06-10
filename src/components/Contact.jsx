import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', budget: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', project: '', budget: '', message: '' })
  }

  return (
    <section id="contact" style={{ background: 'var(--gradient-dark)' }}>
      <div className="container">
        <AnimatedSection>
          <div className="section-label">Контакты</div>
          <h2 className="section-title">
            Давайте обсудим <span className="gradient-text">ваш проект</span>
          </h2>
          <p className="section-subtitle">
            Расскажите о вашей задаче, и я предложу оптимальное решение
          </p>
        </AnimatedSection>

        <div className="contact__grid">
          <AnimatedSection delay={0.1}>
            <div className="contact__info">
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <p>hello@aidev.pro</p>
                </div>
              </div>
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4>Локация</h4>
                  <p>Удалённо, весь мир</p>
                </div>
              </div>
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <h4>Ответ</h4>
                  <p>В течение 24 часов</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label>Имя</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact__field">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label>Тип проекта</label>
                  <select name="project" value={form.project} onChange={handleChange} required>
                    <option value="">Выберите тип</option>
                    <option>AI / Машинное обучение</option>
                    <option>Веб-разработка</option>
                    <option>Мобильное приложение</option>
                    <option>Backend / API</option>
                    <option>Консалтинг</option>
                    <option>Другое</option>
                  </select>
                </div>
                <div className="contact__field">
                  <label>Бюджет</label>
                  <select name="budget" value={form.budget} onChange={handleChange}>
                    <option value="">Выберите диапазон</option>
                    <option>До $5,000</option>
                    <option>$5,000 — $15,000</option>
                    <option>$15,000 — $50,000</option>
                    <option>От $50,000</option>
                  </select>
                </div>
              </div>
              <div className="contact__field">
                <label>Описание проекта</label>
                <textarea
                  name="message"
                  placeholder="Расскажите о вашем проекте, задачах и ожидаемом результате..."
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary contact__submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Заявка отправлена!
                  </>
                ) : (
                  <>
                    Отправить заявку
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </>
                )}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </div>

      <style>{`
        .contact__grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 60px;
          margin-top: 48px;
          align-items: start;
        }
        .contact__info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .contact__info-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          transition: var(--transition);
        }
        .contact__info-card:hover {
          border-color: var(--color-primary);
        }
        .contact__info-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(37, 99, 235, 0.1);
          border-radius: var(--radius-sm);
          color: var(--color-primary-light);
          flex-shrink: 0;
        }
        .contact__info-card h4 {
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 2px;
        }
        .contact__info-card p {
          font-size: 0.85rem;
          color: var(--color-text-secondary);
        }
        .contact__form {
          padding: 36px;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
        }
        .contact__form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }
        .contact__field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .contact__field label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-text-secondary);
        }
        .contact__field input,
        .contact__field select,
        .contact__field textarea {
          padding: 12px 16px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          color: var(--color-text);
          font-size: 0.95rem;
          transition: var(--transition);
        }
        .contact__field input:focus,
        .contact__field select:focus,
        .contact__field textarea:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .contact__field select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 16px center;
          padding-right: 40px;
        }
        .contact__field textarea {
          resize: vertical;
          min-height: 120px;
        }
        .contact__submit {
          margin-top: 8px;
          width: 100%;
          padding: 16px;
          font-size: 1rem;
        }
        @media (max-width: 768px) {
          .contact__grid {
            grid-template-columns: 1fr;
          }
          .contact__form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
