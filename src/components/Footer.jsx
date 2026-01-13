import { useTranslation } from "react-i18next"

function Footer() {
  const { t } = useTranslation()

  return (
    <footer
      style={{
        backgroundColor: "#1f2933",
        color: "#ffffff",
        padding: "3rem 2rem",
        marginTop: "4rem"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}
      >
        {/* COMPANY */}
        <div>
          <h3>Crandon Lumber</h3>
          <p style={{ lineHeight: "1.6", fontSize: "0.95rem" }}>
            {t("footerDescription")}
          </p>
        </div>

        {/* PRODUCTS */}
        <div>
          <h4>{t("footerProducts")}</h4>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
            <li>Southern Yellow Pine</li>
            <li>Poplar</li>
            <li>Douglas Fir</li>
            <li>White Oak</li>
            <li>Red Oak</li>
            <li>Caribbean Pine (Ocote)</li>
            <li>Guanacaste</li>
            <li>Primavera (Palo Blanco)</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4>{t("footerContact")}</h4>
          <p style={{ lineHeight: "1.6" }}>
            {t("footerLocation")}
            <br />
            {t("footerEmailLabel")}: crandonlumberco@outlook.com
            <br />
            {t("footerPhoneLabel")}: 305 853 6836
          </p>
        </div>
      </div>

      {/* BOTTOM */}
      <div
        style={{
          borderTop: "1px solid #374151",
          marginTop: "2rem",
          paddingTop: "1.5rem",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "#d1d5db"
        }}
      >
        © {new Date().getFullYear()} Crandon Lumber. {t("footerRights")}
      </div>
    </footer>
  )
}

export default Footer
