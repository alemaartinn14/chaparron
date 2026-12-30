
# Chaparrón: documento de diseño detallado (DDD)

Web corporativa de una startup ficticia que usa blockchain para ofrecer un seguro de lluvia a eventos al aire libre. Práctica 2 de Fundamentos, Universidad Francisco de Vitoria.

- **Web:** https://alemaartinn14.github.io/chaparron/
- **Repositorio:** https://github.com/alemaartinn14/chaparron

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

**Cómo se demuestra en la web.** La página Blockchain contiene una cadena de cuatro bloques con hashes SHA-256 reales: la póliza, el dato del oráculo, la orden de pago y el cobro del cliente. Al cambiar un texto, su hash deja de coincidir y fallan ese bloque y los siguientes.

**Limitaciones.** Puede llover en el evento y no en la estación (riesgo de base), el resultado depende de que el oráculo dé un dato correcto y un seguro real exigiría una entidad autorizada.

**Modelo de negocio.** Pago por evento o cuota de temporada. Precio de la demostración:

`precio = dinero asegurado × probabilidad de superar el límite × 1,25`

El 25 % cubre los gastos y el beneficio. Hay un precio mínimo de 20 €.

## 2. Criterios de asignación de roles

| Rol | Persona | Habilidades e intereses que lo justifican | Responsabilidades |
|---|---|---|---|
| CEO y COO | Adrián Alonso | Organización, compromiso, responsabilidad e interés por la planificación y coordinación del proyecto. | Empresa, organigrama, organización del equipo, documentación y coordinación de la entrega |
| CTO | Alejandro Martín | Conocimientos técnicos de desarrollo web, Git/GitHub y despliegue en GitHub Pages. Interés por la arquitectura del código y el control de versiones. | Repositorio, contacto, página de blockchain y publicación |
| CPO y CFO | Eduardo Andrés Torres Santiso | Interés por la tecnología blockchain y su aplicación a la industria. Curiosidad por el diseño de productos digitales y la planificación financiera. Persona abierta y con ganas de aprender. | Producto, blog, preguntas frecuentes e información legal |
| CMO y UX/UI Lead | Iker Corral | Creatividad, interés por el diseño visual, la experiencia de usuario y la comunicación de marca. | Portada, plantilla, estilos y socios |

### Justificación de la estructura organizativa

Al estar formado el equipo por cuatro integrantes, hemos agrupado los siete cargos profesionales según la relación existente entre sus funciones.

- **CEO y COO:** agrupan la dirección estratégica y la organización operativa del proyecto, facilitando la planificación y coordinación de las tareas.
- **CTO:** se centra en el desarrollo tecnológico, la arquitectura del proyecto y su publicación.
- **CPO y CFO:** relacionan las características del producto con su modelo de negocio y su viabilidad económica.
- **CMO y UX/UI Lead:** conectan la comunicación de la marca con el diseño y la experiencia de usuario.

Cada integrante dispone de una página personal donde se presentan sus estudios, habilidades, responsabilidades y aportaciones al proyecto.

## 3. Tecnologías utilizadas

- **HTML:** contenido y estructura de cada página, con etiquetas como `header`, `nav`, `main` y `footer`.
- **CSS:** una hoja global, `css/global.css`. Usa variables para los colores, `grid` y `flex` para colocar los elementos y una regla `@media` para el móvil.
- **JavaScript:** menú móvil, pluviómetro, calculadora, cadena de bloques y validación del formulario. Todo se ejecuta en el navegador.
- **Git y GitHub:** control de versiones y trabajo en equipo, desde la web de GitHub y con GitHub Desktop.
- **GitHub Pages:** publicación de la web.
- **Fuentes:** Gabarito y Atkinson Hyperlegible, guardadas en el repositorio.
- **Inteligencia artificial:** hemos usado Claude para generar la base del código y de los textos. También nos ha ayudado a resolver dudas, a preparar algunos cambios, como el teléfono del formulario y el cuarto bloque de la cadena, y a revisar los archivos. Después, cada integrante ha adaptado sus páginas; por ejemplo, la portada tiene ahora tarjetas y hay un socio más.
- **ChatGPT:** Adrián ha utilizado esta herramienta como apoyo para comprender HTML, desarrollar los contenidos de empresa y equipo, preparar su perfil personal y aprender a utilizar GitHub Desktop. También ha servido de ayuda para resolver dudas y preparar la documentación.

