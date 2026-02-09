# 🎯 PROMPT PROFESIONAL - SIMULADOR DE COSTOS DE DESARROLLO WEB 3.0

---

## 📋 ESPECIFICACIONES DEL PROYECTO

Crea un **Simulador Interactivo de Estimación de Costos para Proyectos de Desarrollo de Software Web 3.0** con las siguientes características:

---

### 🎨 **TECNOLOGÍAS Y RESTRICCIONES**
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript Vanilla (ES6+)
- **Sin frameworks**: No usar React, Vue, Angular
- **Sin dependencias externas**: Todo debe ser código nativo
- **Gráficos**: Implementar con Canvas API o SVG (sin librerías)
- **Responsive**: Mobile-first design
- **Navegadores**: Compatibilidad con Chrome, Firefox, Safari, Edge

---

### 🏗️ **ARQUITECTURA DE LA APLICACIÓN**

#### **Estructura de Archivos:**
```
software-cost-simulator/
├── index.html
├── css/
│   ├── main.css
│   ├── wizard.css
│   ├── dashboard.css
│   ├── charts.css
│   └── animations.css
├── js/
│   ├── app.js (inicialización)
│   ├── wizard.js (setup interactivo)
│   ├── calculator.js (lógica de cálculos)
│   ├── dashboard.js (panel principal)
│   ├── charts.js (visualizaciones)
│   ├── events.js (simulación de eventos)
│   ├── export.js (generación de reportes)
│   └── data.js (catálogos y constantes)
├── assets/
│   └── icons/ (SVG icons en código)
└── README.md
```

---

### 🎯 **FUNCIONALIDADES PRINCIPALES**

#### **1. WIZARD DE CONFIGURACIÓN (Paso a Paso)**

**Paso 1: Tipo de Proyecto Web 3.0**
- Opciones con cards animadas:
  - 🔷 DeFi (Decentralized Finance)
  - 🎨 NFT Marketplace
  - 🏛️ DAO (Decentralized Autonomous Organization)
  - 🎮 Metaverse/GameFi
  - 🌐 DApp Genérica
  - 🔗 Cross-chain Bridge
  - 💎 Token Launch Platform
- Cada opción debe mostrar: descripción breve, complejidad, tiempo estimado base
- Aplicar multiplicadores de costo según complejidad

**Paso 2: Alcance del Proyecto**
- 🚀 MVP (Minimum Viable Product): 1-2 meses
- 📦 Full Product: 3-6 meses
- 🏢 Enterprise Solution: 6-12+ meses
- Mostrar features incluidas en cada nivel

**Paso 3: Team Building**
- Lista interactiva de roles con checkbox:
  - Product Owner ($80-120/hr) - Requerido
  - Scrum Master ($70-100/hr) - Opcional
  - Frontend Developer ($60-90/hr) - Requerido
  - Backend Developer ($65-95/hr) - Requerido
  - Smart Contract Developer ($100-150/hr) - Requerido para Web 3.0
  - Blockchain Architect ($120-180/hr) - Opcional
  - UI/UX Designer ($55-85/hr) - Requerido
  - QA Tester ($45-70/hr) - Requerido
  - DevOps Engineer ($75-110/hr) - Opcional
  - Security Auditor ($90-140/hr) - Recomendado
- Para cada rol seleccionado:
  - Slider para ajustar tarifa horaria (dentro del rango)
  - Selector de dedicación: Full-time (40h/sem), Part-time (20h/sem), Consultant (10h/sem)
  - Cálculo automático de costo mensual

**Paso 4: Configuración de Sprints**
- Duración de cada sprint: 1, 2, 3 o 4 semanas
- Número total de sprints: 2-24
- Días laborables por semana: 5 o 6
- Horas diarias de trabajo: 6, 8 o 10
- Visualización de timeline del proyecto

**Paso 5: Infraestructura Web 3.0**
- Selección de servicios con precios reales:
  
  **Blockchain Nodes:**
  - Alchemy (Free tier, $49/mes, $199/mes, Custom)
  - Infura (Free tier, $50/mes, $225/mes, Custom)
  - QuickNode ($9-$299/mes)
  - Nodo propio ($500-2000 setup + $200-800/mes)
  
  **Storage Descentralizado:**
  - IPFS (Free - Pinata $20-100/mes)
  - Arweave (Pay per GB: $10-20 per GB)
  - Filecoin ($5-50/mes estimado)
  
  **Estimación de Gas Fees:**
  - Ethereum Mainnet ($1000-5000 por deploy)
  - Polygon ($10-50 por deploy)
  - Solana ($5-20 por deploy)
  - Árbitrum/Optimism ($50-200 por deploy)
  - Calculadora interactiva basada en número de contratos
  
  **Auditorías de Seguridad:**
  - Auto-audit tools (Free - Mythril, Slither)
  - Audit básico ($5,000-15,000)
  - Audit completo ($15,000-50,000)
  - Audit premium ($50,000-200,000)

