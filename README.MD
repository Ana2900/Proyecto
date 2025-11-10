# Proyecto Final: Game-Over - Tienda Retro & Arcade

## 1. Descripción General

Este proyecto es el desarrollo de un sitio web temático para **Game-Over**, una tienda en línea ficticia especializada en videojuegos retro y modernos. Se implementó una estética oscura de neón (**Arcade Dark**) con el objetivo de ofrecer una plataforma funcional, accesible y atractiva para la navegación y compra de un catálogo de juegos.

## 2. Diseño y Estilo

### A. Paleta de Colores (Psicología del Color)
La paleta se eligió para evocar la atmósfera de una sala arcade oscura, utilizando colores que maximizan el **contraste** para cumplir con la accesibilidad (WCAG AA).

| Uso | Color | Código HEX | Justificación |
| :--- | :--- | :--- | :--- |
| **Fondo Base** | Azul Oscuro | `#1C2B3A` | Base oscura (noche / consola apagada). |
| **Acento Principal** | Dorado/Amarillo | `#FFD25A` | Títulos, Botones, Luces de Neón. Evoca monedas, premios y glow arcade. |
| **Acento Secundario**| Verde Suave | `#98D7C2` | Precios, Bordes, Contraste. Sugiere tecnología y scanlines de pantallas. |
| **Fondo Tarjeta** | Azul Medio | `#233748` | Contenedores y tarjetas, ligeramente más claro que el fondo. |
| **Texto Principal** | Gris Claro | `#E0E7EB` | Alta legibilidad sobre fondos oscuros. |

### B. Tipografía
Se utilizan dos familias de fuentes importadas (Google Fonts) para un equilibrio entre estética y legibilidad.

| Uso | Fuente | Propósito |
| :--- | :--- | :--- |
| **Títulos (H1, H2)** | **Poppins** | Moderna y geométrica. Usada para encabezados de alto impacto. |
| **Cuerpo y Formulario**| **Inter** | Optimizada para interfaces de usuario, garantiza legibilidad en párrafos y inputs. |

---

## 3. Alcance Funcional Mínimo (HTML, CSS y JS)

### A. Estructura y Vistas
El proyecto está construido con **HTML Semántico** (header, nav, main, section, aside).

| Archivo HTML | Función | Contenido Principal |
| :--- | :--- | :--- |
| `catalogo.html` | Catálogo | **Filtros**, **Grid de Juegos**, **Carrito Lateral**. |
| `info-juego.html` | Información | **Misión, Visión,** y **Formulario de Soporte** (contact-layout). |
| `catalogo.styles.css`| Estilos | Diseño Arcade Dark completo (variables, grid y flexbox). |

### B. Funcionalidades Dinámicas (JavaScript y JSON)
* **Carga Dinámica:** El contenido del catálogo se carga asíncronamente utilizando `fetch()` desde el archivo local `/data/datos.json`.
* **Filtros y Ordenamiento:** El catálogo soporta la funcionalidad de búsqueda por texto (`#filtro`) y ordenamiento por nombre/precio (`#orden`), manipulando el DOM para renderizar la lista (`#lista-juegos-container`).
* **Interacción de Compra:** Funcionalidad simulada de agregar ítems al carrito (`#carrito-aside`) y actualizar el total (`#carrito-total`).

### C. Diseño y Animaciones
* **Responsive Design:** La estructura utiliza CSS Grid y Media Queries para adaptarse a dispositivos móviles, tablets y escritorios.
* **Animación CSS:** La clase `.title-arcade` usa `@keyframes neon-glow` para simular un efecto de luz de neón pulsante en los encabezados principales.
* **Efectos:** Las tarjetas de juegos (`.item-juego`) aplican una sutil animación de elevación (`translateY`) al hacer hover para mejorar la experiencia de usuario.

---

## 4. Cómo Ejecutar el Proyecto

1.  **Clonar/Descargar:** Obtenga la carpeta completa del proyecto.
2.  **Abrir con Servidor Local:** Para asegurar que el archivo `fetch('datos.json')` funcione sin problemas de seguridad (CORS), se recomienda abrir la carpeta del proyecto utilizando una extensión de servidor local (ejemplo: **Live Server** en VS Code).
3.  **Navegación:** Comience abriendo `catalogo.html` o `index.html` en su navegador.

---

## 5. Autor y Contexto

**Estudiante:** Ana Judith Suaatrez Angulo
**Institución:** Colegio Técnico Profesional Cañas
**Materia:** Desarrollo Web
**Año Lectivo:** 2025