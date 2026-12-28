# Chaparrón: documento de diseño detallado (DDD)

Web corporativa de una startup ficticia que usa blockchain para ofrecer un seguro de lluvia a eventos al aire libre. Práctica 2 de Fundamentos, Universidad Francisco de Vitoria.

- **Web:** `[RELLENAR: https://usuario.github.io/nombre-repositorio/]`
- **Repositorio:** `[RELLENAR]`

## Descripción de la startup

Chaparrón asegura bodas, conciertos, verbenas y terrazas contra la lluvia. El cliente elige un límite en milímetros. Si la lluvia medida lo supera, un contrato inteligente ordena el pago sin que nadie tenga que valorar los daños.

## Mapa de navegación

![Mapa de navegación](images/sitemap.svg)

El menú y el pie son iguales en todas las páginas. Los perfiles se abren desde el organigrama.

## 1. Diseño del producto

**Relación con la Práctica 1.** En el trabajo sobre blockchain estudiamos los contratos inteligentes, los oráculos y los seguros paramétricos. Chaparrón une los tres en un caso cotidiano.

**Problema.** Quien organiza un evento al aire libre paga por adelantado y puede perder ese dinero si llueve. En un seguro tradicional hay que demostrar los daños y esperar una valoración.

**Necesidades del usuario.** Saber de antemano cuándo cobrará, evitar trámites y entender lo que contrata.

**Propuesta de valor.** Una sola condición, medible y pública: si llueve más de lo acordado, se paga la cantidad pactada.

**Por qué blockchain.** El cliente y la aseguradora tienen intereses opuestos. Un contrato inteligente permite que ambos comprueben las reglas y que ninguno las cambie por su cuenta.

**Cómo se demuestra en la web.** La página Blockchain contiene una cadena de tres bloques con hashes SHA-256 reales: la póliza, el dato del oráculo y la orden de pago. Al cambiar un texto, su hash deja de coincidir y fallan ese bloque y los siguientes.

**Limitaciones.** Puede llover en el evento y no en la estación (riesgo de base), el resultado depende de que el oráculo dé un dato correcto y un seguro real exigiría una entidad autorizada.

**Modelo de negocio.** Pago por evento o cuota de temporada. Precio de la demostración:

`precio = dinero asegurado × probabilidad de superar el límite × 1,25`

El 25 % cubre los gastos y el beneficio. Hay un precio mínimo de 20 €.

## 2. Criterios de asignación de roles

| Rol | Persona | Habilidades e intereses que lo justifican | Responsabilidades |
|---|---|---|---|
| CEO y COO | Adrián Alonso | Liderazgo, organización y visión global del proyecto. Interés por la gestión de equipos y la planificación operativa. | Mapa web, empresa, equipo y entrega |
| CTO | Alejandro Martín | Conocimientos técnicos de desarrollo web, Git/GitHub y despliegue en GitHub Pages. Interés por la arquitectura del código y el control de versiones. | Repositorio, contacto, página de blockchain y publicación |
| CPO y CFO | Eduardo Andrés Torres Santiso | Interés por la tecnología blockchain y su aplicación a la industria. Curiosidad por el diseño de productos digitales y la planificación financiera. Persona abierta y con ganas de aprender. | Producto, blog, preguntas frecuentes e información legal |
| CMO y UX/UI Lead | Iker Corral | Creatividad, interés por el diseño visual, la experiencia de usuario y la comunicación de marca. | Portada, plantilla, estilos y socios |

## 3. Tecnologías utilizadas

- **HTML:** contenido y estructura de cada página, con etiquetas como `header`, `nav`, `main` y `footer`.
- **CSS:** una hoja global, `css/global.css`. Usa variables para los colores, `grid` y `flex` para colocar los elementos y una regla `@media` para el móvil.
- **JavaScript:** menú móvil, pluviómetro, calculadora, cadena de bloques y validación del formulario. Todo se ejecuta en el navegador.
- **Git y GitHub:** control de versiones y trabajo en equipo.
- **GitHub Pages:** publicación de la web.
- **Fuentes:** Gabarito y Atkinson Hyperlegible, guardadas en el repositorio.
- **Inteligencia artificial:** se ha usado Claude para generar la base del código y de los textos. `[RELLENAR: qué habéis cambiado, comprobado o hecho vosotros]`

**Principales aprendizajes:** `[RELLENAR: qué ha aprendido cada uno]`

### Decisiones técnicas

- **Sin frameworks:** el sitio es pequeño y así entendemos todo el código.
- **Rutas relativas:** la web se publica dentro de `/nombre-repositorio/`, así que una ruta como `/css/global.css` fallaría.
- **Blockchain simulada:** la práctica solo admite tecnologías del lado cliente. La simulación reproduce la regla del contrato con una condición `if` y el enlace entre bloques con SHA-256, mediante `crypto.subtle` del navegador.
- **Datos inventados:** las probabilidades de lluvia son ejemplos y la web lo indica.
- **Fuentes propias:** evitan depender de un servicio externo.

## 4. Selección de socios

| Empresa | Relación con el proyecto | Qué aportaría |
|---|---|---|
| [Etherisc](https://etherisc.com/) | Seguros paramétricos sobre blockchain | Base técnica para crear la póliza |
| [Chainlink](https://chain.link/) | Red de oráculos | Llevar el dato de lluvia al contrato |
| [Descartes Underwriting](https://www.descartesunderwriting.com/) | Seguros paramétricos para empresas | Experiencia en diseñar coberturas |
| [meteoblue](https://www.meteoblue.com/) | Datos meteorológicos | Históricos y mediciones |
| [Swiss Re](https://www.swissre.com/) | Reaseguro | Respaldo si llueve en muchos eventos a la vez |
| [Agroseguro](https://agroseguro.es/) | Gestión de seguros agrarios en España | Experiencia en asegurar daños causados por el tiempo |

Son empresas reales sin relación con este proyecto.

## 5. Descripción del trabajo realizado

`[RELLENAR: cómo os organizasteis, quién hizo cada tarea y qué pasos seguisteis]`

```text
├── index.html      Página principal
├── 404.html        Página de error
├── public/         Resto de páginas
├── css/            Estilos y fuentes
├── js/             Scripts
├── images/         Logo, sitemap y fotografías
├── README.md       Este documento
├── LICENSE         Licencia MIT
└── .gitignore      Archivos que Git no guarda
```

## 6. Problemas encontrados durante el desarrollo

`[RELLENAR con problemas reales: técnicos, de organización o de publicación]`

| Problema | Solución |
|---|---|
| `[RELLENAR]` | `[RELLENAR]` |

## 7. Conclusiones

`[RELLENAR: valoración del producto, de la colaboración, de las decisiones técnicas y de lo aprendido]`
