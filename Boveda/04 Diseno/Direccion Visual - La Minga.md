---
tipo: diseno
estado: activo
creado: 2026-12-05
actualizado: 2026-12-05
herramientas: [Tailwind CSS, Motion, Lucide, Bricolage Grotesque, skill frontend-design]
tags: [diseno, identidad, maximalismo, paleta, tipografia, animacion]
---
# Dirección visual: «La Minga»

> [!summary] TL;DR
> Estética maximalista en **morado, verde y blanco** basada en la *minga* andina, el trabajo colectivo de la comunidad. El elemento memorable es una **faja tejida** de rombos inspirada en los chumbis de Chimborazo, que recorre la app. Cada tipo de publicación tiene **forma propia**: el producto es una etiqueta de precio, el servicio una tarjeta de oficio, el proyecto un retazo cosido y el evento una entrada con talón.

Proceso: skill `frontend-design` (plan → revisión contra el brief → construcción → autocrítica con capturas).

## Brief
- **Tema:** plataforma comunitaria universitaria de la ESPOCH (Riobamba, Chimborazo) para vender, ofrecer, colaborar y reunirse.
- **Público:** estudiantes, docentes y emprendedores de entre 18 y 35 años, que la usan sobre todo en el celular.
- **Función principal:** descubrir qué está pasando en la comunidad y actuar (contactar, sumarse, inscribirse).
- **Pedido del responsable:** maximalista, con mucha personalidad, en morado, verde y blanco. La versión anterior «olía a IA».

## Concepto
La minga es la forma andina de trabajar juntos: cada familia trae algo. La plataforma hace lo mismo. Las publicaciones son lo que cada persona aporta, y la faja tejida representa la comunidad que lo une todo.

## Paleta
| Nombre | Hex | Uso |
|---|---|---|
| Noche de mortiño | `#2A0845` | Texto principal, contornos, fondo de la barra de navegación |
| Amaranto | `#6A1BB0` | Color de marca, botones primarios, cabecera |
| Lila de páramo | `#EBDDFF` | Fondos de bloques, chips |
| Brote | `#7BE36F` | Acento sobre morado, indicador activo, estados de éxito |
| Páramo | `#0E6A3C` | Verde para texto y enlaces sobre blanco |
| Blanco | `#FFFFFF` | Superficies |

Contrastes WCAG calculados: blanco sobre Amaranto 8,8:1; Noche sobre Brote 10,7:1; Páramo sobre blanco 6,7:1; Noche sobre Lila 13,4:1; Brote sobre Amaranto 5,4:1. Todos superan el nivel AA (4,5:1).

## Tipografía
Solo una familia, **Bricolage Grotesque** variable (pesos 200 a 800, anchos 75 % a 100 %, tamaño óptico). Es una grotesca con terminaciones irregulares, con carácter de cartel sin llegar a ser decorativa.
- **Títulos:** peso 800, ancho 75 % (condensada) y tracking ajustado. El título ocupa espacio y forma parte de la composición.
- **Texto:** peso 400 a 500, ancho 100 %, 16 px y líneas de menos de 70 caracteres.
- Sin mayúsculas sostenidas en etiquetas, sin monoespaciada para datos y sin resaltar una sola palabra del titular.

## Formas por tipo
La forma cuenta qué es cada publicación; no es decoración.
```
PRODUCTO (etiqueta)        SERVICIO (oficio)          PROYECTO (retazo cosido)   EVENTO (entrada)
 ___________o               ┌──────────────┐           ┌ - - - - - - - ┐          ┌────────┬╌╌┬──────┐
/  Calculadora  |           │ ▓ Tutorías   │           ╎  Huerto urbano ╎          │  8     ╎  ╎Taller│
\  $25          |           │   de Python  │           ╎  2/4 personas  ╎          │  dic   ╎  ╎Python│
 ‾‾‾‾‾‾‾‾‾‾‾‾                └──────────────┘           └ - - - - - - - ┘          └────────┴╌╌┴──────┘
 esquina cortada + ojal     franja lateral gruesa       costura punteada           talón con fecha grande
```

