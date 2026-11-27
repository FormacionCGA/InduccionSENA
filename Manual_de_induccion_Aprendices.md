# Manual de inducción Aprendices

**Servicio Nacional de Aprendizaje · SENA (Colombia)**  
**Modalidad de referencia:** Inducción Institucional (Competencia `240201530`)  
**Archivo fuente en la raíz del proyecto:** `/Manual_de_induccion_Aprendices.md` (versión web interactiva: `/Manual_de_induccion_Aprendices.html`)

> **Datos territoriales y de cohorte:**
> - **Regional:** `[PENDIENTE POR COMPLETAR: seleccionar en el menú flotante territorial o diligenciar la Regional]`
> - **Centro de Formación:** `[PENDIENTE POR COMPLETAR: seleccionar Centro de Formación / Sede en el menú flotante]`
> - **Programa de Formación / Ficha:** `[PENDIENTE POR COMPLETAR: ingresar código de ficha habilitado por el Instructor]`
> - **Instructor Líder de Inducción:** `[PENDIENTE POR COMPLETAR: asignar desde el Panel de Fichas]`

---

## 1. Bienvenida e Identidad Institucional

Bienvenido al **Servicio Nacional de Aprendizaje (SENA)**. Este manual te acompaña paso a paso durante la semana de inducción en el aplicativo **Inducción SENA**, bajo la metodología de **Formación Profesional Integral (FPI)** y el enfoque por competencias.

En el módulo **`01. Identidad SENA`** (`src/components/IdentityModule.tsx`) explorarás:

1. **Símbolos Institucionales (`Símbolos`):**
   - **Logosímbolo del SENA:** representa al *Aprendiz* en el centro del trazo como protagonista de su proyecto de vida, proyectado hacia un horizonte de progreso. Incluye vistas `Oficial`, `Negativo` y `Planimetría` (Manual de Identidad Visual SENA 2024, pág. 14).
   - **Escudo del SENA:** integra el **piñón** (sector industria), el **caduceo** (comercio y servicios) y el **café** (sector primario y agropecuario).
   - **Bandera Institucional:** fondo blanco que simboliza paz, transparencia ética y libertad de pensamiento.
2. **Himno del SENA (`Himno`):** lectura reflexiva del **Coro** y las **cuatro estrofas** (letra de Luis Alfredo Sarmiento y música de Daniel Marles) y acceso al video oficial en YouTube (`https://www.youtube.com/watch?v=PvwEJWhSjYE`).
3. **Valores del Código de Integridad SENA 2024 (`Valores`):** *Honestidad, Respeto, Compromiso, Diligencia, Justicia, Solidaridad y Lealtad*, aplicados a la convivencia en el *Ambiente de Aprendizaje*.
4. **Historia SENA (`Historia`):** hitos desde la fundación por Decreto Ley 118 de 1957 y la Ley 119 de 1994 hasta el Acuerdo 0009 de 2024, la Resolución 1825 de 2024, la Resolución 1-00459 de 2025, el Protocolo `GTH-PR-007 V03` (2025) y el Acuerdo 002 de 2026.

---

## 2. Dinámica de la Formación Profesional Integral (FPI)

En el SENA la formación se estructura por **competencias** y articula el saber, el hacer y el ser:

- **Competencia:** capacidad integral para desempeñarse en contextos productivos y sociales (para la inducción, referente curricular `240201530` en la guía `GFPI-F-135 V02`).
- **Resultados de Aprendizaje (RAP):** logros específicos que debes alcanzar durante la formación.
- **Actividades de Aprendizaje:** acciones formativas diseñadas por tu *Instructor* en la Guía de Aprendizaje.
- **Evidencias de Aprendizaje:** pruebas de **Conocimiento** (cuestionarios, sustentaciones), **Desempeño** (observación directa en práctica o simulación) y **Producto** (entregables digitales o físicos en **Zajuna**).
- **Juicio Evaluativo:** valoración cualitativa expresada únicamente como **`APROBADO`** o **`NO APROBADO`** (Art. 36º del Acuerdo 0009 de 2024).
- **Etapa Lectiva:** periodo de formación orientado en el *Centro de Formación* y en el LMS **Zajuna**.
- **Etapa Productiva:** periodo práctico obligatorio en contextos reales de trabajo mediante las alternativas del Art. 26º literal b) del Acuerdo 0009 de 2024: contrato de aprendizaje, contrato de vínculo formativo, proyecto productivo, vínculo laboral, monitoría y prácticas en economía popular y/o campesina.

