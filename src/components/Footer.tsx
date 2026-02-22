import "../styles/Footer.css";

const footerLinks = [
  { text: "Послуги", href: "#services" },
  { text: "Про нас", href: "#why-us" },
  { text: "Контакти", href: "#contact" },
  { text: "Політика конфіденційності", href: "#" },
];

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-left">
          <a href="#" className="logo">
            <div className="logo-icon">W</div>
            WebCraft<span>.</span>
          </a>
        </div>
        <div className="footer-links">
          {footerLinks.map((link, index) => (
            <a key={index} href={link.href}>
              {link.text}
            </a>
          ))}
        </div>
        <div className="footer-right">
          <p>© 2024 WebCraft Studio. Усі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
