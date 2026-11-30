// Fondo del héroe del valle (ux-explorar design §8, ux-inicio design §2): el texto va directo sobre la foto, sin caja. Todo el bloque de texto lleva el color de
// fondo del tema con una opacidad fija (`bg-bg/NN`), sin importar cuánto alto tenga el contenido (a 390 px el texto se parte en más líneas).
// Arriba, una franja sin texto desvanece la foto de `bg` al 0 % hacia ese mismo 92 %, así el degradado es continuo. Esa opacidad la lee
// `lib/tema-contraste.test.ts` para probar el contraste del texto en el peor caso (foto toda blanca o toda negra detrás). Si se cambia, el test vuelve a medir.
export const CLASE_FONDO_DEL_TEXTO_DEL_HEROE = "bg-bg/92";
export const CLASE_DESVANECIDO_DEL_HEROE = "bg-linear-to-b from-bg/0 to-bg/92";

// Inicio (`alto`, pedido de Gus del 30-nov-2026): la foto se luce más. El héroe ocupa casi toda la pantalla, el tercio de arriba queda sin
// velo y el desvanecido baja hasta el 80 % detrás del texto. El contraste se prueba igual, con la foto toda blanca o toda negra detrás.
export const CLASE_FONDO_DEL_TEXTO_DEL_HEROE_ALTO = "bg-bg/80";
export const CLASE_DESVANECIDO_DEL_HEROE_ALTO = "bg-linear-to-b from-bg/0 from-35% to-bg/80";
