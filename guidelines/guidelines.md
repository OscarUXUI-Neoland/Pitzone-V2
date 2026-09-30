# PITZONE Design System Guidelines v2 - fecha

---

## 1. Visión General y Principios Visuales

### 1.1 Identidad de Marca
PITZONE es una plataforma de eventos, actividades y comunidad orientada al deporte de motor y la cultura racing. Su identidad visual transmite velocidad, dinamismo, precisión y alta visibilidad mediante una paleta con acentos vivos en tono naranja primario (`#ffa221ff` / `#FF9900` / `#F8981D`) combinados con contraste oscuro y neutros cálidos.

*   **Tono Visual:** Deportivo, dinámico, de alto impacto y estructurado.
*   **Color de Acento Principal:** Naranja Primario 400 (`{primitive.colors.primary.400_p}` = `#ffa221ff`), usado para acciones principales, llamadas a la acción (CTA), indicadores de estado activo y barras destacadas.

### 1.2 Canvas y Jerarquía de Superficies
El sistema de capas de PITZONE utiliza un contraste intencional entre fondas de baja prominencia y contenedores blancos o flotantes de alta prominencia para organizar la jerarquía de información:

*   **Fondo General (Base / Canvas):** Crema / Beige claro neutro (`{primitive.colors.grey.100}` = `#fdf6edff`). Proporciona una superficie uniforme que suaviza el contraste en pantalla.
*   **Contenedores Elevados (Cards / Modales):** Superficie Blanca (`{primitive.colors.b&w.white.0}` = `#ffffffff`) con bordes redondeados y sombras semánticas para resaltar la información ejecutable sobre el lienzo base.
*   **Contenedores Oscuros / Racing Bars:** Negro Primario (`{primitive.colors.b&w.black}` = `#000000ff`), reservado para la navegación superior/inferior, encabezados de impacto y elementos de marca premium.

### 1.3 Reglas Generales de Border Radius
Para mantener consistencia en la suavidad de las esquinas en toda la interfaz, se aplican los siguientes rangos estricto basados en los tokens numéricos primitives:

*   **8px - 12px (`{primitive.numbers.8}` a `{primitive.numbers.12}`):**
    *   Tarjetas (Cards de actividad, lobby, carrusel).
    *   Campos de texto, inputs y text areas (`tokens.general aspects.corner radius`).
    *   Imágenes dentro de componentes.
*   **16px - 24px (`{primitive.numbers.16}` a `{primitive.numbers.24}`):**
    *   Chips y Mini-chips de filtro horizontal.
    *   Botón Flotante de Acción (FAB / Action Buttons).
    *   Botonera secundaria redondeada y contenedores de tipo cápsula.

---

## 2. Tokens de Diseño (Mapeo Completo)

### 2.1 Tipografía
El sistema tipográfico se basa en la familia **Roboto** (con soporte tokenizado para **Poppins**). La escala tipográfica comprende variantes en **Regular (Weight 400)** y **Bold (Weight 700)**.

#### Tabla Completa de Estilos Tipográficos (Roboto)

| Estilo Token | Peso | Weight Value | Tamaño (Size) | Line Height | Uso Principal en la App |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`font/bold/h1 40`** | Bold | 700 | 40px | 76px | Titulares principales de gran impacto / Splash screens |
| **`font/bold/h2 32`** | Bold | 700 | 32px | 44px | Títulos de pantallas principales (Home, Perfil) |
| **`font/bold/h3 28`** | Bold | 700 | 28px | 36px | Encabezados de secciones secundarias y modales |
| **`font/bold/t1 24`** | Bold | 700 | 24px | 28.8px | Títulos de tarjetas de actividad destacadas |
| **`font/bold/t2 20`** | Bold | 700 | 20px | 24px | Encabezados de subsecciones e ítems de lista destacados |
| **`font/bold/s1 18`** | Bold | 700 | 18px | 21.6px | Subtítulos de cards, precios, etiquetas principales |
| **`font/bold/b1 16`** | Bold | 700 | 16px | 19.2px | Texto de botones (L / M), labels de inputs destacados |
| **`font/bold/b2 14`** | Bold | 700 | 14px | 16.8px | Texto en chips activos, etiquetas de datos principales |
| **`font/bold/s1 12`** | Bold | 700 | 12px | 14.4px | Badges de estado, minichips, contadores |
| **`font/bold/t1 10`** | Bold | 700 | 10px | 12px | Captions en gráficos, timestamps, micro-copy |
| **`font/regular/h1 40`** | Regular | 400 | 40px | 76px | Números estadísticos en dashboards de usuario |
| **`font/regular/h2 32`** | Regular | 400 | 32px | 44px | Textos numéricos secundarios de gran tamaño |
| **`font/regular/h3 28`** | Regular | 400 | 28px | 36px | Párrafos introductorios descriptivos |
| **`font/regular/t1 24`** | Regular | 400 | 24px | 28.8px | Descripciones cortas en encabezados de actividades |
| **`font/regular/t2 20`** | Regular | 400 | 20px | 24px | Descripciones de eventos y detalle de actividad |
| **`font/regular/s1 18`** | Regular | 400 | 18px | 21.6px | Subtítulos de apoyo y bloques de texto medio |
| **`font/regular/b1 16`** | Regular | 400 | 16px | 19.2px | Texto de cuerpo principal (Body 1), inputs de formulario |
| **`font/regular/b2 14`** | Regular | 400 | 14px | 16.8px | Texto secundario (Body 2), placeholders de campos |
| **`font/regular/s1 12`** | Regular | 400 | 12px | 14.4px | Leyendas de campo de texto, notas al pie, avisos |
| **`font/regular/t1 10`** | Regular | 400 | 10px | 12px | Textos legales, disclaimers, microetiquetas |

