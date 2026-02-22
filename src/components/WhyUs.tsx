import "../styles/WhyUs.css";

const features = [
  {
    icon: "⚡",
    title: "Швидкість та продуктивність",
    description: "Оптимізовані рішення, що завантажуються миттєво",
  },
  {
    icon: "🎯",
    title: "Фокус на результат",
    description: "Кожен проект орієнтований на досягнення ваших цілей",
  },
  {
    icon: "🔒",
    title: "Безпека та надійність",
    description: "Сучасні стандарти захисту даних",
  },
  {
    icon: "🤝",
    title: "Підтримка 24/7",
    description: "Супровід та розвиток проекту після запуску",
  },
];

const visualItems = [
  { icon: "⚡", title: "Швидко", description: "Доставка вчасно" },
  { icon: "💎", title: "Якісно", description: "Преміум результат" },
  { icon: "🔧", title: "Надійно", description: "Постійна підтримка" },
  { icon: "📈", title: "Ефективно", description: "Результат росте" },
];

export function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="why-us-grid">
          <div className="why-us-content">
            <h2>Чому обирають нас</h2>
            <p>
              Ми поєднуємо технічну експертизу з творчим підходом, щоб
              створювати рішення, які не лише виглядають чудово, але й приносять
              реальний бізнес-результат.
            </p>

            <div className="feature-list">
              {features.map((feature, index) => (
                <div className="feature-item" key={index}>
                  <div className="feature-icon">{feature.icon}</div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="why-us-visual">
            <div className="visual-card">
              <div className="visual-grid">
                {visualItems.map((item, index) => (
                  <div className="visual-item" key={index}>
                    <div className="visual-item-icon">{item.icon}</div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
