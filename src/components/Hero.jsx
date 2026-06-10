import { motion } from 'framer-motion'

const stats = [
  { value: '5+', label: 'Лет опыта' },
  { value: '50+', label: 'Проектов' },
  { value: '30+', label: 'Клиентов' },
  { value: '98%', label: 'Довольных клиентов' },
]

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Доступен для новых проектов
          </div>

          <h1 className="hero__title">
            Разрабатываю <span className="gradient-text">AI-решения</span>{' '}
            и программное обеспечение
          </h1>

          <p className="hero__description">
            Профессиональная разработка: от нейросетей и машинного обучения
            до веб-приложений и мобильных решений. Превращаю сложные идеи
            в рабочие продукты.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary btn-lg">
              Начать проект
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#portfolio" className="btn btn-secondary btn-lg">
              Смотреть портфолио
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div className="hero__orb" variants={floatingVariants} animate="animate">
            <div className="hero__orb-inner">
              <svg viewBox="0 0 120 120" className="hero__orb-icon">
                <defs>
                  <linearGradient id="orbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="55" fill="url(#orbGrad)" opacity="0.15" />
                <circle cx="60" cy="60" r="35" fill="url(#orbGrad)" opacity="0.25" />
                <circle cx="60" cy="60" r="18" fill="url(#orbGrad)" opacity="0.5" />
                <text x="60" y="68" textAnchor="middle" fill="white" fontSize="28" fontWeight="700" fontFamily="Inter">AI</text>
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="container hero__stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="hero__stat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
          >
            <span className="hero__stat-value">{stat.value}</span>
            <span className="hero__stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 120px 0 60px;
          position: relative;
          overflow: hidden;
        }
        .hero__bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .hero__grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(37, 99, 235, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .hero__glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }
        .hero__glow--1 {
          width: 600px;
          height: 600px;
          background: rgba(37, 99, 235, 0.12);
          top: -200px;
          right: -100px;
        }
        .hero__glow--2 {
          width: 400px;
          height: 400px;
          background: rgba(6, 182, 212, 0.08);
          bottom: -100px;
          left: -100px;
        }
        .hero__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--color-success);
          margin-bottom: 24px;
        }
        .hero__badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-success);
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        .hero__title {
          font-size: clamp(2.5rem, 5vw, 3.8rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -1px;
        }
        .hero__description {
          font-size: 1.15rem;
          color: var(--color-text-secondary);
          line-height: 1.8;
          margin-bottom: 40px;
          max-width: 520px;
        }
        .hero__actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn-lg {
          padding: 16px 36px;
          font-size: 1.05rem;
        }
        .hero__visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero__orb {
          width: 320px;
          height: 320px;
          position: relative;
        }
        .hero__orb::before {
          content: '';
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: var(--gradient-primary);
          opacity: 0.1;
          filter: blur(30px);
        }
        .hero__orb-inner {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.2);
          background: rgba(37, 99, 235, 0.03);
        }
        .hero__orb-icon {
          width: 200px;
          height: 200px;
        }
        .hero__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          margin-top: 60px;
          padding: 40px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          position: relative;
          z-index: 1;
        }
        .hero__stat {
          text-align: center;
        }
        .hero__stat-value {
          display: block;
          font-size: 2rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }
        .hero__stat-label {
          font-size: 0.85rem;
          color: var(--color-text-secondary);
        }
        @media (max-width: 768px) {
          .hero__content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero__description {
            margin-left: auto;
            margin-right: auto;
          }
          .hero__actions {
            justify-content: center;
          }
          .hero__visual {
            order: -1;
          }
          .hero__orb {
            width: 200px;
            height: 200px;
          }
          .hero__orb-icon {
            width: 120px;
            height: 120px;
          }
          .hero__stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  )
}