---

### 2.2 Elevaciones y Sombras (Effects & Z-Index)

El sistema de profundidad se define mediante el grupo de sombras `effect.shadows`, proyectando elevación física sobre las distintas capas de la aplicación:

| Token de Sombra | Especificación Técnica (Tipo, Radius, Color, Offset, Spread) | Nivel Jerárquico / Z-Index | Componentes UI Asociados |
| :--- | :--- | :--- | :--- |
| **`shadows/button 100`** | Drop Shadow: Radius 6px, Offset (0, 4), Spread -2px, Color `#0000001a` (10% Alpha) | Z-Index: 1 (Baja elevación) | Elementos planos elevados, Cards de actividad interactivas, Borde inferior de headers |
| **`shadows/button 250`** | Drop Shadow: Radius 18px, Offset (0, 0), Spread -1px, Color `#00000066` (40% Alpha) | Z-Index: 2 (Media elevación) | Botón Flotante de Acción (FAB), Menús desplegables, Popovers, Cards en hover |
| **`shadows/button 500`** | Multi-capa Drop Shadows:<br>- Shadow 0: Radius 17px, Offset (5, 5), Color `#00000054`<br>- Shadow 1: Radius 30px, Offset (21, 22), Color `#00000047`<br>- Shadow 2: Radius 41px, Offset (48, 48), Color `#0000002b`<br>- Shadow 3: Radius 48px, Offset (85, 86), Color `#0000000d`<br>- Shadow 4: Radius 53px, Offset (133, 135), Color `#00000003` | Z-Index: 3 (Alta elevación) | Modales superpuestos, Bottom Sheets de confirmación, Overlays de pago |

---

### 2.3 Colores y Dimensiones (Arquitectura Primitive vs Semantic Tokens)

El sistema aplica una separación estricta entre la capa de valores primitivos (`primitive`) y la capa de uso de tokens semánticos (`tokens`). Todos los componentes consumen alias referenciados a primitives.

#### Mapeo de Colección Primitiva (Primitive Colors)
*   **Primary Palette:** `100` (`#ffe1b7ff`), `200` (`#ffcc85ff`), `300` (`#ffb753ff`), `400_p` (`#ffa221ff`), `500` (`#dd8810ff`), `600` (`#bb6e03ff`), `700` (`#995900ff`), `800` (`#774500ff`), `900` (`#553200ff`).
*   **Secondary Palette:** `100` (`#bde3ffff`), `200` (`#90d1ffff`), `300` (`#63beffff`), `400` (`#35abffff`), `500` (`#2190dfff`), `600_p` (`#1175bdff`), `700` (`#045c9bff`), `800` (`#004779ff`), `900` (`#003357ff`).
*   **Tertiary Palette (Slate / Grey Cool):** `100` (`#d6e0e2ff`), `200` (`#c0cccdff`), `300` (`#aab7b9ff`), `400` (`#94a3a4ff`), `500_p` (`#808e90ff`), `600` (`#6c7a7cff`), `700` (`#586667ff`), `800` (`#455153ff`), `900` (`#333d3eff`).
*   **Grey Palette (Warm Greys):** `100` (`#fdf6edff`), `200` (`#e6dfd4ff`), `300` (`#d0c7bbff`), `400` (`#b9b0a3ff`), `500` (`#a2998dff`), `600_p` (`#8c8376ff`), `700` (`#756d61ff`), `800` (`#5e574dff`), `900` (`#484239ff`).
*   **System Feedback:**
    *   *Success:* `100` (`#f5ffd5ff`) a `900` (`#414b1eff`), con `500_p` (`#abc065ff`).
    *   *Warning:* `100` (`#fffbc7ff`) a `900` (`#454107ff`), con `400_p` (`#efe54fff`).
    *   *Danger:* `100` (`#ffcdd2ff`) a `900` (`#550f16ff`), con `500_p` (`#dd4f5dff`).