**Principales aprendizajes:**

- **Alejandro Martín:** he aprendido cómo se cambia una página web de principio a fin: editar el código, comprobarlo en el navegador, guardarlo con un commit y subirlo para que se publique. Lo que más me ha costado ha sido manejar los menús de GitHub Desktop, que me han parecido complejos.

- **Adrián Alonso:** antes de comenzar esta práctica tenía conocimientos básicos de programación en C, pero poca experiencia en desarrollo web. Durante el proyecto he aprendido a utilizar Visual Studio Code, modificar archivos HTML, incorporar imágenes y comprender cómo se relacionan las diferentes páginas de una web. También he aprendido a clonar un repositorio, actualizarlo mediante fetch y pull, realizar commits y subir los cambios con push. Lo que más me ha costado ha sido entender cómo funciona GitHub cuando varias personas modifican el mismo proyecto. Esta práctica me ha permitido mejorar mis conocimientos técnicos y comprender la importancia de la organización y la coordinación en un trabajo en equipo.

- **Eduardo Andrés Torres Santiso:** He aprendido a trasladar una idea de negocio a una página web funcional, definiendo planes de precios y un modelo financiero coherente.También he entendido cómo la tecnología blockchain y los contratos inteligentes permiten automatizar acuerdos sin intermediarios.

- **Iker Corral:** al principio de esta práctica ya tenía una base de programación y desarrollo web por mis estudios de DAM y DAW, sobre todo en Java. Al hacer el proyecto he mejorado mi manejo de HTML y CSS, modificando la portada para mostrar los tipos de cliente en tarjetas que se adaptan al ordenador y al móvil. También he reforzado el uso de GitHub, editando los archivos desde la web, subiendo imágenes y registrando cada cambio con un commit.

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

### Organización del equipo

Para desarrollar Chaparrón, hemos distribuido las responsabilidades entre los cuatro integrantes según los roles profesionales asignados.

El proyecto comenzó con la creación de una estructura inicial de archivos y carpetas, un mapa de navegación y una primera versión de la web. A partir de esta base, cada integrante ha trabajado sobre los apartados correspondientes a su función.

Hemos utilizado un repositorio compartido de GitHub para centralizar el código y registrar las aportaciones individuales. Antes de modificar los archivos, actualizamos nuestras copias locales para incorporar los cambios realizados por los compañeros.

### Distribución de tareas

| Integrante | Tareas asignadas |
|---|---|
| Adrián Alonso | Presentación de la empresa, misión, visión, valores, objetivos, organigrama, responsabilidades, perfil personal, documentación y coordinación de la entrega. |
| Alejandro Martín | Creación y configuración del repositorio, arquitectura técnica, formulario de contacto, demostración de blockchain y publicación de la web. |
| Eduardo Andrés Torres Santiso | Definición del producto, modelo de negocio, contenidos del blog, preguntas frecuentes e información legal. |
| Iker Corral | Diseño visual, página principal, estilos, experiencia de usuario y selección de socios. |

### Fases del desarrollo

1. Definición de la idea empresarial y su relación con blockchain.
2. Asignación de roles y responsabilidades.
3. Creación de la estructura del repositorio y del mapa de navegación.
4. Desarrollo de una primera versión de la página web.
5. Desarrollo y mejora de los apartados asignados a cada integrante.
6. Incorporación de los perfiles personales y fotografías reales.
7. Elaboración de la documentación del proyecto.
8. Revisión final del funcionamiento y preparación de la entrega.

### Aportaciones individuales de Adrián Alonso

