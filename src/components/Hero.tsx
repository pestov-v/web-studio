import "../styles/Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Приймаємо нові проекти
          </div>
          <h1>
            Створюємо цифрові
            <br />
            <span className="highlight">преміум-класу</span>
          </h1>
          <p className="hero-description">
            Ми — студія веб-розробки, яка поєднує інноваційні технології з
            бездоганним дизайном. Перетворюємо ваші ідеї на унікальні цифрові
            рішення, що вражають та працюють.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">
              Обговорити проект →
            </a>
            <a href="#services" className="btn-secondary">
              Наші послуги
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Успішних проектів</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8+</div>
              <div className="stat-label">Років досвіду</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Клієнтів</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