*   **B&W:** `white.0` (`#ffffffff`), `white.1` (`#ffffff33`), `black` (`#000000ff`).

#### Mapeo de Tokens Semánticos a Alias Primitivos
*   `tokens.button.button.primary.m.default.bg-default` $\rightarrow$ `{primitive.colors.primary.400_p}` (`#ffa221ff`)
*   `tokens.button.button.primary.m.hover.bg-default` $\rightarrow$ `{primitive.colors.primary.200}` (`#ffcc85ff`)
*   `tokens.button.button.primary.m.active.bg-default` $\rightarrow$ `{primitive.colors.primary.600}` (`#bb6e03ff`)
*   `tokens.button.button.primary.m.disabled.bg-default` $\rightarrow$ `{primitive.colors.grey.400}` (`#b9b0a3ff`)
*   `tokens.card.card_example.padding` $\rightarrow$ `{primitive.numbers.12}` (`12px`)
*   `tokens.card.card_example.gap` $\rightarrow$ `{primitive.numbers.18}` (`18px`)
*   `tokens.card.card_example.radius` $\rightarrow$ `{primitive.numbers.24}` (`24px`)
*   `tokens.general aspects.corner radius` $\rightarrow$ `{primitive.numbers.8}` (`8px`)

---

## 3. Disposición y Layout (Grid Guidelines)

### 3.1 Frame Móvil Base
*   **Dimensiones del Frame Target:** `440px` de ancho por `956px` de alto (Resolución base para diseño móvil de alta densidad).
*   **Orientación:** Vertical (Portrait).

### 3.2 Especificaciones de Grid (4 Columnas)
Definido en el token de grid `grid.app.440x956`:

*   **Patrón:** Columnas (`columns`).
*   **Número de Columnas:** 4 columnas.
*   **Alineación:** Stretch (Extendido dinámicamente).
*   **Offset Lateral (Márgenes exteriores):** `18px` a la izquierda y derecha.
*   **Gutter (Espaciado entre columnas):** `20px`.
*   **Ancho Útil de Contenido (Content Area):**
    $$\text{Área Útil} = 440px - (18px \times 2) = 404px$$
    $$\text{Ancho de Columna} = \frac{404px - (3 \times 20px)}{4} = \frac{344px}{4} = 86px \text{ por columna}$$

### 3.3 Estructura Layout Fija
El layout vertical de la aplicación organiza el viewport en tres secciones estructurales de Auto Layout:

1.  **Top Bar (Header / Racing Bar):**
    *   Altura variable según variante.
    *   Fondo Primario / Negro (`tokens.bars.top_bar.primary.bg` = `{primitive.colors.b&w.black}`).
    *   Fijo en la parte superior.
2.  **Scrollable Body Area:**
    *   Ancho: `404px` (Fill container horizontalmente considerando offsets de 18px).
    *   Scroll vertical habilitado.
    *   Espaciado interno entre tarjetas/módulos: `18px` a `24px` (`{primitive.numbers.18}` / `{primitive.numbers.24}`).
3.  **Bottom Navigation Bar:**
    *   Fijo en la parte inferior sobre la zona segura del dispositivo.
    *   Fondo de navegación (`tokens.bars.bottom_bar.primary.bg` = `{primitive.colors.b&w.black}`).
    *   Iconos acentuados en Naranja (`{primitive.colors.primary.400_p}`).

---

## 4. Componentes UI (Anatomía, Estados y Tokens)

### 4.1 Tarjetas de Actividades (Activity / Lobby Cards)

#### Anatomía
*   **Cabecera (Header Image & Status):**
    *   Contenedor de imagen con border radius de `12px` (`tokens.card.card_example.radius_img`).
    *   Mini-chips superpuestos para categoría/estado.
*   **Cuerpo (Body Content):**
    *   Título de actividad: `font/bold/t1 24` o `font/bold/s1 18`. Color: `tokens.card.card_example.title` (`{primitive.colors.grey.200}`).
    *   Subtítulo / Detalles: `font/regular/b2 14`.
    *   Spacing interno (Gap): `8px` (`tokens.card.card_example.gap-content_txt`).
