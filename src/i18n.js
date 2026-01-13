import i18n from "i18next"
import { initReactI18next } from "react-i18next"

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        /* ===== HEADER ===== */
        about: "About",
        products: "Products",
        contact: "Contact",
        language: "Language",

        /* ===== HERO ===== */
        heroTitle: "Crandon Lumber",
        heroSubtitle:
          "Distribution and export of high-quality lumber and building materials for international markets, supporting construction, industrial, and infrastructure projects across Central America.",

        /* ===== ABOUT ===== */
        aboutTitle: "About Us",

        aboutP1:
          "Crandon Lumber is a regional supplier and exporter of premium lumber and building materials, serving Central America with a strong focus on operational reliability, regulatory compliance, and long-term commercial partnerships.",

        aboutP2:
          "Headquartered in Guatemala City, Crandon Lumber specializes in the distribution and export of Southern Yellow Pine (SYP) and other selected wood species sourced directly from leading sawmills in the southeastern United States and Central America.",

        aboutP3:
          "By working directly with producers, we ensure strict quality control, product consistency, transparent sourcing practices, and predictable supply for construction, infrastructure, and industrial projects.",

        aboutMarketTitle: "Market Focus",
        aboutMarketText:
          "Crandon Lumber actively serves strategic markets including El Salvador, Mexico, and neighboring Central American countries. El Salvador represents a key growth market due to its dollarized economy, pro-trade policies, and participation in the CAFTA-DR free trade agreement.",

        aboutComplianceTitle: "Compliance and Trade Standards",
        aboutComplianceText:
          "All shipments operate in strict accordance with international trade regulations, customs requirements, and phytosanitary standards. Documentation includes certificates of origin and USDA APHIS phytosanitary certifications when applicable.",

        aboutLogisticsTitle: "Logistics and Supply Chain",
        aboutLogisticsText:
          "Our logistics strategy prioritizes efficiency and reliability through partnerships with experienced international freight operators and established regional transportation networks, ensuring predictable lead times and secure cargo handling.",

        aboutAdvantageTitle: "Competitive Advantage",
        aboutAdvantageText:
          "Our direct sourcing model allows us to maintain control over quality, pricing stability, and supply continuity, delivering long-term value and dependable solutions to our commercial partners.",

        aboutCommitmentTitle: "Our Commitment",
        aboutCommitmentText:
          "We are committed to building long-term partnerships based on trust, product excellence, and operational transparency, supporting sustainable growth across Central America’s construction and infrastructure sectors.",

        /* ===== PRODUCTS ===== */
        productsTitle: "Our Wood Species",

        productSYPTitle: "Southern Yellow Pine",
        productSYPDesc:
          "A high-strength and versatile softwood widely used in structural framing, decking, pressure-treated applications, and general construction. Known for its durability, workability, and cost efficiency.",

         productDouglasTitle: "Douglas Fir",
      productDouglasDesc:
        "A durable softwood with excellent load-bearing performance, commonly used in beams, columns, industrial construction, and infrastructure projects.",


        productPoplarTitle: "Poplar",
        productPoplarDesc:
          "A lightweight and uniform hardwood valued for interior applications, furniture components, millwork, and manufacturing where stability and smooth finishes are required.",

        productWhiteOakTitle: "White Oak",
        productWhiteOakDesc:
          "A premium hardwood known for its exceptional strength, moisture resistance, and closed grain structure, widely used in flooring, cabinetry, furniture, and architectural applications.",

        productRedOakTitle: "Red Oak",
        productRedOakDesc:
          "A high-quality hardwood recognized for its attractive grain pattern and versatility, commonly used in furniture, cabinetry, interior finishes, and decorative woodwork.",

        productCaribbeanPineTitle: "Caribbean Pine (Ocote)",
        productCaribbeanPineDesc:
          "A resilient softwood species widely used throughout Central America for structural components, construction, and general carpentry, valued for its availability and adaptability.",

        productGuanacasteTitle: "Guanacaste",
        productGuanacasteDesc:
          "A tropical hardwood appreciated for its distinctive grain and dimensional stability, frequently used in furniture, interior design, and high-end architectural elements.",

        productPrimaveraTitle: "Primavera (Palo Blanco)",
        productPrimaveraDesc:
          "A lightweight tropical hardwood with good workability and natural aesthetic appeal, commonly applied in furniture manufacturing, interior panels, and decorative finishes.",

        /* ===== CONTACT ===== */
        contactTitle: "Contact Us",
        contactText:
          "For quotations, technical specifications, or partnership inquiries, please contact our commercial team via email.",
        contactButton: "Contact Us",

        /* ===== FOOTER ===== */
        footerDescription:
          "Distribution and export of high-quality lumber and building materials for international markets, serving Central America with reliability and compliance.",
        footerProducts: "Products",
        footerContact: "Contact",
        footerLocation: "Miami, FL",
        footerEmailLabel: "Email",
        footerPhoneLabel: "Phone",
        footerRights: "All rights reserved."
      }
    },

    es: {
      translation: {
        /* ===== HEADER ===== */
        about: "Sobre",
        products: "Productos",
        contact: "Contacto",
        language: "Idioma",

        /* ===== HERO ===== */
        heroTitle: "Crandon Lumber",
        heroSubtitle:
          "Distribución y exportación de madera y materiales de construcción de alta calidad para mercados internacionales, apoyando proyectos de construcción, industria e infraestructura en Centroamérica.",

        /* ===== ABOUT ===== */
        aboutTitle: "Sobre Nosotros",

        aboutP1:
          "Crandon Lumber es un proveedor regional y exportador de madera y materiales de construcción de alta calidad, con un enfoque sólido en la confiabilidad operativa, el cumplimiento normativo y las relaciones comerciales a largo plazo.",

        aboutP2:
          "Con sede en la Ciudad de Guatemala, Crandon Lumber se especializa en la distribución y exportación de Pino Amarillo del Sur (SYP) y otras especies seleccionadas, obtenidas directamente de aserraderos líderes en el sureste de los Estados Unidos y Centroamérica.",

        aboutP3:
          "Al trabajar directamente con los productores, garantizamos control estricto de calidad, consistencia del producto, prácticas de abastecimiento transparentes y un suministro confiable.",

        aboutMarketTitle: "Enfoque de Mercado",
        aboutMarketText:
          "Crandon Lumber atiende mercados estratégicos como El Salvador, México y otros países de Centroamérica. El Salvador destaca por su economía dolarizada, políticas pro comercio y su participación en el tratado CAFTA-DR.",

        aboutComplianceTitle: "Cumplimiento y Normativas Comerciales",
        aboutComplianceText:
          "Todos los envíos cumplen estrictamente con las regulaciones internacionales de comercio, requisitos aduaneros y normativas fitosanitarias, incluyendo certificaciones USDA APHIS cuando corresponde.",

        aboutLogisticsTitle: "Logística y Cadena de Suministro",
        aboutLogisticsText:
          "Nuestra estrategia logística garantiza eficiencia y confiabilidad mediante alianzas con operadores logísticos internacionales y redes regionales de transporte consolidadas.",

        aboutAdvantageTitle: "Ventaja Competitiva",
        aboutAdvantageText:
          "El modelo de abastecimiento directo nos permite mantener control sobre la calidad, estabilidad de precios y continuidad del suministro, ofreciendo valor sostenible a largo plazo.",

        aboutCommitmentTitle: "Nuestro Compromiso",
        aboutCommitmentText:
          "Estamos comprometidos con la construcción de alianzas duraderas basadas en la confianza, la calidad del producto y la excelencia operativa.",

        /* ===== PRODUCTS ===== */
        productsTitle: "Nuestras Especies de Madera",

        productSYPTitle: "Pino Amarillo del Sur",
        productSYPDesc:
          "Madera blanda resistente y versátil, ampliamente utilizada en estructuras, construcción, terrazas y aplicaciones tratadas a presión.",

       productDouglasTitle: "Abeto Douglas",
productDouglasDesc:
  "Madera blanda de alta resistencia estructural, utilizada en vigas, columnas, construcción industrial e infraestructura.",


        productPoplarTitle: "Álamo",
        productPoplarDesc:
          "Madera ligera y uniforme utilizada en aplicaciones interiores, componentes de muebles y procesos de manufactura.",

        productWhiteOakTitle: "Roble Blanco",
        productWhiteOakDesc:
          "Madera dura premium reconocida por su resistencia, durabilidad y resistencia a la humedad, utilizada en pisos, muebles y carpintería arquitectónica.",

        productRedOakTitle: "Roble Rojo",
        productRedOakDesc:
          "Madera dura de alta calidad apreciada por su veta atractiva y su versatilidad en muebles y acabados interiores.",

        productCaribbeanPineTitle: "Pino Caribeño (Ocote)",
        productCaribbeanPineDesc:
          "Especie de madera blanda resistente, ampliamente utilizada en Centroamérica para construcción, componentes estructurales y carpintería general.",

        productGuanacasteTitle: "Guanacaste",
        productGuanacasteDesc:
          "Madera tropical valorada por su veta distintiva y estabilidad dimensional, utilizada en mobiliario y diseño arquitectónico.",

        productPrimaveraTitle: "Primavera (Palo Blanco)",
        productPrimaveraDesc:
          "Madera tropical ligera con buena trabajabilidad y atractivo estético, utilizada en muebles, paneles interiores y acabados decorativos.",

        /* ===== CONTACT ===== */
        contactTitle: "Contáctenos",
        contactText:
          "Para cotizaciones, especificaciones técnicas u oportunidades comerciales, comuníquese con nuestro equipo comercial por correo electrónico.",
        contactButton: "Contáctenos",

        /* ===== FOOTER ===== */
        footerDescription:
          "Distribución y exportación de madera y materiales de construcción de alta calidad para mercados internacionales, atendiendo Centroamérica con confiabilidad.",
        footerProducts: "Productos",
        footerContact: "Contacto",
        footerLocation: "Miami, FL",
        footerEmailLabel: "Correo electrónico",
        footerPhoneLabel: "Teléfono",
        footerRights: "Todos los derechos reservados."
      }
    }
  },

  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
})

export default i18n
