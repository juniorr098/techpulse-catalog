# TechPulse — Catálogo Interactivo de Tecnología y Hardware

Aplicación web interactiva desarrollada con **HTML5 semántico, CSS3 (Mobile-First, Grid y Flexbox) y JavaScript Vanilla** que consume en tiempo real la API pública **FakeStore API** para mostrar, filtrar y ordenar equipamiento informático y periféricos, además de gestionar alertas de precio mediante un formulario accesible con validación nativa.

---

## Planificación Técnica del Proyecto

| Requisitos | Descripción del Requisito | Respuesta del Alumno |
| :--- | :--- | :--- |
| **Temática** | Define de manera clara la temática sobre la que desarrollarás tu web. | Catálogo interactivo de electrónica, almacenamiento y monitores con comparador de precios en tiempo real. |
| **Objetivo** | Establece los objetivos funcionales que esperas alcanzar con tu aplicación interactiva. | Consultar dispositivos actualizados desde una API REST, filtrarlos al instante por texto, tipo de dispositivo o precio, revisar garantías y registrar alertas personalizadas. |
| **Target** | Público objetivo (edad, sector profesional, intereses, etc.). | Estudiantes de informática, entusiastas del hardware y usuarios particulares (18 a 45 años). |
| **Alcance** | Determina el alcance conceptual del proyecto (local, nacional o mundial). | Nacional / Global (aplicación web responsiva accesible desde cualquier dispositivo). |
| **Nombre del sitio** | Define un título comercial y atractivo para tu aplicación. | TechPulse |
| **Logo del sitio** | Elige o diseña un logotipo que represente la identidad visual de tu web. | `assets/logo.svg` |
| **Paleta de colores** | Define tu paleta de colores. | Primario: Indigo (`#1E3A8A`), Secundario: Amber (`#F59E0B`), Fondo claro: Slate (`#F8FAFC`), Texto oscuro: (`#0F172A`). |
| **Nombre y URL API externa** | Endpoint o servicio API público que consumirá la aplicación. | FakeStore API — `https://fakestoreapi.com/products` |
| **Tipografía principal** | Elegir la tipografía para los títulos y encabezados. | Montserrat (`H1: 32px / 2rem`, `H2: 24px / 1.5rem`, `H3: 18px / 1.1rem`). |
| **Tipografía secundaria** | Elegir la tipografía para los textos de párrafo y cuerpo de contenido. | Open Sans (`16px / 1rem` base escalable). |
| **Repositorio GitHub** | Enlace URL del repositorio público en GitHub. | `https://github.com/TU-USUARIO/techpulse-catalog` |
| **Despliegue Vercel** | Enlace URL público de la aplicación operativa en Vercel. | `https://techpulse-catalog.vercel.app` |

---

## Arquitectura y Estructura de Carpetas

```text
/
├── index.html               # Estructura semántica HTML5, tabla de garantías y formulario accesible
├── README.md                # Documentación técnica del proyecto
├── css/
│   └── styles.css           # Variables globales (:root), diseño Mobile-First con Grid/Flexbox y modo oscuro
├── js/
│   └── main.js              # Consumo asíncrono de API (async/await + try/catch), filtros y validación DOM
└── assets/
    ├── logo.svg             # Logotipo vectorial de la aplicación
    ├── boceto-mobile.png    # Boceto de maquetación Mobile-First
    └── boceto-desktop.png   # Boceto de maquetación Escritorio