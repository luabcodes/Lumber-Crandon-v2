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
  "Specializing in the distribution and export of premium lumber and building materials for international markets, supporting construction, industrial, and infrastructure projects throughout Central America.",


        /* ===== ABOUT ===== */
        aboutTitle: "About Crandon Lumber",

       aboutP1:
  "Regional supplier and exporter of premium lumber and building materials, serving Central America with a strong focus on operational reliability, regulatory compliance, and the development of long-term commercial partnerships across the construction and industrial sectors.",

aboutP2:
  "Headquartered in Guatemala City, Crandon Lumber specializes in the distribution and export of Southern Yellow Pine (SYP) and other carefully selected wood species, sourced directly from established sawmills in the southeastern United States, ensuring consistent availability and traceable origins.",

aboutP3:
  "Direct collaboration with producers enables strict quality control, standardized product specifications, transparent sourcing practices, and a predictable supply chain designed to support residential, commercial, infrastructure, and industrial projects of varying scale and complexity.",

       aboutMarketTitle: "Market Focus",
aboutMarketText:
  "Crandon Lumber actively serves strategic markets across El Salvador, Mexico, and neighboring Central American countries, with a focus on regions experiencing sustained demand for construction and infrastructure development. El Salvador represents a key growth market due to its dollarized economy, pro-trade policies, and participation in the CAFTA-DR free trade agreement, which facilitates efficient cross-border trade and long-term commercial stability.",

aboutComplianceTitle: "Compliance and Trade Standards",
aboutComplianceText:
  "All shipments are conducted in strict accordance with international trade regulations, customs requirements, and applicable phytosanitary standards. Export documentation includes certificates of origin and, when required, USDA APHIS phytosanitary certifications, ensuring regulatory compliance, transparency, and secure market access.",

aboutLogisticsTitle: "Logistics and Supply Chain",
aboutLogisticsText:
  "The logistics strategy is designed to prioritize efficiency, reliability, and cargo integrity through strategic partnerships with experienced international freight operators, key ports, and established regional transportation networks, ensuring predictable lead times and consistent delivery performance.",

aboutAdvantageTitle: "Competitive Advantage",
aboutAdvantageText:
  "A direct sourcing model enables enhanced control over product quality, pricing stability, and supply continuity. By minimizing intermediaries and optimizing procurement processes, this approach delivers dependable, long-term value and scalable solutions to commercial partners.",

aboutCommitmentTitle: "Our Commitment",
aboutCommitmentText:
  "The commitment is centered on building long-term partnerships founded on trust, consistent product excellence, and operational transparency, supporting sustainable growth across Central America’s construction and infrastructure sectors.",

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
  "Proveedor regional y exportador de madera y materiales de construcción de alta calidad, con un enfoque sólido en la confiabilidad operativa, el cumplimiento normativo y el desarrollo de relaciones comerciales a largo plazo en el mercado centroamericano.",

aboutP2:
  "Con sede en la Ciudad de Guatemala, Crandon Lumber se especializa en la distribución y exportación de Pino Amarillo del Sur (Southern Yellow Pine – SYP) y otras especies cuidadosamente seleccionadas, obtenidas directamente de aserraderos consolidados en el sureste de los Estados Unidos.",

aboutP3:
  "La colaboración directa con los productores permite un estricto control de calidad, especificaciones consistentes de producto, prácticas de abastecimiento transparentes y una cadena de suministro confiable diseñada para atender proyectos residenciales, comerciales e industriales.",


        aboutMarketTitle: "Enfoque de Mercado",
aboutMarketText:
  "Crandon Lumber atiende mercados estratégicos en El Salvador, México y otros países de Centroamérica, con un enfoque en economías orientadas al comercio y al desarrollo de infraestructura. El Salvador se destaca por su economía dolarizada, políticas pro comercio y su participación en el acuerdo CAFTA-DR, lo que facilita operaciones transfronterizas eficientes y relaciones comerciales estables.",

aboutComplianceTitle: "Cumplimiento y Normativas Comerciales",
aboutComplianceText:
  "Todos los envíos cumplen rigurosamente con las regulaciones internacionales de comercio, los requisitos aduaneros y las normativas fitosanitarias aplicables. Esto incluye, cuando corresponde, certificaciones emitidas por USDA APHIS, garantizando procesos de exportación transparentes, seguros y alineados con los estándares regulatorios de cada mercado.",

aboutLogisticsTitle: "Logística y Cadena de Suministro",
aboutLogisticsText:
  "La estrategia logística está diseñada para garantizar eficiencia, trazabilidad y confiabilidad a lo largo de toda la cadena de suministro, mediante alianzas con operadores logísticos internacionales, puertos estratégicos y redes regionales de transporte consolidadas, asegurando entregas puntuales y continuidad operativa.",

aboutAdvantageTitle: "Ventaja Competitiva",
aboutAdvantageText:
  "El modelo de abastecimiento directo permite un mayor control sobre la calidad del producto, estabilidad de precios y continuidad del suministro. Este enfoque reduce intermediarios, optimiza costos y genera valor sostenible a largo plazo para socios comerciales y clientes finales.",

aboutCommitmentTitle: "Nuestro Compromiso",
aboutCommitmentText:
  "El compromiso se centra en la construcción de alianzas comerciales duraderas, basadas en la confianza mutua, la consistencia en la calidad del producto y la excelencia operativa, apoyando el crecimiento sostenido de los proyectos y mercados atendidos.",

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
