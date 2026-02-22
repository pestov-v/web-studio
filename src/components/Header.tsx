import { useEffect, useState } from "react";
import "../styles/Header.css";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="container header-inner">
        <a href="#" className="logo">
          <div className="logo-icon">W</div>
          WebCraft<span>.</span>
        </a>
        <nav className="header-nav">
          <a href="#services">Послуги</a>
          <a href="#why-us">Про нас</a>
          <a href="#contact">Контакти</a>
        </nav>
        <a href="#contact" className="cta-button">
          Обговорити проект
        </a>
      </div>
    </header>
  );
}
