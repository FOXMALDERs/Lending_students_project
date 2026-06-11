/*
==========================================
  REACT-КОМПОНЕНТЫ ДЛЯ ЛЕНДИНГА
  Запускаются прямо в браузере через Babel
==========================================
*/

// Достаём нужные инструменты из React
const { useState, useEffect, useRef } = React;


/* =============================================
   КОМПОНЕНТ: ШАПКА САЙТА (HEADER)
   ============================================= */
function Header() {
    // Состояние: прокрутили ли страницу вниз
    const [scrolled, setScrolled] = useState(false);
    // Состояние: открыто ли мобильное меню
    const [menuOpen, setMenuOpen] = useState(false);

    // При прокрутке — добавляем тень шапке
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Ссылки навигации
    const links = [
        { label: "Услуги", href: "#services" },
        { label: "Обо мне", href: "#about" },
        { label: "Проекты", href: "#portfolio" },
        { label: "Процесс", href: "#process" },
        { label: "Контакты", href: "#contact" },
    ];

    return (
        <header className={`header ${scrolled ? "scrolled" : ""}`}>
            <div className="container header-inner">

                {/* Логотип */}
                <a href="#" className="logo">
                    <span className="logo-icon">&lt;/&gt;</span>
                    <span>AI<span className="gradient-text">Dev</span></span>
                </a>

                {/* Навигация (скрыта на телефоне) */}
                <nav className="nav">
                    {links.map((link) => (
                        <a key={link.href} href={link.href}>{link.label}</a>
                    ))}
                </nav>

                {/* Кнопка (скрыта на телефоне) */}
                <a href="#contact" className="btn btn-primary header-btn">
                    Обсудить проект
                </a>

                {/* Бургер (виден только на телефоне) */}
                <button
                    className={`burger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span /><span /><span />
                </button>
            </div>

            {/* Мобильное меню */}
            <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
                <a
                    href="#contact"
                    className="btn btn-primary"
                    onClick={() => setMenuOpen(false)}
                >
                    Обсудить проект
                </a>
            </div>
        </header>
    );
}


/* =============================================
   КОМПОНЕНТ: ГЛАВНЫЙ ЭКРАН (HERO)
   ============================================= */
function Hero() {
    // Данные статистики
    const stats = [
        { value: "5+", label: "Лет опыта" },
        { value: "50+", label: "Проектов" },
        { value: "30+", label: "Клиентов" },
        { value: "98%", label: "Довольных" },
    ];

    return (
        <section className="hero">
            {/* Декоративный фон */}
            <div className="hero-bg" />
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />

            <div className="container hero-content">
                {/* Левая часть — текст */}
                <div>
                    {/* Метка «Доступен» */}
                    <div className="hero-badge">
                        <span className="hero-badge-dot" />
                        Доступен для новых проектов
                    </div>

                    <h1 className="hero-title">
                        Разрабатываю <span className="gradient-text">AI-решения</span>{" "}
                        и программное обеспечение
                    </h1>

                    <p className="hero-desc">
                        Профессиональная разработка: от нейросетей и машинного обучения
                        до веб-приложений и мобильных решений. Превращаю сложные идеи
                        в рабочие продукты.
                    </p>

                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">
                            Начать проект →
                        </a>
                        <a href="#portfolio" className="btn btn-outline">
                            Смотреть портфолио
                        </a>
                    </div>
                </div>

                {/* Правая часть — анимированный орб */}
                <div className="hero-visual">
                    <div className="orb">
                        <span className="orb-text">AI</span>
                    </div>
                </div>
            </div>

            {/* Статистика внизу */}
            <div className="container">
                <div className="hero-stats">
                    {stats.map((s, i) => (
                        <div key={i} style={{ textAlign: "center" }}>
                            <span className="stat-value">{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: УСЛУГИ (SERVICES)
   ============================================= */
function Services() {
    // Список услуг
    const items = [
        {
            icon: "🤖",
            title: "AI & Машинное обучение",
            desc: "Разработка нейросетей, интеграция GPT/Claude, компьютерное зрение, NLP и предиктивная аналитика.",
            tags: ["Python", "TensorFlow", "PyTorch", "OpenAI"],
        },
        {
            icon: "🌐",
            title: "Веб-разработка",
            desc: "Современные веб-приложения: от лендингов до сложных SaaS-платформ и панелей управления.",
            tags: ["React", "Next.js", "TypeScript", "Node.js"],
        },
        {
            icon: "📱",
            title: "Мобильная разработка",
            desc: "Кроссплатформенные и нативные мобильные приложения для iOS и Android.",
            tags: ["React Native", "Flutter", "Swift", "Kotlin"],
        },
        {
            icon: "⚙️",
            title: "Backend & API",
            desc: "Масштабируемые серверные архитектуры, REST/GraphQL API, микросервисы.",
            tags: ["Python", "Go", "PostgreSQL", "Docker"],
        },
        {
            icon: "☁️",
            title: "DevOps & Облако",
            desc: "CI/CD пайплайны, контейнеризация, облачное развертывание и автоматизация.",
            tags: ["AWS", "Docker", "Kubernetes", "Terraform"],
        },
        {
            icon: "🔍",
            title: "Консалтинг & Аудит",
            desc: "Аудит кода, оптимизация производительности, код-ревью и техническое консультирование.",
            tags: ["Code Review", "Performance", "Security"],
        },
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-label">Услуги</div>
                <h2 className="section-title">
                    Полный спектр <span className="gradient-text">услуг</span>
                </h2>
                <p className="section-subtitle">
                    От идеи до готового продукта — разработка решений любой сложности
                </p>

                <div className="services-grid">
                    {items.map((item, i) => (
                        <div key={i} className="service-card">
                            <div className="service-icon">{item.icon}</div>
                            <h3 className="service-title">{item.title}</h3>
                            <p className="service-desc">{item.desc}</p>
                            <div className="service-tags">
                                {item.tags.map((tag) => (
                                    <span key={tag} className="service-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: ОБО МНЕ (ABOUT)
   ============================================= */
function About() {
    // Технологии
    const techs = [
        "Python", "JavaScript", "TypeScript", "React", "Next.js",
        "Node.js", "PyTorch", "TensorFlow", "Docker", "AWS",
        "PostgreSQL", "Redis", "GraphQL", "Go", "Rust",
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-grid">

                    {/* Левая часть — картинка */}
                    <div className="about-image-box">
                        <div className="about-image">
                            <svg viewBox="0 0 200 200" width="160" height="160">
                                <defs>
                                    <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#2563eb" />
                                        <stop offset="100%" stopColor="#06b6d4" />
                                    </linearGradient>
                                </defs>
                                <circle cx="100" cy="65" r="32" fill="url(#g1)" opacity="0.3" />
                                <path d="M45 165 Q45 115 100 115 Q155 115 155 165" fill="url(#g1)" opacity="0.2" />
                                <rect x="30" y="25" width="140" height="150" rx="12"
                                      fill="none" stroke="url(#g1)" strokeWidth="1" opacity="0.3" />
                            </svg>
                        </div>
                        <div className="about-badge">
                            <span className="about-badge-number">5+</span>
                            <span className="about-badge-text">лет опыта</span>
                        </div>
                    </div>

                    {/* Правая часть — текст */}
                    <div>
                        <div className="section-label">Обо мне</div>
                        <h2 className="section-title">
                            Превращаю идеи в <span className="gradient-text">технологии</span>
                        </h2>

                        <p className="about-text">
                            Full-stack разработчик с фокусом на искусственный интеллект.
                            Специализируюсь на создании интеллектуальных систем, которые
                            решают реальные бизнес-задачи.
                        </p>
                        <p className="about-text">
                            Работаю с современным стеком технологий и постоянно отслеживаю
                            последние достижения в области AI/ML.
                        </p>

                        {/* Галочки */}
                        <div className="about-checks">
                            <div className="about-check">
                                <span className="about-check-icon">✓</span>
                                <span>Индивидуальный подход к каждому проекту</span>
                            </div>
                            <div className="about-check">
                                <span className="about-check-icon">✓</span>
                                <span>Прозрачная коммуникация и соблюдение сроков</span>
                            </div>
                            <div className="about-check">
                                <span className="about-check-icon">✓</span>
                                <span>Поддержка и сопровождение после запуска</span>
                            </div>
                        </div>

                        {/* Технологии */}
                        <div className="tech-label">Технологический стек</div>
                        <div className="tech-list">
                            {techs.map((t) => (
                                <span key={t} className="tech-item">{t}</span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: ПОРТФОЛИО (PORTFOLIO)
   ============================================= */
function Portfolio() {
    // Фильтры
    const filters = ["Все", "AI/ML", "Веб", "Мобильные", "Backend"];
    // Текущий активный фильтр
    const [active, setActive] = useState("Все");

    // Все проекты
    const projects = [
        {
            title: "AI-ассистент для бизнеса",
            desc: "Чат-бот на базе GPT с интеграцией CRM, автоматизация обработки заявок.",
            cat: "AI/ML",
            tags: ["Python", "OpenAI", "FastAPI", "React"],
            color: "#2563eb",
        },
        {
            title: "Платформа предиктивной аналитики",
            desc: "Прогнозирование оттока клиентов с точностью 94%.",
            cat: "AI/ML",
            tags: ["PyTorch", "Pandas", "Scikit-learn"],
            color: "#7c3aed",
        },
        {
            title: "SaaS-панель управления",
            desc: "Полнофункциональная панель с дашбордами и аналитикой.",
            cat: "Веб",
            tags: ["Next.js", "TypeScript", "Tailwind"],
            color: "#06b6d4",
        },
        {
            title: "Мобильное приложение фитнеса",
            desc: "Кроссплатформенное приложение с AI-тренером и трекером.",
            cat: "Мобильные",
            tags: ["React Native", "TensorFlow Lite", "Firebase"],
            color: "#10b981",
        },
        {
            title: "Микросервисная платформа",
            desc: "Высоконагруженная архитектура для 10K+ запросов/сек.",
            cat: "Backend",
            tags: ["Go", "gRPC", "Kubernetes", "Redis"],
            color: "#f59e0b",
        },
        {
            title: "Система компьютерного зрения",
            desc: "Детекция объектов на видео в реальном времени.",
            cat: "AI/ML",
            tags: ["PyTorch", "OpenCV", "ONNX", "Docker"],
            color: "#ef4444",
        },
    ];

    // Фильтрация проектов
    const filtered = active === "Все"
        ? projects
        : projects.filter((p) => p.cat === active);

    return (
        <section id="portfolio" className="portfolio">
            <div className="container">
                <div className="section-label">Портфолио</div>
                <h2 className="section-title">
                    Избранные <span className="gradient-text">проекты</span>
                </h2>
                <p className="section-subtitle">
                    Каждый проект — это уникальная задача и индивидуальное решение
                </p>

                {/* Кнопки фильтров */}
                <div className="filters">
                    {filters.map((f) => (
                        <button
                            key={f}
                            className={`filter-btn ${active === f ? "active" : ""}`}
                            onClick={() => setActive(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Сетка проектов */}
                <div className="projects-grid">
                    {filtered.map((p, i) => (
                        <div key={i} className="project-card">
                            <div className="project-accent" style={{ background: p.color }} />
                            <div className="project-body">
                                <span className="project-cat">{p.cat}</span>
                                <h3 className="project-title">{p.title}</h3>
                                <p className="project-desc">{p.desc}</p>
                                <div className="project-tags">
                                    {p.tags.map((t) => (
                                        <span key={t} className="project-tag">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: ПРОЦЕСС РАБОТЫ (PROCESS)
   ============================================= */
function Process() {
    // Шаги процесса
    const steps = [
        {
            num: "01",
            title: "Анализ",
            desc: "Изучаю задачу, цели и требования. Определяю оптимальный стек и архитектуру.",
        },
        {
            num: "02",
            title: "Проектирование",
            desc: "Создаю детальный план, прототипы и архитектурные схемы. Согласовываю milestones.",
        },
        {
            num: "03",
            title: "Разработка",
            desc: "Итеративная разработка с регулярными демо. Прозрачный процесс, доступ к репозиторию.",
        },
        {
            num: "04",
            title: "Тестирование",
            desc: "Комплексное тестирование: unit, интеграционное, нагрузочное. Гарантия качества.",
        },
        {
            num: "05",
            title: "Запуск",
            desc: "Деплой, мониторинг, оптимизация. Обучение команды и передача документации.",
        },
    ];

    return (
        <section id="process" className="process">
            <div className="container">
                <div className="section-label">Процесс</div>
                <h2 className="section-title">
                    Как я <span className="gradient-text">работаю</span>
                </h2>
                <p className="section-subtitle">
                    Проверенный процесс, который гарантирует результат в срок и в бюджет
                </p>

                <div className="process-list">
                    {steps.map((step, i) => (
                        <div key={i} className="process-step">
                            <div className="process-num">{step.num}</div>
                            <div className="process-info">
                                <h3 className="process-title">{step.title}</h3>
                                <p className="process-desc">{step.desc}</p>
                            </div>
                            {/* Вертикальная линия (не показываем для последнего шага) */}
                            {i < steps.length - 1 && <div className="process-line" />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: ФОРМА КОНТАКТОВ (CONTACT)
   ============================================= */
function Contact() {
    // Данные формы
    const [form, setForm] = useState({
        name: "",
        email: "",
        project: "",
        budget: "",
        message: "",
    });

    // Сообщение об успешной отправке
    const [sent, setSent] = useState(false);

    // Обработка изменения полей
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Отправка формы
    const handleSubmit = (e) => {
        e.preventDefault();
        // Здесь можно отправить данные на сервер
        console.log("Отправлено:", form);
        setSent(true);
        setTimeout(() => setSent(false), 3000);
        setForm({ name: "", email: "", project: "", budget: "", message: "" });
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="section-label">Контакты</div>
                <h2 className="section-title">
                    Давайте обсудим <span className="gradient-text">ваш проект</span>
                </h2>
                <p className="section-subtitle">
                    Расскажите о вашей задаче, и я предложу оптимальное решение
                </p>

                <div className="contact-grid">

                    {/* Левая часть — контактные карточки */}
                    <div className="contact-cards">
                        <div className="contact-card">
                            <div className="contact-card-icon">✉</div>
                            <div>
                                <h4>Email</h4>
                                <p>hello@aidev.pro</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-card-icon">📍</div>
                            <div>
                                <h4>Локация</h4>
                                <p>Удалённо, весь мир</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-card-icon">⏱</div>
                            <div>
                                <h4>Ответ</h4>
                                <p>В течение 24 часов</p>
                            </div>
                        </div>
                    </div>

                    {/* Правая часть — форма */}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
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
                            <div className="form-group">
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

                        <div className="form-row">
                            <div className="form-group">
                                <label>Тип проекта</label>
                                <select
                                    name="project"
                                    value={form.project}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Выберите тип</option>
                                    <option>AI / Машинное обучение</option>
                                    <option>Веб-разработка</option>
                                    <option>Мобильное приложение</option>
                                    <option>Backend / API</option>
                                    <option>Консалтинг</option>
                                    <option>Другое</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Бюджет</label>
                                <select
                                    name="budget"
                                    value={form.budget}
                                    onChange={handleChange}
                                >
                                    <option value="">Выберите диапазон</option>
                                    <option>До $5,000</option>
                                    <option>$5,000 — $15,000</option>
                                    <option>$15,000 — $50,000</option>
                                    <option>От $50,000</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: 14 }}>
                            <label>Описание проекта</label>
                            <textarea
                                name="message"
                                placeholder="Расскажите о вашем проекте..."
                                rows="5"
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary form-submit">
                            {sent ? "✓ Заявка отправлена!" : "Отправить заявку →"}
                        </button>
                    </form>

                </div>
            </div>
        </section>
    );
}


/* =============================================
   КОМПОНЕНТ: ПОДВАЛ (FOOTER)
   ============================================= */
function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-inner">

                    {/* Логотип и описание */}
                    <div>
                        <a href="#" className="footer-logo">
                            <span className="logo-icon">&lt;/&gt;</span>
                            <span>AI<span className="gradient-text">Dev</span></span>
                        </a>
                        <p className="footer-tagline">
                            Профессиональная разработка AI-решений
                            и программного обеспечения
                        </p>
                    </div>

                    {/* Ссылки */}
                    <div className="footer-cols">
                        <div className="footer-col">
                            <h4>Услуги</h4>
                            <a href="#services">AI & ML</a>
                            <a href="#services">Веб-разработка</a>
                            <a href="#services">Мобильные приложения</a>
                            <a href="#services">Backend</a>
                        </div>
                        <div className="footer-col">
                            <h4>Навигация</h4>
                            <a href="#about">Обо мне</a>
                            <a href="#portfolio">Портфолио</a>
                            <a href="#process">Процесс</a>
                            <a href="#contact">Контакты</a>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 AIDev. Все права защищены.</p>
                </div>
            </div>
        </footer>
    );
}


/* =============================================
   ГЛАВНЫЙ КОМПОНЕНТ: Весь сайт
   ============================================= */
function App() {
    return (
        <div>
            <Header />
            <Hero />
            <Services />
            <About />
            <Portfolio />
            <Process />
            <Contact />
            <Footer />
        </div>
    );
}


/* =============================================
   ЗАПУСК: React рендерит App в div#root
   ============================================= */
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