---

## 3. Acceso Inicial al Aplicativo: Aprendiz vs. Invitado

Al ingresar a la página inicial (`src/App.tsx`), el selector **`Acceso Inicial`** te permite elegir entre dos modalidades:

| Modalidad | Función | Diferencias clave |
| :--- | :--- | :--- |
| **Ingreso como Aprendiz** | Inducción completa y certificable | Valida tu **código de ficha** en Firestore, registra tus nombres completos y documento, desbloquea secuencialmente los **4 niveles** y habilita el **Certificado de Aprobación** al obtener **≥ 75%**. |
| **Ingreso como Invitado** | Revisión libre de toda la aplicación | Permite explorar todos los módulos y desbloquear los 4 niveles de evaluación sin código de ficha ni completar el proceso oficial. **No guarda historial ni emite certificado.** |

> Puedes alternar entre ambos modos desde la barra de estado superior mediante el botón **`Cambiar a Modo Invitado`** / **`Cambiar a Modo Aprendiz`**.

---

## 4. Selección Territorial (Regional y Centro de Formación)

En la esquina inferior derecha se ubica el **Menú Flotante Territorial** (`src/components/RegionalCenterFloatingMenu.tsx`):
1. Pulsa **`1. Regional (34)`** y selecciona tu Regional (1 Dirección General + 33 Regionales).
2. Pulsa **`2. Centro / Sede (244)`** y elige tu *Centro de Formación* o sede.
3. Tu selección se conserva en el navegador y personaliza los formatos `GFPI-F-135 V02`, el informe de resultados y el Certificado de Aprobación.

---

## 5. Derechos, Deberes, Bienestar al Aprendiz y Debido Proceso

En el módulo **`02. Reglamento del Aprendiz`** (`src/components/RegulationModule.tsx`) encuentras:

- **Ejes y Casos Prácticos:**
  - **Derechos (Art. 5º y Protocolo `GTH-PR-007 V03`):** formación gratuita, ajustes razonables, enfoque diferencial, activación de ruta contra violencias basadas en género y acoso sexual (medidas de protección en 5 días hábiles), conocimiento de resultados en 8 días hábiles, revisión en **2 días hábiles** y segundo evaluador ante Coordinación Académica (Art. 38º).
  - **Deberes (Art. 8º y Formato `GFPI-F-015 V.3`):** suscribir los 9 compromisos de matrícula, portar identificación y **Elementos de Protección Personal (EPP)** en prácticas de riesgo, justificar inasistencias programadas con **1 día** de anticipación o fortuitas dentro de los **5 días hábiles siguientes** (Art. 28º), y evitar causales de deserción (3 días continuos o 5 discontinuos en presencial; 20 días sin ingresar a **Zajuna** o 3 citaciones seguidas en virtual, Art. 30º).
  - **Prohibiciones (Art. 9º):** cero plagio, suplantación, documentos falsos, alcohol o SPA, armas, ciberacoso o discriminación.
  - **Bienestar al Aprendiz:** acompañamiento psicosocial, apoyos y orientación para la permanencia en el *Centro de Formación* (Resolución 1-00459 de 2025).
