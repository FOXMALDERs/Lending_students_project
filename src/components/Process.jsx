import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const steps = [
  {
    number: '01',
    title: 'Анализ',
    description: 'Изучаю задачу, цели и требования. Определяю оптимальный стек и архитектуру решения.',
  },
  {
    number: '02',
    title: 'Проектирование',
    description: 'Создаю детальный план, прототипы и архитектурные схемы. Согласовываю milestones.',
  },
  {
    number: '03',
    title: 'Разработка',
    description: 'Итеративная разработка с регулярными демо. Прозрачный процесс, доступ к репозиторию.',
  },
  {
    number: '04',
    title: 'Тестирование',
    description: 'Комплексное тестирование: unit, интеграционное, нагрузочное. Гарантия качества.',
  },
  {
    number: '05',
    title: 'Запуск',
    description: 'Деплой, мониторинг, оптимизация. Обучение команды и передача документации.',
  },
]

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <AnimatedSection>
          <div className="section-label">Процесс</div>
          <h2 className="section-title">
            Как я <span className="gradient-text">работаю</span>
          </h2>
          <p className="section-subtitle">
            Проверенный процесс, который гарантирует результат в срок и в бюджет
          </p>
        </AnimatedSection>

        <div className="process__timeline">
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.15}>
              <div className="process__step">
                <div className="process__step-number">{step.number}</div>
                <div className="process__step-content">
                  <h3 className="process__step-title">{step.title}</h3>
                  <p className="process__step-desc">{step.description}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="process__step-line">
                    <motion.div
                      className="process__step-line-fill"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.15 + 0.3 }}
                      viewport={{ once: true }}
                    />
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <style>{`
        .process__timeline {
          margin-top: 60px;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }
        .process__step {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 24px;
          position: relative;
          padding-bottom: 48px;
        }
        .process__step:last-child {
          padding-bottom: 0;
        }
        .process__step-number {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gradient-primary);
          border-radius: 50%;
          font-size: 1.1rem;
          font-weight: 800;
          color: white;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
          box-shadow: 0 0 0 8px rgba(37, 99, 235, 0.1);
        }
        .process__step-content {
          padding-top: 12px;
        }
        .process__step-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .process__step-desc {
          font-size: 0.95rem;
          color: var(--color-text-secondary);
          line-height: 1.7;
        }
        .process__step-line {
          position: absolute;
          left: 40px;
          top: 68px;
          bottom: 0;
          width: 2px;
          background: var(--color-border);
          z-index: 1;
          overflow: hidden;
        }
        .process__step-line-fill {
          width: 100%;
          height: 100%;
          background: var(--gradient-primary);
          transform-origin: top;
        }
        @media (max-width: 640px) {
          .process__step {
            grid-template-columns: 50px 1fr;
            gap: 16px;
          }
          .process__step-number {
            width: 46px;
            height: 46px;
            font-size: 0.9rem;
          }
          .process__step-line {
            left: 23px;
          }
        }
      `}</style>
    </section>
  )
}
