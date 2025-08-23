# Instrucciones para Desarrollar la Página Web

A continuación, se detallan todas las preferencias y requisitos del cliente para el desarrollo de la página web, basados en el análisis completo del archivo PDF "IDEAS PARA PAGINA WEB.pdf". Estas instrucciones están organizadas secuencialmente según el orden de aparición en el documento, utilizando terminología técnica de programación web (e.g., topbar, navbar, hero section, floating action button). Se han eliminado detalles innecesarios o implícitos. El sitio debe ser responsive, accesible y optimizado para un estudio de abogadas en Chile.

## Estilo General y Layout Principal
- Background-color: #FFFFFF (blanco) para el body, asegurando claridad visual.
- Color para headings y detalles principales: #E3B65A (amarillo).
- Colores secundarios: #033019 (verde oscuro) para topbar y navbar; #05512A (verde claro) para acentos.
- Topbar: background-color #033019 (verde oscuro), con texto "Tramitamos en todo Chile desde Arica a Punta Arenas Contáctanos".
- Navbar: Debajo de la topbar, con logo a la izquierda y menú de navegación (e.g., ul con li para links a secciones: Inicio, Áreas de Práctica, Conoce al Equipo, Misión/Visión, Contacto, FAQ).
- Font-family: 'Montserrat', sans-serif; fallback a sans-serif genérico.
- Hero section: Background-image con foto de las tres integrantes; overlay con h1 para nombre del sitio, p con frase "No enfrentes la justicia solo. Asesórate con nosotras", y button "AGENDA TU HORA" (style: background-color #E3B65A, color #FFFFFF).

## Elementos de Contacto y Accesibilidad
- Floating action button (FAB) para WhatsApp: Posicionado en bottom-right, con tooltip "Escríbenos al WhatsApp", enlace a whatsapp:// o similar; también en footer con texto sugerente.
- Iconos sociales: Enlaces a Instagram y otros en navbar o footer, usando <a> con icons (e.g., Font Awesome o SVG).
- Formulario de contacto: <form> con inputs para name, rut (custom validation), tel (type="tel"), y time (type="time" o select); submit a endpoint o mailto.

## Secciones de Contenido
- Sección "Conoce al Equipo": Grid layout (CSS Grid o Flexbox) con cards; cada card incluye <img> para foto, <h3> para nombre, <p> para info profesional.
- Sección "Misión / Visión": Container con <h2> para títulos y <p> para descripciones (placeholders si no proporcionados).
- Sección "Áreas de Práctica": Grid responsive (e.g., 4 columnas en md breakpoint); cada item como card con SVG icon arriba, <h3> para título de área, <ul> con li para sub-áreas/descripciones breves, y button "MÁS INFORMACIÓN".
  - Áreas específicas (extraídas de imágenes en páginas 4 y 5):
    - Tránsito y Multas (icon: car-outline)
      - Accidente en tránsito
      - Multas de tránsito
      - Prescripción de multas
      - Ley Emilia
      - Conducción en estado de ebriedad
      - Lesiones en accidentes
      - Licencias de conducir
    - Derecho de Familia (icon: users)
      - Pensión de alimentos
      - Divorcio
      - Cuidado Personal
      - Relación directa y regular
      - Violencia intrafamiliar
      - Adopción
      - Régimen patrimonial
      - Cambio de régimen matrimonial
      - Demanda de filiación
      - Compensación económica
      - Paternidad
      - Apadrinamiento por incumplimiento
    - Propiedades Inmobiliario (icon: home)
      - Estudios de Título
      - Promesa de Compraventa
      - Compraventa de inmuebles
      - Usufructo
      - Subdivisión de terrenos
      - Arriendos
      - Compra venta de propiedades
      - Estudio de títulos
      - Expropriaciones
      - Posesión efectiva
      - Regularización de propiedades
    - Derecho Migratorio (icon: globe)
      - Nacionalización
      - Expulsión del País
      - Visas
      - Nacionalidad chilena
      - Permisos de residencia
      - Expulsión
      - Refugio
      - Asilo político
    - Empresas y Negocios (icon: building)
      - Constitución de sociedades
      - Modificación de sociedades
      - Registro de marca
      - Contratos mercantiles
      - Impuestos para Pymes
    - Derecho Laboral (icon: briefcase)
      - Autodespido
      - Despido injustificado
      - Fuero Maternal
      - Contrato de Trabajo
      - Tutela laboral empleados
      - Finiquito
      - Despidos por incumplimiento grave
      - Nulidad del Despido
      - Protección a la maternidad
      - Accidente laboral y enfermedades
      - Despido por autodespido
      - Nulidad
    - Ayuda a Deudores (icon: dollar-sign)
      - Embargo y remate
      - Prescripción de Deudas
      - Quiebra Personal
      - Dicom
    - Derecho Penal (icon: gavel)
      - Delitos y faltas
      - Violencia intrafamiliar
      - Querellas
      - Hurto
      - Lesiones
      - Juicios simplificados y monitorios
      - Homicidios
      - Violaciones, estupro y abuso
      - Robos con intimidación,violencia
      - con fuerza y sorpresa
    - Derecho Civil (icon: balance-scale)
      - Juicios precarios
      - Juicios terranos
      - Petition de bienes
      - Desahucio
      - Testamentos
- Sección "Contacto": Lista con <a> para WhatsApp (tel: o whatsapp://), teléfono (tel:), y redes sociales.
- Sección "Preguntas Frecuentes" (FAQ): Accordion o simple <dl> con dt para preguntas y dd para respuestas exactas:
  - ¿Cómo puedo agendar una consulta legal?  
    Puedes agendar directamente a través de los contactos presentes en esta web, por correo electrónico o llamando al número indicado. También ofrecemos la opción de atención online (Zoom, Google Meets y WhatsApp).
  - ¿Cuánto cuesta una consulta legal?  
    La primera consulta tiene un valor fijo que será informado al agendar. Si decides iniciar un proceso con nosotros, ese monto puede descontarse del presupuesto total de los honorarios.
  - ¿Cobran por porcentaje en juicios?  
    En ciertas materias, como cobros civiles o indemnizaciones, es posible pactar honorarios con base en porcentaje de resultados. Este tipo de acuerdo se evalúa caso a caso y se formaliza por escrito.
  - ¿Representan a personas naturales y empresas?  
    Sí. Asesoramos tanto a personas naturales como a pymes, empresas familiares, fundaciones y sociedades comerciales.

## Elementos Adicionales
- Badge de oferta: Posicionado fixed en bottom-left; estilo circular con border dashed, texto "20% DESCUENTO para el 40% más vulnerable de la población" (background #E3B65A).
- Footer: Container con copyright (<small>), links de contacto, y centered <p> "Estamos Contigo. En Todo Chile." (background #033019, color #FFFFFF).

## Consideraciones Técnicas
- Framework: Recomendado Tailwind CSS o Bootstrap para responsive design; vanilla CSS si se prefiere.
- Accesibilidad: Aria-labels en icons/buttons, alt en images, semantic HTML (section, article).
- Inspiración: Adaptar layouts de https://www.accionpenalsur.cl/ para hero, grid de áreas y FAB.
- No agregar features no especificadas; usar placeholders para contenido dinámico (e.g., fotos, textos detallados).