import { useTranslation } from "react-i18next"

export default function About() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      style={{
        padding: "6rem 2rem",
        backgroundColor: "#f0f4f8",
        maxWidth: "1000px",
        margin: "0 auto",
        lineHeight: "1.7",
        borderRadius: "12px"
      }}
    >
      <h2 style={{ marginBottom: "2rem", textAlign: "center", color: "#213547" }}>
        {t("aboutTitle")}
      </h2>

      <p style={{ marginBottom: "1.8rem", fontSize: "1rem", color: "#333333" }}>
        <strong>Crandon Lumber</strong> {t("aboutP1")}
      </p>

      <p style={{ marginBottom: "2.5rem", fontSize: "1rem", color: "#333333" }}>
        {t("aboutP2")}
      </p>

      <h3 style={{ marginBottom: "1rem", color: "#1F3D2B" }}>
        {t("aboutMarketTitle")}
      </h3>
      <p style={{ marginBottom: "2.5rem", fontSize: "1rem", color: "#333333" }}>
        {t("aboutMarketText")}
      </p>

      <h3 style={{ marginBottom: "1rem", color: "#1F3D2B" }}>
        {t("aboutComplianceTitle")}
      </h3>
      <p style={{ marginBottom: "2.5rem", fontSize: "1rem", color: "#333333" }}>
        {t("aboutComplianceText")}
      </p>

      <h3 style={{ marginBottom: "1rem", color: "#1F3D2B" }}>
        {t("aboutLogisticsTitle")}
      </h3>
      <p style={{ marginBottom: "2.5rem", fontSize: "1rem", color: "#333333" }}>
        {t("aboutLogisticsText")}
      </p>

      <h3 style={{ marginBottom: "1rem", color: "#1F3D2B" }}>
        {t("aboutAdvantageTitle")}
      </h3>
      <p style={{ marginBottom: "2.5rem", fontSize: "1rem", color: "#333333" }}>
        {t("aboutAdvantageText")}
      </p>

      <h3 style={{ marginBottom: "1rem", color: "#1F3D2B" }}>
        {t("aboutCommitmentTitle")}
      </h3>
      <p style={{ fontSize: "1rem", color: "#333333" }}>
        {t("aboutCommitmentText")}
      </p>
    </section>
  )
}