Como CEO y COO, he realizado las siguientes contribuciones:

- **Presentación de la empresa (26/12/2026):** ampliación de `public/startup.html`, incorporando la propuesta de valor, los clientes potenciales, la misión, la visión, los valores y los objetivos estratégicos.

- **Organigrama y responsabilidades (26/12/2026):** ampliación de `public/equipo.html`, explicando las funciones de los integrantes, la justificación de los cargos y la metodología de trabajo.

- **Actualización del equipo (28/12/2026):** incorporación de Eduardo Torres e Iker Corral al organigrama y a los apartados de responsabilidades.

- **Perfil personal (28/12/2026):** desarrollo de `public/perfil1.html`, incorporando mi biografía, formación, conocimientos, habilidades, responsabilidades y enlace a GitHub, junto con mi fotografía real en `images/perfil1.jpg`.

- **Documentación (29/12/2026):** ampliación del Documento de Diseño Detallado en `README.md`, incluyendo la organización del equipo, la justificación de los roles, mis aportaciones y aprendizajes.

Durante el desarrollo he utilizado Visual Studio Code para editar los archivos, Google Chrome para comprobar los resultados y GitHub Desktop para registrar y publicar mis contribuciones.

### Estructura del repositorio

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

| Problema | Solución |
|---|---|
| La foto de un perfil estaba en PDF, un formato que no sirve para mostrarla como imagen en la web. | La convertimos a JPG y la recortamos. |
| Un commit borró la foto en lugar de sustituirla. | Lo vimos al revisar el historial en GitHub, volvimos a añadirla y comprobamos que se había subido. |
| Al pegar el código del teléfono en el formulario quedaron etiquetas mal cerradas. | Lo detectamos al revisar el archivo y lo corregimos antes de subirlo. |
| El repositorio estaba en una carpeta de iCloud, que puede dar problemas con Git. Al clonarlo en otra, falló la primera vez. | Repetimos la clonación en una carpeta local. |
| GitHub Desktop no podía conectar con GitHub y faltaban 15 commits del equipo. | Recuperamos la conexión e hicimos pull antes de seguir editando. |
| Al intentar subir el perfil de Adrián, GitHub Desktop mostró el aviso "Newer commits on remote" porque otros integrantes habían publicado cambios. | Realizamos fetch y pull para actualizar el repositorio antes de volver a realizar el push. |
| Los cambios de la página de empresa no aparecían inmediatamente en la web publicada. | Esperamos a que GitHub Pages terminara el despliegue y actualizamos la página en el navegador. |

## 7. Conclusiones

El desarrollo de Chaparrón nos ha permitido transformar los conocimientos adquiridos durante la Práctica 1 sobre blockchain en una propuesta empresarial aplicada a un problema cotidiano.

La creación de una startup ficticia nos ha ayudado a comprender que un producto tecnológico no depende únicamente de la programación, sino también de la identificación de necesidades, la definición de una propuesta de valor, la planificación económica, la comunicación y la organización del equipo.

Desde el punto de vista técnico, hemos trabajado con HTML, CSS y JavaScript, además de utilizar Git y GitHub como herramientas de colaboración y control de versiones. La publicación mediante GitHub Pages nos ha permitido comprobar cómo los cambios realizados en el código se trasladan a una página web accesible desde Internet.

La distribución de los roles profesionales ha facilitado la asignación de responsabilidades y ha permitido que cada integrante se centre en una parte del proyecto.

Como valoración personal, considero que esta práctica me ha ayudado a adquirir conocimientos de desarrollo web y a comprender mejor el funcionamiento de GitHub. También me ha permitido aplicar mis habilidades de organización y compromiso en un proyecto relacionado con la tecnología.

En conclusión, Chaparrón representa una propuesta académica que combina blockchain, innovación y desarrollo web. La aplicación es una demostración educativa y no ofrece seguros reales.

La revisión final conjunta permitirá comprobar que todos los apartados funcionan correctamente y que el proyecto cumple los requisitos establecidos para su entrega.