*   **Pie (Footer / Actions):**
    *   Botonera de interacción rápida o indicador de precio/asistencia.
    *   Gap general entre contenedores de la card: `18px` (`tokens.card.card_example.gap`).

#### Requisitos de Auto Layout
*   **Dirección:** Vertical (`Auto Layout - Column`).
*   **Padding General:** `12px` en todos los lados (`tokens.card.card_example.padding`).
*   **Sizing Horizontal:** `Fill container` (se adapta a las 4 columnas del grid = 404px).
*   **Sizing Vertical:** `Hug contents`.
*   **Sombra:** `shadows/button 100`.
*   **Fondo:** `tokens.card.card_lobby.bg` / `tokens.card.card_example.bg`.

---

### 4.2 Filtros Horizontales (Chips)

#### Anatomía y Variantes
Contenedores compactos tipo cápsula para filtrado horizontal de contenido.

*   **Chip Activo:**
    *   Fondo: `tokens.button.chips.active.bg` (`#ffffffff` o Naranja `{primitive.colors.primary.400_p}`).
    *   Texto e Ícono: `font/bold/b2 14`, Color `tokens.button.chips.active.txt & icn`.
*   **Chip Default (Inactivo):**
    *   Fondo: Transparente / Neutro.
    *   Stroke: `1px solid` `tokens.button.chips.default.stroke`.
    *   Texto e Ícono: `font/regular/b2 14`, Color `tokens.button.chips.default.txt & icn`.

#### Requisitos de Auto Layout
*   **Dirección:** Horizontal (`Auto Layout - Row`).
*   **Padding:** Top/Bottom `8px`, Left/Right `16px`.
*   **Corner Radius:** `24px` (Cápsula completa).
*   **Sizing:** `Hug contents` en horizontal y vertical.
*   **Espaciado en carrusel:** Gap de `8px` o `12px` entre chips.

---

### 4.3 Botón Flotante de Acción (FAB / Action Buttons)

#### Anatomía
*   Botón circular o rectangular redondeado de alta prioridad de interacción.
*   Ícono centrado (24x24px) o Par Ícono + Texto.

#### Tokens de Color y Estado
*   **Default:** `bg-default` = `{primitive.colors.primary.400_p}`, `icons-default` = `{primitive.colors.b&w.black}`.
*   **Hover:** `bg-default` = `{primitive.colors.primary.200}`, `icons-default` = `{primitive.colors.tertiary.800}`.
*   **Active (Pressed):** `bg-default` = `{primitive.colors.primary.600}`, `icons-default` = `{primitive.colors.b&w.white}`.
*   **Disabled:** `bg-default` = `{primitive.colors.grey.400}`, `icons-default` = `{primitive.colors.b&w.white}`.

#### Requisitos de Auto Layout y Sombra
*   **Sombra Aplicada:** `shadows/button 250` (Z-Index 2).
*   **Corner Radius:** `24px` o `100px` (Totalmente redondeado).
*   **Min Touch Target:** `48px x 48px` (Tamaño L / M).

---

### 4.4 Inputs y Formulario (Campos de Texto)

#### Variantes
1.  **Primaria (Filled Background):**
    *   Fondo: `tokens.text input & area.default.fill` (`#ffffffff` o crema claro).
    *   Corner Radius: `8px` (`tokens.general aspects.corner radius`).
2.  **Outlined (Línea de Borde):**
    *   Fondo: Transparente.
    *   Stroke: `1px solid` `tokens.text input & area.default.stroke`.

#### Matriz de Estados y Tokens
*   **Default:** Borde neutro (`grey.300`), Label `font/regular/s1 12`, Placeholder `tokens.text input & area.default.txt_placeholder`.
*   **Active / Focus:** Borde acentuado en Naranja Primario 400 (`{primitive.colors.primary.400_p}`), Label activo `tokens.text input & area.active.txt_label`.
*   **Success:** Borde verde (`tokens.text input & area.success.stroke` $\rightarrow$ `{primitive.colors.success.500_p}` = `#abc065ff`), Mensaje `txt_message`.
*   **Error:** Borde rojo (`tokens.text input & area.error.stroke` $\rightarrow$ `{primitive.colors.danger.500_p}` = `#dd4f5dff`), Mensaje de ayuda en peligro.

#### Requisitos de Auto Layout
*   **Contenedor del Input:** Horizontal, Padding Left/Right `16px`, Top/Bottom `12px`.
*   **Sizing Horizontal:** `Fill container`.
*   **Estructura Completa:** Vertical (Label + Input Box + Helper Text), Gap `4px` - `6px`.

---

