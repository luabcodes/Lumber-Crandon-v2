import { useState } from "react"
import { useTranslation } from "react-i18next"
import logo from "../assets/logox.png"

export default function Header() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    setMenuOpen(false)
  }

  return (
    <header className="header">

      {/* ===== DESKTOP HEADER ===== */}
      <div className="desktop-header">
        <img
          src={logo}
          alt="Crandon Lumber"
          className="logo-desktop"
        />

        <nav className="desktop-nav">
          <a href="#about">{t("about")}</a>
          <a href="#products">{t("products")}</a>
          <a href="#contact">{t("contact")}</a>
        </nav>

        <div className="desktop-languages">
          <button onClick={() => changeLanguage("en")}>EN</button>
          <button onClick={() => changeLanguage("es")}>ES</button>
        </div>
      </div>

      {/* ===== MOBILE HEADER ===== */}
      <div className="mobile-header">
        <img
          src={logo}
          alt="Crandon Lumber"
          className="logo-mobile"
        />

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="#about" onClick={() => setMenuOpen(false)}>
            {t("about")}
          </a>
          <a href="#products" onClick={() => setMenuOpen(false)}>
            {t("products")}
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            {t("contact")}
          </a>

          <div className="languages">
            <button onClick={() => changeLanguage("en")}>EN</button>
            <button onClick={() => changeLanguage("es")}>ES</button>
          </div>
        </div>
      )}

    </header>
  )
}