**Paso 6: Costos Adicionales**
- Herramientas de desarrollo:
  - GitHub Team ($4/usuario/mes)
  - Figma Professional ($12/usuario/mes)
  - Testing tools ($50-200/mes)
  - CI/CD ($0-100/mes)
  
- Marketing y Comunidad:
  - Website/Landing page ($2,000-10,000)
  - Community management ($1,500-5,000/mes)
  - Marketing pre-launch ($5,000-50,000)
  - PR y partnerships ($10,000-100,000)
  
- Contingencia:
  - 10% (conservador)
  - 15% (recomendado)
  - 20% (agresivo)
  - 25% (muy conservador)

---

#### **2. DASHBOARD PRINCIPAL**

**Layout:**
```
┌─────────────────────────────────────────────────┐
│  🎯 Proyecto: [Nombre]    Sprint: [X/Y]        │
├─────────────────────────────────────────────────┤
│  ┌───────────── PRESUPUESTO ─────────────┐     │
│  │ Total: $XXX,XXX                        │     │
│  │ [████████████░░░░░] 75% usado          │     │
│  │ Gastado: $XXX,XXX | Restante: $XX,XXX  │     │
│  └────────────────────────────────────────┘     │
├─────────────────────────────────────────────────┤
│  ┌─ SPRINT ACTUAL ─┐  ┌─ METRICAS ────┐       │
│  │ Sprint 3 de 8    │  │ Velocity: 42   │       │
│  │ ⏱️ 7 días rest.  │  │ Burn rate: OK  │       │
│  │ ┌──────────────┐ │  │ Team: 6 devs   │       │
│  │ │ ████░░░░     │ │  │ Risk: 🟡 Med   │       │
│  │ └──────────────┘ │  └────────────────┘       │
│  │  45% completo    │                           │
│  └──────────────────┘                           │
├─────────────────────────────────────────────────┤
│         📊 BURN-DOWN CHART                      │
│  ┌──────────────────────────────────────┐      │
│  │     (gráfico de línea interactivo)    │      │
│  └──────────────────────────────────────┘      │
├─────────────────────────────────────────────────┤
│  🔥 BREAKDOWN DE COSTOS (gráfico circular)     │
│  ┌──────────────────────────────────────┐      │
│  │  Personal: 60% | Infra: 25% | Otro   │      │
│  └──────────────────────────────────────┘      │
└─────────────────────────────────────────────────┘
```

**Métricas en Tiempo Real:**
- Costo por sprint
- Costo por historia de usuario (si aplica)
- Costo por desarrollador
- Progreso vs presupuesto
- Eficiencia del equipo
- Estimación de fecha de finalización
- Alertas de riesgo presupuestario

**Visualizaciones Interactivas:**
1. **Burn-down Chart**: Línea de presupuesto ideal vs real
2. **Gráfico Circular**: Distribución de costos por categoría
3. **Gráfico de Barras**: Costo por sprint
4. **Timeline**: Vista de sprints con hitos
5. **Team Velocity**: Progreso del equipo a lo largo del tiempo

---

#### **3. SIMULACIÓN DE EVENTOS**

Implementar sistema de "eventos aleatorios" que simulan situaciones reales:

**Eventos Positivos (20% probabilidad por sprint):**
- 🎉 "El equipo encontró una librería que ahorra 40 horas" (-$2,400)
- 🚀 "Audit encontró 0 vulnerabilidades críticas" (-$5,000 de re-audit)
- ⚡ "Optimización reduce gas fees en 30%" (-15% de costo de deployment)
- 🎨 "Reutilización de componentes UI ahorra tiempo" (-20 horas)

**Eventos Negativos (30% probabilidad por sprint):**
- 🐛 "Bug crítico encontrado antes de producción" (+40 horas QA)
- 🔒 "Audit encontró vulnerabilidad alta" (+$10,000 + 1 semana)
- 📋 "Cliente solicita cambio de alcance" (+80 horas)
- 🔥 "Actualización de Solidity requiere refactor" (+60 horas)
- 💸 "Incremento de gas fees en la red" (+25% de deployment costs)

