import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.27a7 7 0 0 1-12.46 0H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zM9.5 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
      </svg>
    ),
    title: 'AI & Машинное обучение',
    description: 'Разработка нейросетей, моделей машинного обучения, интеграция GPT/Claude, компьютерное зрение, NLP и предиктивная аналитика.',
    tags: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    title: 'Веб-разработка',
    description: 'Создание современных веб-приложений: от лендингов и корпоративных сайтов до сложных SaaS-платформ и панелей управления.',
    tags: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <path d="M12 18h.01"/>
      </svg>
    ),
    title: 'Мобильная разработка',
    description: 'Кроссплатформенные и нативные мобильные приложения для iOS и Android с высокой производительностью.',
    tags: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Backend & API',
    description: 'Проектирование масштабируемых серверных архитектур, REST/GraphQL API, микросервисы и облачная инфраструктура.',
    tags: ['Python', 'Go', 'PostgreSQL', 'Docker'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    title: 'Автоматизация и DevOps',
    description: 'Настройка CI/CD пайплайнов, контейнеризация, облачное развертывание и автоматизация бизнес-процессов.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: 'Консалтинг & Аудит',
    description: 'Аудит существующего кода, оптимизация производительности, код-ревью и техническое консультирование по архитектуре.',
    tags: ['Code Review', 'Performance', 'Security', 'Architecture'],
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <AnimatedSection>
          <div className="section-label">Услуги</div>
          <h2 className="section-title">
            Полный спектр <span className="gradient-text">услуг</span>
          </h2>
          <p className="section-subtitle">
            От идеи до готового продукта — comprehensive разработка решений любой сложности
          </p>
        </AnimatedSection>

        <div className="services__grid">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.1}>
              <motion.div
                className="services__card"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="services__icon">{service.icon}</div>
                <h3 className="services__title">{service.title}</h3>
                <p className="services__description">{service.description}</p>
                <div className="services__tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="services__tag">{tag}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <style>{`
        #services {
          background: var(--gradient-dark);
        }
        .services__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 60px;
        }
        .services__card {
          padding: 36px;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          transition: var(--transition);
          cursor: default;
        }
        .services__card:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-glow);
        }
        .services__icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(37, 99, 235, 0.1);
          border-radius: var(--radius-sm);
          color: var(--color-primary-light);
          margin-bottom: 20px;
        }
        .services__title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .services__description {
          font-size: 0.95rem;
          color: var(--color-text-secondary);
          line-height: 1.7;
          margin-bottom: 20px;
        }
        .services__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .services__tag {
          padding: 4px 12px;
          background: rgba(37, 99, 235, 0.08);
          border: 1px solid rgba(37, 99, 235, 0.15);
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--color-primary-light);
        }
        @media (max-width: 1024px) {
          .services__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .services__grid {
            grid-template-columns: 1fr;
          }
          .services__card {
            padding: 28px;
          }
        }
      `}</style>
    </section>
  )
}
