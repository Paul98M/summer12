# Prompt para Replicar el Hero Section (Summer Inversiones)

Usa este prompt (instrucción detallada) para generar o replicar la misma sección "Hero" de la página en cualquier otro proyecto Next.js / React con Tailwind CSS y GSAP.

---

### **Instrucción Principal (Prompt):**

"Crea un componente `Hero.tsx` en React (Next.js App Router) usando Tailwind CSS v4, GSAP 3 y Lucide React. El componente debe ser un carrusel de imágenes a pantalla completa (mínimo 800px de alto) con animaciones muy suaves y una tipografía elegante y de alto contraste. 

**Requisitos Funcionales y de Animación (GSAP):**
1. **Auto-play y Controles:** El slider debe avanzar automáticamente cada 6 segundos (`setInterval`), pero si el usuario hace clic en los controles (Flechas Siguiente/Anterior o Indicadores), el temporizador debe reiniciarse para no cortar la experiencia.
2. **Animación de Imágenes (Efecto Ken Burns sutil):** No debe haber traslación (desplazamiento lateral) brusca. Las imágenes deben hacer un **crossfade transversal**. Cuando entra la nueva imagen, entra con `opacity: 0` y `scale: 1.05` y se anima suavemente hasta `opacity: 1` y `scale: 1.0`. Mientras tanto, la imagen saliente se desvanece a `opacity: 0` y se encoge a `scale: 0.98`. La duración debe ser de 1.5 segundos con `ease: "power2.inOut"`.
3. **Animación de Texto:** Cuando cambia el slide, el bloque de texto debe desvanecerse y subir ligeramente (`y: -10`), y luego el nuevo texto debe entrar desde abajo (`y: 10`) con fade in.
4. **Barras de Progreso (Progress Bars):** En la parte inferior derecha, junto a los botones de navegación, debe haber un indicador por cada slide. Estos indicadores son barras grises translúcidas (`w-12 h-1.5`). La barra activa debe tener un div interno de color naranja (`#EB820F`) que se anima de ancho `0%` a `100%` en 6 segundos de forma lineal (`ease: "none"`).

**Diseño y Estilos (Tailwind CSS):**
1. **Estructura y Fondo:** Un contenedor `relative` de alto completo (`h-screen`). Las imágenes van debajo en posición `absolute`, cubriendo el 100% como `object-cover`.
2. **Legibilidad del Texto (Importante):** Sobre las imágenes, NO apliques un fondo negro al 100%. Solo agrega un gradiente negro translúcido desde abajo (`bg-gradient-to-t from-black/80 via-black/40 to-transparent`) que cubra aproximadamente el 60% inferior (`h-[60%]`) de la pantalla.
3. **Layout del Texto (Bottom-Left):** El texto no debe estar metido en cajas de colores. Colócalo alineado a la izquierda, en la parte inferior de la pantalla (`justify-end pb-40`). 
4. **Tipografía Elegante y Jerarquía:**
   - **Categoría / Tipo:** Texto pequeño (`text-xs`), en mayúsculas, fuente `Plus Jakarta Sans`, espaciado amplio (`tracking-widest`). Debe estar precedido por una línea horizontal delgadita de color naranja (`w-8 h-[1px] bg-[#EB820F]`).
   - **Título de Propiedad:** Fuente `Outfit`, `font-bold`, texto extra grande (`text-5xl lg:text-6xl`), color blanco, leading-tight, con un sutil `drop-shadow-lg`.
   - **Ubicación:** Fuente serif (`Cormorant Garamond`), en estilo cursiva (`italic`), texto grande (`text-3xl lg:text-4xl`), color blanco translúcido (`text-white/90`).
   - **Divisor:** Una línea delgada vertical (`h-6 w-[1px] bg-white/40`) que separe la ubicación del precio en formato escritorio.
   - **Precio:** Fuente `Outfit`, `font-semibold`, texto grande (`text-2xl`), color naranja brillante (`#EB820F`).
5. **Botón Principal (CTA):** Fondo color naranja (`bg-[#EB820F]`), texto blanco, esquinas redondeadas completas (`rounded-full`), fuente `Plus Jakarta Sans`, font-semibold. Al hacer hover, debe escalar mínimamente (`hover:scale-105`) y cambiar a un naranja ligeramente más oscuro (`hover:bg-[#c96c0b]`). Debe incluir un icono `ArrowRight` (de Lucide) con un ligero gap.
6. **Controles de Navegación (Bottom-Right):** Alineados a la derecha, en la parte inferior. Botones circulares grandes con iconos de flecha. Fondo ligeramente difuminado (`backdrop-blur-sm`), borde sutil (`border-white/20`). Al hacer hover en las flechas principales, el icono de la flecha se debe desplazar ligeramente a la izquierda/derecha. Debajo o junto a estos botones están las barras de progreso."

---

Con este texto copiado y pegado en ChatGPT o Claude (o cualquier otro asistente), generará el Hero exactamente con el look and feel, las animaciones premium y los colores y tipografías correctas que desarrollamos.
