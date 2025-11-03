export const proyects = [
  {
    id: "controldegastos",
    stack: "Fullstack",
    titulo: "Control de gastos",
    descripcion: "Sitio web para gestionar y controlar gastos personales.",
    tecnologias: ["MongoDB", "Express.js", "React", "Node.js", "MaterialUI"],
    descripcionDetallada: "Esta aplicación web permite a los usuarios llevar un control claro y organizado de sus gastos personales. Ofrece una interfaz intuitiva donde pueden registrar ingresos y egresos, categorizarlos, visualizar estadísticas en gráficos y analizar su evolución financiera a lo largo del tiempo. El objetivo es ayudar a las personas a gestionar mejor su dinero, identificar hábitos de consumo y tomar decisiones financieras más informadas. Además, cuenta con funciones de filtrado, reportes personalizados y alertas de presupuesto para mantener un seguimiento eficiente y accesible desde cualquier dispositivo.",
    desafios: "Durante el desarrollo de la aplicación enfrenté varios desafíos técnicos y de diseño. Uno de los principales fue estructurar una base de datos eficiente que permitiera manejar múltiples usuarios y sus registros de gastos sin comprometer el rendimiento. También tuve que implementar un sistema de autenticación seguro y adaptable, garantizando la protección de la información personal. Otro reto importante fue diseñar una interfaz clara y responsiva, que ofreciera una buena experiencia de usuario en distintos dispositivos. Finalmente, la integración de gráficos dinámicos y reportes personalizados exigió un trabajo cuidadoso en la comunicación entre el frontend y el backend para mantener los datos actualizados en tiempo real.",
    soluciones: "Durante el desarrollo de la aplicación enfrenté varios desafíos técnicos y de diseño. Uno de los principales fue estructurar una base de datos eficiente que permitiera manejar múltiples usuarios y sus registros de gastos sin comprometer el rendimiento. También tuve que implementar un sistema de autenticación seguro y adaptable, garantizando la protección de la información personal. Otro reto importante fue diseñar una interfaz clara y responsiva, que ofreciera una buena experiencia de usuario en distintos dispositivos. Finalmente, la integración de gráficos dinámicos y reportes personalizados exigió un trabajo cuidadoso en la comunicación entre el frontend y el backend para mantener los datos actualizados en tiempo real.",
    resultados: "La aplicación logró cumplir con los objetivos planteados, ofreciendo una herramienta funcional y confiable para el control de gastos personales. Gracias a la optimización del backend y la estructura de la base de datos, el sistema mantiene un rendimiento estable incluso con múltiples usuarios activos. Las pruebas con usuarios demostraron una buena experiencia de navegación, destacando la claridad visual y la facilidad para registrar y analizar movimientos financieros. Además, la integración de gráficos y reportes personalizados permitió que los usuarios obtuvieran una visión más completa de su situación económica, fomentando hábitos de ahorro y una gestión más consciente de sus finanzas.",
    repositorio: "https://github.com/ArielNicolas2021/Control-de-gastos-MERN",
    link: "https://control-de-gastos-mern.netlify.app/",
    imagenes: ["/controldegastos_1.png", "/controldegastos_2.png", "/controldegastos_3.png", "/controldegastos_4.png", "/controldegastos_5.png", "/controldegastos_6.png"],
    imagenes_mobile: ["/controldegastos_1.png", "/controldegastos_2.png", "/controldegastos_3.png", "/controldegastos_4.png", "/controldegastos_5.png", "/controldegastos_6.png"]
  },
  {
    id: "convertidordevozatexto",
    stack: "Frontend",
    titulo : "Convertidor de voz a texto",
    descripcion: "Aplicación web que detecta la voz y la convierte en texto, se puede elegir el idioma para mejorar la conversión",
    tecnologias : ["React", "TailwindCSS", "MaterialUI"],
    descripcionDetallada: "La aplicación web permite convertir voz a texto en tiempo real utilizando el micrófono del dispositivo del usuario. Una vez otorgados los permisos de acceso al micrófono, el sistema captura el audio y lo procesa mediante una API de reconocimiento de voz. El flujo principal consiste en transformar las señales de audio en datos digitales, enviarlos al motor de reconocimiento y devolver una transcripción precisa del discurso hablado. La interfaz muestra el texto generado de manera dinámica, permitiendo al usuario copiarlo, editarlo o guardarlo. Todo el proceso se ejecuta desde el navegador, ofreciendo una experiencia fluida y accesible sin necesidad de instalar software adicional.",
    desafios: "Uno de los principales desafíos fue manejar correctamente la captura de audio desde distintos navegadores, ya que las APIs de acceso al micrófono presentan diferencias de compatibilidad y seguridad. También surgieron dificultades al optimizar la precisión del reconocimiento de voz frente a ruidos de fondo o variaciones en el tono y acento del hablante. Además, se presentaron retos relacionados con la latencia y el manejo de eventos asíncronos, especialmente al procesar fragmentos de audio en tiempo real.",
    soluciones: "Para resolver los problemas de compatibilidad, se utilizó la API estándar de Web Speech Recognition, junto con verificaciones automáticas que determinan si el navegador soporta la funcionalidad. Se implementaron filtros de ruido y normalización de volumen para mejorar la calidad del audio capturado antes del reconocimiento. A nivel de rendimiento, se aplicó un sistema de streaming por fragmentos que permite procesar el audio de manera continua, reduciendo la latencia. Finalmente, se integraron mensajes de error y alertas visuales para guiar al usuario ante posibles fallos de permisos o conexión.",
    resultados: "El resultado final es una aplicación intuitiva, liviana y eficiente, capaz de transcribir la voz con alta precisión y velocidad. Su interfaz simple permite una experiencia de uso accesible para cualquier tipo de usuario, mientras que la implementación basada en tecnologías web modernas asegura compatibilidad con la mayoría de los navegadores actuales. La aplicación demostró ser útil para tareas como dictado, generación de textos rápidos o accesibilidad para personas con dificultades motrices.",
    repositorio: "",
    link: "https://voz-texto.netlify.app/",
    imagenes: ["/vozTexto.png"],
    imagenes_mobile: ["/vozTexto_mobile.png"]
  },
  {
    id: "prestapyme",
    stack: "Fullstack",
    titulo: "PrestaPyme",
    descripcion: "Plataforma Onboarding de Préstamos para PYMES.",
    tecnologias: ["React", "Next.js", "Figma", "Typescript", "TailwindCSS", "Express.js", "MySQL"],
    descripcionDetallada: "Esta plataforma de préstamos para PYMES permite registrarte como usuario, completar tu perfil con los datos necesarios, crear una solicitud rellenando los campos necesarios y observar el estado de tu solicitud. Como operario podés aceptar o rechazar las solicitudes según las políticas que se impongan. Aplicación web responsive, parte del proyecto de No country.",
    desafios: "Este proyecto fue hecho por un grupo de 10 personas el cual formé parte desarrollando la vista del operador y el diseño en Figma. El desafío más grande fue aprender Next en lo que considero tiempo récord ya que los conceptos que aprendía los implementaba seguidamente en este proyecto. Además contamos con entregas semanales y una entrega final en la semana 4.",
    soluciones: "Utilizamos una base de datos relacional para enfrentar el problema del manejo robusto de datos, y sobre todo una tabla dinámica que permita guardar archivos, los cuales serían los documentos de las empresa. Utilizamos encriptado de contraseñas y diseños minimalistas para la aplicación. Con Next.js enrutamos correctamente las distintas vistas de manera rápida y efectiva.",
    resultados: "Creamos una plataforma ideal para bancos o entidades prestamistas que aporta eficiencia y eficacia a la hora de crear solicitudes. También contamos con roles de operador y administrador que se encargar de cambiar el estado de las solicitudes, por lo que el proyecto puede ser rentable y generar empleo según la entidad financiera.",
    repositorio: "https://github.com/No-Country-simulation/Equipo_15_WebApp",
    link: "",
    imagenes: ["/prestapyme_1.png", "/prestapyme_2.png", "/prestapyme_3.png", "/prestapyme_4.png", "/prestapyme_5.png", "/prestapyme_6.png"],
    imagenes_mobile: ["/prestapyme_1.png", "/prestapyme_2.png", "/prestapyme_3.png", "/prestapyme_4.png", "/prestapyme_5.png", "/prestapyme_6.png"]
  }
]