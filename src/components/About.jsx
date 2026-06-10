import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const techStack = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Next.js',
  'Node.js', 'PyTorch', 'TensorFlow', 'Docker', 'AWS',
  'PostgreSQL', 'Redis', 'GraphQL', 'Go', 'Rust',
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about__grid">
          <AnimatedSection>
            <div className="about__image-wrapper">
              <div className="about__image">
                <div className="about__image-placeholder">
                  <svg viewBox="0 0 200 200" width="200" height="200">
                    <defs>
                      <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="70" r="35" fill="url(#aboutGrad)" opacity="0.3"/>
                    <path d="M40 170 Q40 120 100 120 Q160 120 160 170" fill="url(#aboutGrad)" opacity="0.2"/>
                    <rect x="30" y="30" width="140" height="140" rx="12" fill="none" stroke="url(#aboutGrad)" strokeWidth="1" opacity="0.3"/>
                  </svg>
                </div>
              </div>
              <div className="about__experience-badge">
                <span className="about__experience-number">5+</span>
                <span className="about__experience-text">лет опыта</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="section-label">Обо мне</div>
            <h2 className="section-title">
              Превращаю идеи в{' '}
              <span className="gradient-text">технологии</span>
            </h2>
            <p className="about__text">
              Full-stack разработчик с фокусом на искусственный интеллект.
              Специализируюсь на создании интеллектуальных систем, которые
              решают реальные бизнес-задачи.
            </p>
            <p className="about__text">
              Работаю с современным стеком технологий и постоянно отслеживаю
              последние достижения в области AI/ML. Каждый проект — это
              возможность создать что-то, что realmente меняет подход к решению задач.
            </p>

            <div className="about__highlights">
              <div className="about__highlight">
                <div className="about__highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span>Индивидуальный подход к каждому проекту</span>
              </div>
              <div className="about__highlight">
                <div className="about__highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span>Прозрачная коммуникация и сроки</span>
              </div>
              <div className="about__highlight">
                <div className="about__highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span>Поддержка после запуска</span>
              </div>
            </div>

            <div className="about__tech">
              <h4 className="about__tech-title">Технологический стек</h4>
              <div className="about__tech-grid">
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="about__tech-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, borderColor: 'var(--color-primary)' }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <style>{`
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: center;
        }
        .about__image-wrapper {
          position: relative;
        }
        .about__image {
          aspect-ratio: 1;
          border-radius: var(--radius);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .about__image-placeholder {
          opacity: 0.8;
        }
        .about__experience-badge {
          position: absolute;
          bottom: -20px;
          right: -20px;
          padding: 20px 28px;
          background: var(--gradient-primary);
          border-radius: var(--radius);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
        }
        .about__experience-number {
          display: block;
          font-size: 2rem;
          font-weight: 800;
          color: white;
          line-height: 1;
        }
        .about__experience-text {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.8);
        }
        .about__text {
          font-size: 1.05rem;
          color: var(--color-text-secondary);
          line-height: 1.8;
          margin-bottom: 16px;
        }
        .about__highlights {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin: 32px 0;
        }
        .about__highlight {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
        }
        .about__highlight-icon {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(16, 185, 129, 0.1);
          border-radius: 50%;
          color: var(--color-success);
          flex-shrink: 0;
        }
        .about__tech-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }
        .about__tech-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .about__tech-item {
          padding: 6px 14px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          transition: var(--transition);
          cursor: default;
        }
        @media (max-width: 768px) {
          .about__grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about__image-wrapper {
            max-width: 300px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  )
}