- **Ruta del Debido Proceso (5 etapas):** informe e indagación preliminar, citación formal (3 días hábiles), sesión del **Comité de Evaluación y Seguimiento** conforme al **Acuerdo 002 de 2026** (representante de aprendices con voz y voto; vocero de ficha con voz y sin voto), acto administrativo motivado de Subdirección (máx. 15 días hábiles) y recursos de reposición y apelación.
- **Instrumentos y Crucigrama (`src/components/InductionInstrumentsModule.tsx`):** listas de chequeo diligenciables e imprimibles (`GFPI-F-135 V02` de Conocimiento, Desempeño y Producto) y Crucigrama `AA3-EV01` de apropiación conceptual.

---

## 6. Pasos para Completar la Inducción y Obtener tu Certificado

1. **Paso 01 · Contextualizar (`Identidad`):** recorre Símbolos, Himno, Valores del Código de Integridad e Historia.
2. **Paso 02 · Analizar (`Reglamento`):** resuelve los 7 casos prácticos, revisa la Ruta del Debido Proceso, practica con el Crucigrama `AA3-EV01` y consulta los documentos oficiales.
3. **Paso 03 · Sensibilizar (`En Vivo`):** únete con tu ficha a la sala asignada por tu *Instructor* (por defecto `SENA01` o parámetro `?sala=CODIGO`), vota en los dilemas éticos y publica tu compromiso en el muro colaborativo.
4. **Paso 04 · Evaluar (`Evaluación`):**
   - Ingresa en **Modo Aprendiz** con tu **nombre completo**, **documento de identificación** y **código de ficha** validado.
   - Supera secuencialmente los **4 niveles** (12 casos situacionales): *Nivel 01 Identidad*, *Nivel 02 Derechos y Deberes*, *Nivel 03 Convivencia y Debido Proceso* y *Nivel 04 Etapa Productiva*.
   - Al completar los 4 niveles con un puntaje igual o superior al **75%**, se habilita en pantalla el enlace **`Abrir Certificado de Aprobación`** (`#certificado-aprobacion`), generado dinámicamente con los logos y colores del Manual de Identidad Visual SENA 2024, tus nombres completos, número de documento, fecha del día de aprobación, ficha, programa y puntaje.
   - `[PENDIENTE POR COMPLETAR: La firma oficial de Coordinación Académica o Subdirección de Centro y la plantilla institucional oficial del Centro de Formación se aplican al formalizar el registro académico en SOFÍA Plus.]`

---

## 7. Ecosistema Digital y Enlaces Oficiales Verificados

- **Portal Institucional SENA:** https://www.sena.edu.co/
- **LMS Zajuna (Ambiente Virtual de Aprendizaje):** https://zajuna.sena.edu.co/
- **Portal SOFÍA Plus:** https://portal.senasofiaplus.edu.co/
- **Betowa · Oferta Educativa SENA:** https://betowa.sena.edu.co/oferta
- **Normograma SENA:** https://normograma.sena.edu.co/
- **Sistema CompromISO (SIGA):** https://compromiso.sena.edu.co/
- **Sistema de Bibliotecas SENA:** https://biblioteca.sena.edu.co/
- **Agencia Pública de Empleo (APE):** https://agenciapublicadeempleo.sena.edu.co/
- **Himno Oficial del SENA (YouTube):** https://www.youtube.com/watch?v=PvwEJWhSjYE
- **Video de Inducción para Aprendices SENA (YouTube):** https://www.youtube.com/watch?v=CUklUlB-LbM
- **Documentos normativos locales en el proyecto (`/assets/aistudio/`):** Acuerdo 002 de 2026, Acuerdo 0009 de 2024, Protocolo `GTH-PR-007 V03` (2025), Formato `GFPI-F-015 V.3`, Guía `GFPI-F-135 V02`, Código de Integridad 2024, Resolución 1-00459 de 2025, Manual de Identidad Visual 2024, Instructivo Zajuna, Manual LMS Aprendiz y Directorio Nacional de Regionales y Centros.
- `[REVISAR / COMPLETAR: Verificar con tu Instructor el enlace o código de sala específico de tu ficha en Zajuna y la fecha límite de carga de evidencias de la semana de inducción.]`