**Eventos Neutros/Educativos (10% probabilidad):**
- 📚 "Lección aprendida sobre arquitectura de contratos"
- 💡 "Tip: Considera usar proxy patterns para upgradability"
- 🎯 "Recordatorio: Testing coverage debe ser >80%"

**Mecánica:**
- Los eventos aparecen en modals animados
- El estudiante debe tomar decisiones:
  - ¿Aceptar el cambio y ajustar presupuesto?
  - ¿Negociar con el cliente?
  - ¿Reducir scope en otra área?
- Impacto inmediato en dashboard

---

#### **4. MÓDULO DE HISTORIAS DE USUARIO (Opcional/Avanzado)**

- Crear backlog de historias
- Asignar story points (Fibonacci: 1,2,3,5,8,13,21)
- Drag & drop para priorización
- Cálculo automático de costo por historia
- Asignación a sprints
- Tracking de progreso

---

#### **5. SISTEMA DE GAMIFICACIÓN**

**Logros Desbloqueables:**
- 🏆 "Presupuesto Maestro": Completar proyecto dentro del presupuesto
- ⚡ "Velocity Hero": Mantener alta velocity 3 sprints consecutivos
- 💎 "Web3 Expert": Completar proyecto DeFi o DAO
- 🎯 "Estimador Preciso": Margen de error <5% en estimación final
- 🛡️ "Security First": Incluir audit de seguridad desde el inicio
- 📊 "Data Driven": Revisar métricas en cada sprint

**Sistema de Puntos:**
- Puntos por completar sprints
- Bonus por eficiencia
- Penalizaciones por sobrepasar presupuesto
- Ranking local (guardado en localStorage)

**Efectos Visuales:**
- Confetti animation al completar sprint exitoso
- Efectos de partículas al desbloquear logros
- Progress bars animadas
- Transiciones suaves entre vistas
- Hover effects en todos los elementos interactivos

---

#### **6. SISTEMA DE EXPORTACIÓN**

**Formato PDF (Generado con HTML/CSS y jsPDF-like logic):**
```
====================================
  REPORTE DE ESTIMACIÓN DE COSTOS
====================================

Proyecto: [Nombre]
Tipo: DeFi Platform
Alcance: Full Product
Fecha: [DD/MM/YYYY]

--- RESUMEN EJECUTIVO ---
Costo Total: $XXX,XXX
Duración: X meses (X sprints)
Equipo: X personas

--- BREAKDOWN DETALLADO ---
Personal:
  - Frontend Developer: $XX,XXX
  - Backend Developer: $XX,XXX
  - Smart Contract Dev: $XX,XXX
  [...]

Infraestructura:
  - Alchemy Nodes: $XXX/mes
  - IPFS Storage: $XXX
  - Gas Fees: $X,XXX
  [...]

--- CRONOGRAMA ---
Sprint 1-2: Setup & Architecture
Sprint 3-4: Core Development
[...]

--- MÉTRICAS ---
Velocity promedio: XX points
Burn rate: $X,XXX/sprint
Eficiencia: XX%
```

**Formato CSV:**
- Tabla con breakdown de costos
- Importable en Excel/Google Sheets

**Formato JSON:**
- Exportar configuración completa
- Permitir importar proyectos guardados

---

### 🎨 **DISEÑO VISUAL**

#### **Paleta de Colores (Dark Mode Web 3.0):**
```css
--bg-primary: #0a0e27;
--bg-secondary: #131740;
--bg-card: #1a1f3a;
--accent-primary: #6366f1; /* Indigo */
--accent-secondary: #8b5cf6; /* Purple */
--accent-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
--text-primary: #f8fafc;
--text-secondary: #94a3b8;
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--shadow: rgba(99, 102, 241, 0.2);
```

#### **Tipografía:**
```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'Fira Code', 'Courier New', monospace;
```

#### **Efectos Visuales:**
- **Glassmorphism** en cards principales:
  ```css
  background: rgba(26, 31, 58, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  ```

- **Animaciones suaves**:
  - Fade in/out: 300ms ease
  - Slide transitions: 400ms cubic-bezier
  - Hover effects: 200ms ease
  - Progress bars: 1s ease-out

- **Micro-interacciones**:
  - Botones con efecto ripple
  - Cards con hover lift (transform: translateY(-4px))
  - Input focus con glow effect
  - Toggle switches animados

#### **Responsive Breakpoints:**
```css
--mobile: 320px;
--tablet: 768px;
--desktop: 1024px;
--wide: 1440px;
```

