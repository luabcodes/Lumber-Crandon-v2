import { useTranslation } from "react-i18next"

import southernYellowPine from "../assets/southern-yellow-pine.jpg"
import poplar from "../assets/poplar.jpg"
import douglasFir from "../assets/douglas-fir.jpg"
import whiteOak from "../assets/white-oak.jpg"
import redOak from "../assets/red-oak.jpg"
import caribbeanPine from "../assets/caribbean-pine.jpg"
import guanacaste from "../assets/guanacaste.jpg"
import primavera from "../assets/primavera.jpg"

export default function Products() {
  const { t } = useTranslation()

  const products = [
    {
      title: t("productSYPTitle"),
      description: t("productSYPDesc"),
      image: southernYellowPine
    },
    {
      title: t("productPoplarTitle"),
      description: t("productPoplarDesc"),
      image: poplar
    },
    {
      title: t("productDouglasTitle"),
      description: t("productDouglasDesc"),
      image: douglasFir
    },
    {
      title: t("productWhiteOakTitle"),
      description: t("productWhiteOakDesc"),
      image: whiteOak
    },
    {
      title: t("productRedOakTitle"),
      description: t("productRedOakDesc"),
      image: redOak
    },
    {
      title: t("productCaribbeanPineTitle"),
      description: t("productCaribbeanPineDesc"),
      image: caribbeanPine
    },
    {
      title: t("productGuanacasteTitle"),
      description: t("productGuanacasteDesc"),
      image: guanacaste
    },
    {
      title: t("productPrimaveraTitle"),
      description: t("productPrimaveraDesc"),
      image: primavera
    }
  ]

  return (
    <section
      id="products"
      style={{ padding: "4rem", backgroundColor: "#f0f4f8" }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>
        {t("productsTitle")}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.5rem"
        }}
      >
        {products.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "1.2rem" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>{item.title}</h3>
              <p style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