## Layout
- **Móvil primero.** Una columna; en escritorio, el feed pasa a dos columnas con anchos alternos.
- **Cabecera:** bloque Amaranto con el título condensado enorme y la faja tejida debajo.
- **Navegación:** barra inferior Noche de mortiño; el ítem activo lleva una «pastilla» Brote que se desliza al cambiar de sección.
- Alineación a la izquierda. Contornos de 2 px en Noche de mortiño y sombras duras (desplazadas, sin desenfoque) con jerarquía: los botones primarios tienen sombra y las tarjetas solo contorno.

## Movimiento
- **Un único momento orquestado:** al entrar, la faja se teje de izquierda a derecha.
- **Movimiento que responde a una acción:** la pastilla de navegación se desliza, los botones se hunden al pulsar y al inscribirse aparece un sello de confirmación.
- Sin animaciones de entrada en cada tarjeta. Se respeta `prefers-reduced-motion` (Motion `reducedMotion="user"`).

## Revisión contra el brief
| Primera idea | ¿Genérica? | Cambio |
|---|---|---|
| Tarjetas redondeadas iguales con sombra suave | Sí, es el «kit SaaS» que la skill marca como señal de IA | Una forma distinta por tipo |
| Neo-brutalismo (contornos negros y sombras duras en todo) | Medio: es la salida maximalista más repetida | Contornos en morado oscuro, sombras duras solo en lo accionable y la faja como motivo propio |
| Degradado morado a verde de fondo | Sí | Bloques planos de color y textura tejida |
| Iconos emoji | Sí | Lucide con trazo de 2,25 px |
| Metadatos unidos con «·» | Sí (lo señala la skill) | Chips separados o frases completas |

## Implementación
| Pieza | Dónde |
|---|---|
| Tokens de color, fuente y utilidades `titular`, `pulsable` | `app/src/index.css` (`@theme` de Tailwind 4) |
| Faja tejida (SVG + animación de tejido) | `app/src/components/Faja.tsx` |
| Formas por tipo | `app/src/components/TarjetaPublicacion.tsx` |
| Pastillas animadas (navegación y espacios) | `app/src/app/Layout.tsx`, `features/feed/Feed.tsx` (Motion `layoutId`) |
| Sello «Estás inscrito» | `features/publicaciones/SeccionEvento.tsx` |
| Nombre de la app: **OKa!** | `app/src/components/marca.ts` |
| Modo oscuro | `app/src/app/tema.ts` + variables en `.dark` de `index.css` |
| Campo de comas con cuadros | `app/src/components/EntradaEtiquetas.tsx` |
| Transiciones de pantalla | `PaginaAnimada` en `app/src/app/Layout.tsx` |
| Marquesina, sello ¡Nuevo!, botón de tema | `app/src/components/efectos.tsx` |
| Confeti al inscribirse, solicitar, aceptar o publicar | `app/src/components/celebrar.ts` (canvas-confetti) |
| Grano de papel impreso | utilidad `grano` en `index.css` (skill maximalist-design) |

## Capturas
![[minga-entrar-movil.png|260]] ![[minga-feed-movil.png|260]]
![[minga-feed-escritorio.png]]

## Pendiente
- [x] Nombre definido por el responsable: **OKa!** («La Minga» queda como nombre del concepto visual).
- [x] Identidad llevada a Figma: [OKa! - Prototipo web](https://www.figma.com/design/DKfaKoRbtlv9gYEnA5sA0S).
- [ ] Ilustraciones propias (Chimborazo, textiles) para los estados vacíos.

## Historial
| Fecha | Cambio |
|---|---|
| 2026-12-05 | Creación (Kiro) |
| 2026-12-06 | Nombre OKa!, modo oscuro, más animaciones, campo de comas, hover de botones y maquetas en Figma (Kiro) |
