import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const categories = ['Все', 'AI/ML', 'Веб', 'Мобильные', 'Backend']

const projects = [
  {
    title: 'AI-ассистент для бизнеса',
    description: 'Чат-бот на базе GPT с интеграцией CRM, автоматизация обработки заявок и персонализированные рекомендации.',
    category: 'AI/ML',
    tags: ['Python', 'OpenAI', 'FastAPI', 'React'],
    color: '#2563eb',
  },
  {
    title: 'Платформа предиктивной аналитики',
    description: 'Система прогнозирования оттока клиентов с точностью 94%. Машинное обучение на исторических данных.',
    category: 'AI/ML',
    tags: ['PyTorch', 'Pandas', 'Scikit-learn', 'PostgreSQL'],
    color: '#7c3aed',
  },
  {
    title: 'SaaS-панель управления',
    description: 'Полнофункциональная панель управления с дашбордами, аналитикой и управлением пользователями.',
    category: 'Веб',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Prisma'],
    color: '#06b6d4',
  },
  {
    title: 'Мобильное приложение фитнеса',
    description: 'Кроссплатформенное приложение с AI-тренером, трекером упражнений и персональными планами питания.',
    category: 'Мобильные',
    tags: ['React Native', 'TensorFlow Lite', 'Firebase'],
    color: '#10b981',
  },
  {
    title: 'Микросервисная платформа',
    description: 'Высоконагруженная backend-архитектура для обработки 10K+ запросов в секунду.',
    category: 'Backend',
    tags: ['Go', 'gRPC', 'Kubernetes', 'Redis'],
    color: '#f59e0b',
  },
  {
    title: 'Система компьютерного зрения',
    description: 'Детекция и распознавание объектов на видео в реальном времени для промышленного контроля качества.',
    category: 'AI/ML',
    tags: ['PyTorch', 'OpenCV', 'ONNX', 'Docker'],
    color: '#ef4444',
  },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Все')

  const filtered = activeFilter === 'Все'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="portfolio" style={{ background: 'var(--gradient-dark)' }}>
      <div className="container">
        <AnimatedSection>
          <div className="section-label">Портфолио</div>
          <h2 className="section-title">
            Избранные <span className="gradient-text">проекты</span>
          </h2>
          <p className="section-subtitle">
            Каждый проект — это уникальная задача и индивидуальное решение
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="portfolio__filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`portfolio__filter ${activeFilter === cat ? 'portfolio__filter--active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <motion.div className="portfolio__grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                className="portfolio__card"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
              >
                <div
                  className="portfolio__card-accent"
                  style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}88)` }}
                />
                <div className="portfolio__card-content">
                  <span className="portfolio__card-category">{project.category}</span>
                  <h3 className="portfolio__card-title">{project.title}</h3>
                  <p className="portfolio__card-desc">{project.description}</p>
                  <div className="portfolio__card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="portfolio__card-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        .portfolio__filters {
          display: flex;
          gap: 8px;
          margin: 40px 0;
          flex-wrap: wrap;
        }
        .portfolio__filter {
          padding: 8px 20px;
          background: transparent;
          border: 1px solid var(--color-border);
          border-radius: 100px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          transition: var(--transition);
        }
        .portfolio__filter:hover {
          border-color: var(--color-primary);
          color: var(--color-text);
        }
        .portfolio__filter--active {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: white;
        }
        .portfolio__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .portfolio__card {
          position: relative;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          overflow: hidden;
          cursor: default;
        }
        .portfolio__card:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-glow);
        }
        .portfolio__card-accent {
          height: 4px;
          width: 100%;
        }
        .portfolio__card-content {
          padding: 28px;
        }
        .portfolio__card-category {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(37, 99, 235, 0.1);
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-primary-light);
          margin-bottom: 12px;
        }
        .portfolio__card-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .portfolio__card-desc {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
          margin-bottom: 16px;
        }
        .portfolio__card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .portfolio__card-tag {
          padding: 3px 10px;
          background: rgba(255,255,255,0.05);
          border-radius: 100px;
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        @media (max-width: 1024px) {
          .portfolio__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .portfolio__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
