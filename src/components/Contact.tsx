import { FormEvent } from "react";
import "../styles/Contact.css";

const contactInfo = [
  { icon: "📧", title: "Email", value: "hello@webcraft.studio" },
  { icon: "📱", title: "Телефон", value: "+38 (044) 123-45-67" },
  { icon: "📍", title: "Офіс", value: "Київ, вул. Хрещатик, 1" },
];

export function Contact() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Контакти</span>
          <h2 className="section-title">Обговоримо ваш проект?</h2>
          <p className="section-description">
            Розкажіть нам про свою ідею, і ми допоможемо її втілити в життя.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>
              Давайте
              <br />
              поспілкуємося
            </h2>
            <p>
              Готові обговорити ваш проект? Залиште заявку, і ми зв'яжемося з
              вами протягом найближчого часу.
            </p>

            <div className="contact-details">
              {contactInfo.map((item, index) => (
                <div className="contact-item" key={index}>
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-item-text">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ваше ім'я</label>
              <input type="text" placeholder="Олексій" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="alex@example.com" />
            </div>
            <div className="form-group">
              <label>Повідомлення</label>
              <textarea placeholder="Розкажіть про ваш проект..."></textarea>
            </div>
            <button type="submit" className="submit-button">
              Надіслати заявку
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
