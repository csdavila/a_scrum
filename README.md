# Scrum EdTech SPA 📊
> Una herramienta educativa premium para la enseñanza práctica del agilismo y el marco de trabajo Scrum.

Esta aplicación web de una sola página (SPA) permite a estudiantes y profesionales simular, gestionar y visualizar el flujo de trabajo de un Sprint completo. Mediante un tablero dinámico y analíticas avanzadas, los usuarios pueden experimentar de primera mano cómo impacta la gestión de tareas en los objetivos del equipo.

---

## ✨ Características Principales

### 📋 Gestión Ágil de Tareas
- **Tablero Kanban Dinámico**: 5 estados de flujo de trabajo (`To Do`, `Doing`, `In Review`, `In Testing`, `Done`) con sistema **Drag-and-Drop** suave.
- **Planificación Granular**: Cada tarea permite asignar **Story Points** y fechas específicas de **Inicio** y **Vencimiento (Due Date)**.
- **Validación de Datos**: Reglas de negocio integradas para asegurar la calidad de la información (puntos mínimos, rangos de fechas).

### 📈 Analíticas de Próxima Generación
- **Burn Down Chart Dinámico**: Gráfico interactivo que calcula el rendimiento del equipo en tiempo real.
- **Línea Ideal Inteligente**: A diferencia de las gráficas lineales simples, nuestra línea ideal se adapta dinámicamente "en escalones" según las fechas de entrega planificadas para cada tarea.
- **Seguimiento Real**: Visualización inmediata del "quemado" de puntos al mover tareas a la columna *Done*.

### 🌐 UX/UI de Nivel Enterprise
- **Diseño Moderno**: Estética de vanguardia con **Dark Glassmorphism** (Efecto de cristal esmerilado).
- **Totalmente Responsive**: Optimizado para trabajar desde cualquier dispositivo, con gestos táctiles habilitados para móviles.
- **Modos Visuales**: Soporte nativo para temas Claro (Light) y Oscuro (Dark).

### 💾 Persistencia y Portabilidad
- **Sesión Continua**: Persistencia automática en el navegador (Local Storage) vinculada al nombre de usuario.
- **Intercambio de Datos**: Motor de exportación e importación en formato **JSON** para respaldo o revisión docente del progreso.

---

## 🛠️ Stack Tecnológico

- **Core**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (Tipado estricto).
- **Bundler**: [Vite](https://vitejs.dev/) (Velocidad de desarrollo ultra rápida).
- **Gráficos**: [Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/).
- **Interactividad**: [@dnd-kit/core](https://dndkit.com/) para gestión de arrastre.
- **Iconografía**: [Lucide-React](https://lucide.dev/).
- **Estilos**: **Vanilla CSS** con variables dinámicas y Glassmorphism avanzado.

---

## 🚀 Instalación Local

Si deseas ejecutar este proyecto en tu entorno de desarrollo:

1. **Instalar dependencias**:
   ```bash
   npm install
   ```
2. **Lanzar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
3. **Acceso**: Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 🌐 Despliegue (Producción)

Para llevar esta herramienta a un entorno de producción, sigue estos pasos:

### 1. Generar el Build
Ejecuta el siguiente comando para generar una versión optimizada en la carpeta `/dist`:
```bash
npm run build
```

### 2. Opciones de Despliegue
Este proyecto es una aplicación estática, lo que facilita su despliegue gratuito en plataformas modernas:

- **Vercel / Netlify**: 
  1. Conecta tu repositorio.
  2. El framework se detectará automáticamente (Vite).
  3. Comando de build: `npm run build`.
  4. Carpeta de salida: `dist`.
- **GitHub Pages**:
  Es necesario configurar un workflow de GitHub Actions o usar el paquete `gh-pages` para desplegar el contenido de la carpeta `/dist`.

---

## 🎯 Caso de Uso Académico

El objetivo es cerrar la brecha entre la teoría y la práctica. Los estudiantes pueden:
1. Configurar las fechas de un Sprint.
2. Cargar un Backlog con Story Points.
3. Observar cómo el gráfico de Burn Down reacciona a los movimientos del tablero, facilitando la comprensión de conceptos como velocidad, desviación y compromiso del Sprint.

---
## 📄 Licencia

Este proyecto está bajo una **Licencia de Uso Educativo**. Se permite su uso, copia y modificación exclusivamente para fines de aprendizaje y enseñanza académica. Queda **prohibido su uso comercial por terceros** sin autorización previa. Para más detalles, consulta el archivo [LICENSE](LICENSE).

---
*Desarrollado para entornos educativos de alto impacto en Gestión de Proyectos Ágiles.*