---

### ⚙️ **FUNCIONALIDADES TÉCNICAS**

#### **LocalStorage:**
- Guardar proyectos en progreso
- Histórico de simulaciones
- Logros desbloqueados
- Configuraciones de usuario

#### **Validaciones:**
- Validar que al menos roles mínimos estén seleccionados
- Presupuesto mínimo viable por tipo de proyecto
- Número de sprints coherente con alcance
- Alertas de configuraciones riesgosas

#### **Cálculos Precisos:**
```javascript
// Ejemplo de estructura de cálculo
costoTotal = 
  costoPersonal +
  costoInfraestructura +
  costoHerramientas +
  costoMarketing +
  gasFeesEstimados +
  auditorias +
  contingencia;

costoPersonal = Σ(tarifa/hora × horas/sprint × num_sprints) por cada rol;
```

#### **Optimización:**
- Lazy loading de secciones
- Debouncing en inputs con cálculos
- Caching de resultados intermedios
- Minimizar reflows/repaints

---

### 📱 **EXPERIENCIA DE USUARIO**

#### **Flujo Principal:**
1. Landing page explicativa → "Comenzar Simulación"
2. Wizard de 6 pasos con progress bar
3. Revisión de configuración (modal de confirmación)
4. Dashboard principal con animación de entrada
5. Navegación tabs: Dashboard | Sprints | Team | Reports
6. Eventos en tiempo real (si modo simulación activo)
7. Exportación de reporte final

#### **Accesibilidad:**
- Contraste AAA en textos
- Labels en todos los inputs
- Navegación por teclado
- ARIA labels en elementos interactivos
- Textos alternativos en iconos

#### **Feedback Visual:**
- Loading spinners en cálculos complejos
- Toast notifications para acciones
- Validación inline en formularios
- Confirmaciones antes de acciones destructivas

---

### 📚 **COMPONENTES REUTILIZABLES**

Crear componentes modulares en JavaScript vanilla:

```javascript
// Ejemplos de componentes
- Card({ title, content, icon, color })
- ProgressBar({ current, total, color, animated })
- Chart({ type, data, options })
- Modal({ title, content, actions })
- Toast({ message, type, duration })
- Button({ label, icon, variant, onClick })
- Input({ label, type, value, onChange, validation })
- Select({ label, options, value, onChange })
- Slider({ min, max, value, step, onChange })
- Badge({ text, color, icon })
```

---

### 🔬 **CASOS DE USO EDUCATIVOS**

El simulador debe ayudar a los estudiantes a:

1. ✅ Entender la estructura de costos real de un proyecto Web 3.0
2. ✅ Aprender a estimar tiempos y recursos
3. ✅ Comprender el impacto de decisiones técnicas en el presupuesto
4. ✅ Conocer los costos específicos de infraestructura blockchain
5. ✅ Practicar planificación de sprints
6. ✅ Simular gestión de riesgos
7. ✅ Generar reportes profesionales

---

### 📦 **ENTREGABLES**

1. ✅ Código fuente completamente funcional
2. ✅ README.md con:
   - Instrucciones de uso
   - Explicación de cálculos
   - Guía pedagógica para profesores
3. ✅ Comentarios en código explicando lógica compleja
4. ✅ Datos realistas pre-cargados
5. ✅ Responsive en todos los dispositivos
6. ✅ Sin errores de consola
7. ✅ Performance optimizado (<3s load time)

---

### 🎯 **CRITERIOS DE ÉXITO**

- [x] Interfaz visualmente impactante y moderna
- [x] Cálculos precisos y realistas
- [x] Experiencia de usuario fluida e intuitiva
- [x] Gamificación engage y educativa
- [x] Exportación de reportes profesionales
- [x] Código limpio, comentado y mantenible
- [x] 100% JavaScript vanilla (sin frameworks)
- [x] Totalmente funcional sin conexión a internet

---

## 📍 UBICACIÓN DEL PROYECTO

**Directorio:** `/home/josealfredo/software-cost-simulator/`

---

## 📅 FECHA DE CREACIÓN

**Fecha:** 2026-02-04

---

## 👨‍🏫 CONTEXTO EDUCATIVO

Este simulador está diseñado para estudiantes de ingeniería de software que trabajan con metodologías ágiles (Sprints) y proyectos Web 3.0. El objetivo es proporcionar una herramienta práctica y realista para aprender estimación de costos, planificación de recursos y gestión de proyectos blockchain.
