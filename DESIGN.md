# Nexora Studio: dirección de diseño (v2)

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

## Qué es
Una página para vender páginas web hechas por Nexora Studio (Nicaragua). Su trabajo es que la gente vea páginas funcionando y toque WhatsApp. No hay pagos en línea.

## Público
Dueños de negocios pequeños y personas que llegan desde TikTok, casi siempre en el celular.

## Idea central
Lo que se vende se ve en un celular, así que la protagonista es una página funcionando dentro de un celular. El hero es un teléfono con demos reales que se pueden tocar. Es el único elemento atrevido; todo lo demás queda quieto y ordenado.

## Paleta: "sol sobre el lago" (los lagos y el sol de Nicaragua)
- Lago `#0b1d22`: fondo.
- Lago hondo `#10303a`: superficies.
- Neblina `#e9f1ee`: texto.
- Musgo `#9fb7b1`: texto secundario.
- Sol `#ffb547`: el único acento. Se usa en la acción principal y en el sol detrás del teléfono.

El tema oscuro lo eligió el dueño. Es azul verdoso y no negro con verde ácido, para no caer en la paleta típica de una página generada.

## Tipografía
- Unbounded para titulares: es ancha y geométrica, y se siente moderna y digital sin ser monoespaciada.
- Figtree para el texto.
- Los demos usan su propia tipografía, para mostrar que cada cliente tiene su estilo: Fraunces en la invitación y Bricolage Grotesque en el menú y el portafolio.

## Motivo de identidad
Un sol sólido y nítido (sin desenfoque) con ondas de lago concéntricas. Aparece detrás del teléfono en el hero y vuelve a salir en el bloque de contacto.

## Layout
```
[Nexora Studio]                               [WhatsApp]
--------------------------------------------------------
Tu negocio merece          |      ( sol )
verse así.                 |    [ teléfono ]  <- demo en vivo
1 línea                    |    [chips de tipo] [pausa]
[Cotizar por WhatsApp]     |
--------------------------------------------------------
Nuestros estilos: en PC, cuadrícula centrada (4 + 3), sin scroll lateral.
  En celular, carrusel con flechas y puntos. Tocar el teléfono abre el demo.
  nombre del tipo · resumen · [Quiero una así]
--------------------------------------------------------
A tu medida: probador (nombre, tipo, color, letra, forma) + muestra en vivo
  + lista de lo que se adapta. Deja claro que los demos son puntos de partida.
--------------------------------------------------------
        ( sol saliendo )  ¿Cuál quieres para tu negocio?
        [WhatsApp]  [TikTok]
```
Todo va alineado a la izquierda, salvo el bloque de contacto, que va centrado.

## Tema e idioma
- **Claro y oscuro.** Oscuro = el lago de noche (`#0b1d22`); claro = el lago de mañana (`#f3efe6`, texto `#10262c`).
  Arranca con la preferencia del sistema y se recuerda en `localStorage`. Los componentes usan variables por función
  (`--fondo`, `--texto`, `--suave`, `--linea`, `--foco`), definidas en `src/styles/global.css`.
- **Español e inglés.** Arranca con el idioma del navegador y se recuerda. Los textos viven junto a su componente como
  `t("Hola", "Hello")` o en los datos como `{ es, en }` (`src/preferencias/`). Los mensajes de WhatsApp salen en el idioma activo.
- **Los demos no cambian con el tema:** cada uno tiene la marca de su negocio ficticio.

## Fondo continuo
Un solo degradado para toda la página que se oscurece hacia el medio (el lago gana hondura) y vuelve a aclarar.
Ninguna sección tiene fondo propio ni bordes, así no se ven cortes al bajar. Cada bloque aparece cuando se ve un 12 %.

## Movimiento (MOTION 3), cada uno con su motivo
- **Entrada al cargar:** las líneas del titular suben, después el teléfono se endereza y luego aparecen los chips. Guía la vista hacia el teléfono.
- **El teléfono se inclina siguiendo el cursor** (solo en escritorio). Da la sensación de un objeto físico.
- **Las pantallas cambian solas cada 5 s** para mostrar los cinco tipos sin que haya que tocar nada. Hay un botón de pausa (R-39), y se detiene en cuanto el usuario elige un chip.
- **Al cambiar de demo, la pantalla se desliza.** Muestra qué cambió.
- **Con el mouse encima del teléfono, la rotación espera**; al salir sigue.
- **Bloques que aparecen al bajar** (subida corta y suave), para que el paso entre secciones sea fluido.
- Todo se desactiva con `prefers-reduced-motion`.

## Contenido
- **Los demos son diseños de muestra con negocios ficticios.** Cada uno lleva la etiqueta visible "Demo" (R-38). Los pidió el dueño mientras no haya proyectos publicados.
- **Confirmado por el dueño:**
  - Servicios: presentación, catálogo con pedidos (cafetería, tienda de ropa), menú digital, portafolio, invitaciones virtuales (con clip "save the date"), citas médicas.
- **Fotos de los demos:** fotos de stock de Unsplash (licencia gratuita), elegidas por el dueño como relleno hasta tener fotos propias. Lista y enlaces en `public/fotos/CREDITOS.md`. El clip de la boda usa solo fotos de una misma pareja.
- **Demos tipo app:** los siete (cafetería, boda, ropa, citas, menú de mesa, portafolio con formulario de proyecto y barbería con reserva) son flujos completos (carrito u hoja, formulario con validación y pantalla de éxito). Las acciones que en la vida real enviarían algo explican con una nota verde qué pasaría, en vez de fingir un envío.
  - Tiene ejemplos que puede enviar por WhatsApp.
- **Sin definir:** el proceso de trabajo, así que no se muestra.
- **No se muestran** testimonios, cifras ni precios de Nexora.

## Contacto
- WhatsApp: +505 7893 7953 (`https://wa.me/50578937953`).
- TikTok: @nexorastudiodev.