## 5. Análisis de Pantallas (Patrones UI)

### 5.1 Pantalla 1: Home / Feed Principal
*   **Top Bar:** Header con marca PITZONE en versión negra/oscura, botón de perfil e icono de notificaciones.
*   **Área de Contenido:**
    *   *Sección 1:* Filtros horizontales en scroll (Chips de categorías: Todos, Karting, Trackdays, Concentraciones).
    *   *Sección 2:* Carrusel de destacados / Novedades con indicadores de puntos (`tokens.carousel.circles.main`).
    *   *Sección 3:* Feed vertical de Tarjetas de Actividades (`card_lobby`).
*   **Navegación:** Bottom Navigation Bar fija con 4 ítems (Home, Buscar, Mis Eventos, Perfil) con estado activo en Naranja.

### 5.2 Pantalla 2: Detalle de Actividad
*   **Top Bar:** Transparente o superpuesta sobre imagen de cabecera, con botón de retorno (Back Action Button) y botón de compartir.
*   **Área de Contenido:**
    *   *Hero Image:* Imagen con ratio 16:9 con esquinas inferiores redondeadas.
    *   *Bloque de Título:* Título de la actividad (`font/bold/h2 32`), organizador y fecha.
    *   *Bloque de Ubicación y Datos:* Tarjeta con mapa incrustado, dirección y requisitos técnicos.
    *   *Listado de Participantes:* Avatares encadenados (`tokens.avatar.join`) con indicador de plazas restantes.
*   **Bottom Bar de Acción:** Barra fija inferior (`tokens.bars.bottombar_infolobby.primary`) con botón de inscripción destacado (`tokens.button.button.primary.l`).

### 5.3 Pantalla 3: Registro / Login
*   **Layout Centrado:** Estructura limpia orientada al flujo de entrada de usuario.
*   **Logotipo:** Logotipo PITZONE centrado (`tokens.brand.logos`).
*   **Campos de Formulario:** Grupo de campos verticales (Email, Contraseña) con Auto Layout en `Fill container` y soporte de mensajes de validación.
*   **Acción Principal:** Botón Primario Ancho Completo (`Button Primary L`) en estado activo de color Naranja.
*   **Acciones Secundarias:** Enlace de recuperación de contraseña y botones de registro social.

---

## 6. Reglas de Comportamiento para Figma / Desarrollo (Do's & Don'ts)

### 🛑 DO NOT (Restricciones Estrictas)
1.  **NO usar fuentes o pesos no documentados:** Está estrictamente prohibido usar familias tipográficas distintas a **Roboto** o **Poppins**, así como pesos numéricos que no sean `400` (Regular) o `700` (Bold).
2.  **NO usar 0px border radius en elementos contenedores:** Todas las tarjetas, botones, inputs y modales deben llevar redondeo conforme a los tokens (`8px`, `12px`, `16px`, `24px`).
3.  **NO romper el Grid de 4 Columnas:** Todo elemento de contenido en pantallas móviles debe estar alineado a las 4 columnas (Offset lateral de `18px`, Gutter de `20px`).
4.  **NO usar valores Hexadecimales directamente (Hardcoded Colors):** Todos los componentes deben estar vinculados obligatoriamente a Tokens Semánticos (`tokens.button...`, `tokens.card...`) o Primitivos (`primitive.colors...`).
5.  **NO usar dimensiones absolutas fijas en anchos de tarjetas o contenedores:** Evitar anchos fijos en pixels en elementos de pantalla completa.

### ✅ DO (Buenas Prácticas Obligatorias)
1.  **SÍ usar Auto Layout en TODOS los componentes y frames:** Configurar las propiedades de Auto Layout en `Fill container` para expansión horizontal y `Hug contents` para adaptación vertical de texto.
2.  **SÍ garantizar un Touch Target mínimo de 48px:** Todos los elementos interactivos (botones, chips, iconos navegables, campos de texto) deben tener una zona táctil mínima de `48x48px` para accesibilidad móvil.
3.  **SÍ aplicar la jerarquía estricta de capas y sombras:**
    *   Capa 0: Fondo base (`grey.100`).
    *   Capa 1: Tarjetas y contenedores con `shadows/button 100`.
    *   Capa 2: Elementos flotantes (FAB, Menús) con `shadows/button 250`.
    *   Capa 3: Modales y Overlays con `shadows/button 500`.
4.  **SÍ utilizar alias semánticos para el mantenimiento del modo oscuro:** Asegurar que los componentes consuman alias de la colección `Tokens` para permitir que el cambio de tema modifique los valores de la colección `Primitive` sin romper los componentes.