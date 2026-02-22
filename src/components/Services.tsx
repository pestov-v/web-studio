import "../styles/Services.css";

const services = [
  {
    icon: "🎨",
    title: "Веб-дизайн",
    description:
      "Створюємо унікальні дизайн-концепції, які відображають ідентичність вашого бренду та захоплюють увагу користувачів.",
    features: [
      "UI/UX дизайн",
      "Дизайн системи",
      "Адаптивний дизайн",
      "Прототипування",
    ],
  },
  {
    icon: "💻",
    title: "Розробка сайтів",
    description:
      "Будь-якої складності — від лендингів до великих корпоративних порталів з високою продуктивністю.",
    features: [
      "Лендинги",
      "Корпоративні сайти",
      "Інтернет-магазини",
      "Веб-додатки",
    ],
  },
  {
    icon: "🚀",
    title: "Просування",
    description:
      "Комплексне просування вашого бізнесу в інтернеті для залучення цільової аудиторії та зростання продажів.",
    features: [
      "SEO-оптимізація",
      "Контекстна реклама",
      "Аналітика",
      "Контент-маркетинг",
    ],
  },
];

export function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Послуги</span>
          <h2 className="section-title">
            Комплексні рішення
            <br />
            для вашого бізнесу
          </h2>
          <p className="section-description">
            Пропонуємо повний спектр послуг з розробки веб-рішень — від
            концепції до запуску та підтримки.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
