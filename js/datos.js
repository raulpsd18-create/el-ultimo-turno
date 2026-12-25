/* ============================================================
   DATOS: personajes, pueblos, historia y misiones.
   Para cambiar la historia solo hace falta tocar este archivo.
   {n} se cambia por el nombre del bombero.
   ============================================================ */

// Aspecto: piel, pelo, ropa, pantalón, estilo
const PERS = {
  t: { n: '{n}', rol: 'Bombero', look: { skin: '#d9a47c', hair: '#3b2a1e', top: '#2b2d33', pants: '#2b2d33', bombero: 1 } },
  i: { n: 'Dra. Inés Solana', rol: 'Viróloga', look: { skin: '#c98d66', hair: '#22181a', top: '#eef1f0', pants: '#4a5a68', pelo: 'largo', gafas: 1 } },
  l: { n: 'Lucía', rol: 'Tu mujer', look: { skin: '#dba982', hair: '#7a3b1d', top: '#b8433a', pants: '#33404f', pelo: 'largo' } },
  ve: { n: 'Vega', rol: 'Tu hija', look: { skin: '#dfae88', hair: '#6b3a20', top: '#f0b93a', pants: '#3f6a8a', pelo: 'largo', nino: 1 } },
  le: { n: 'Leo', rol: 'Tu hijo', look: { skin: '#dba982', hair: '#3b2a1e', top: '#3d8f7a', pants: '#44403c', nino: 1 } },
  r: { n: 'Abuelo Ramón', rol: 'Tu padre', look: { skin: '#cf9a76', hair: '#d9d6cf', top: '#6d5a43', pants: '#3a3632', boina: 1, bigote: 1 } },
  v: { n: 'NOSOTROS', rol: 'El virus', look: { virus: 1 } },
  a: { n: 'La Autoridad', rol: 'Megafonía', look: { altavoz: 1 } },
  be: { n: 'Begoña', rol: 'Panadera de Agoncillo', look: { skin: '#dba982', hair: '#a8763e', top: '#f1e6d2', pants: '#7a5a48', pelo: 'mono' } },
  go: { n: 'Goyo', rol: 'Herrero de Agoncillo', look: { skin: '#c48c66', hair: '#2a211c', top: '#5a4334', pants: '#2f2d2c', bigote: 1 } },
  sa: { n: 'Comandante Salas', rol: 'Piloto de Recajo', look: { skin: '#b97e58', hair: '#1f1b1a', top: '#4d6147', pants: '#3d4c39', gorra: '#3d4c39' } },
  ma: { n: 'Marisa', rol: 'Mecánica de aviones', look: { skin: '#dba982', hair: '#d08a3a', top: '#d56b2a', pants: '#d56b2a', pelo: 'mono' } },
  va: { n: 'Directora Valdés', rol: 'Jefa del laboratorio', look: { skin: '#e0b592', hair: '#c9c4bb', top: '#39414f', pants: '#23272f', pelo: 'mono', gafas: 1 } },
  ig: { n: 'Íñigo', rol: 'Vigilante de la fábrica', look: { skin: '#9c6a49', hair: '#1c1715', top: '#33506b', pants: '#262b33', gorra: '#22384d' } },
  ni: { n: 'Nicasio', rol: 'Barquero del Ebro', look: { skin: '#b57c56', hair: '#b9b2a5', top: '#3f6f86', pants: '#4b4438', bigote: 1 } },
  as: { n: 'Asun', rol: 'Maestra de Alcanadre', look: { skin: '#d7a57f', hair: '#4a2c22', top: '#8a4f7d', pants: '#38343f', pelo: 'largo', gafas: 1 } },
  fe: { n: 'Fermín', rol: 'Pastor de Ausejo', look: { skin: '#a86f4b', hair: '#8b857b', top: '#8b7a55', pants: '#4c4333', boina: 1 } },
  pi: { n: 'Pilar', rol: 'Radioaficionada', look: { skin: '#dba982', hair: '#e5e1da', top: '#4f8a83', pants: '#3b4248', pelo: 'mono', gafas: 1 } },
  bn: { n: 'Benita', rol: 'Campanera de Murillo', look: { skin: '#c9946e', hair: '#5a3a2a', top: '#7c3b46', pants: '#2e2a33', pelo: 'largo' } },
  ju: { n: 'Julián', rol: 'Farmacéutico', look: { skin: '#e0b592', hair: '#6a5743', top: '#e9efee', pants: '#58616b', gafas: 1 } },
  ch: { n: 'Chema', rol: 'Pelotari de Ribafrecha', look: { skin: '#c08a62', hair: '#241c18', top: '#f3f3ee', pants: '#f3f3ee' } },
  do: { n: 'Dora', rol: 'Alguacil de Ribafrecha', look: { skin: '#8c5d40', hair: '#1a1514', top: '#46608a', pants: '#2b3547', pelo: 'mono' } },
  te: { n: 'Teo', rol: 'Bodeguero', look: { skin: '#c98d66', hair: '#6b4a30', top: '#6b2338', pants: '#3a332e', bigote: 1 } },
  no: { n: 'Nora', rol: 'Capitana de la resistencia', look: { skin: '#a8734f', hair: '#17120f', top: '#3a4650', pants: '#23292e', pelo: 'mono' } },
};

/* --- Pueblos ---
   cols/rows: tamaño · hito: edificio especial · N: vecinos infectados
   mapa: posición en el mapa de La Rioja (0-1000, 0-560)               */
const PUEBLOS = {
  agoncillo: { n: 'Agoncillo', seed: 11, cols: 3, rows: 3, N: 16, hito: 'castillo', hitoN: 'Castillo de Aguas Mansas', rio: 1, mapa: [560, 205],
    kinds: { caminante: 1 }, muros: ['#c9a878', '#b98f64', '#d8c3a0', '#a77b58'],
    mood: { sky: '#8a5a48', sun: '#ffb27a', si: 2.3, sp: [-18, 20, 12], hs: '#b98a86', hg: '#4a3d38', hi: 1.5, far: 62 } },
  recajo: { n: 'Recajo', seed: 23, cols: 3, rows: 3, N: 17, hito: 'hangar', hitoN: 'Hangar del aeródromo', rio: 1, mapa: [455, 175],
    kinds: { caminante: 3, corredor: 2 }, muros: ['#cbbfa6', '#a8a295', '#d6cdb8', '#9c8b74'],
    mood: { sky: '#7f8b8c', sun: '#dfe6dc', si: 1.8, sp: [10, 24, 8], hs: '#aebcc0', hg: '#4b4f49', hi: 1.7, far: 58 } },
  arrubal: { n: 'Arrúbal', seed: 37, cols: 4, rows: 3, N: 20, hito: 'fabrica', hitoN: 'Laboratorio de El Sequero', mapa: [655, 240],
    kinds: { caminante: 3, corredor: 2, escupidor: 2 }, muros: ['#8f8a83', '#a59b8d', '#7f756b', '#b3a48c'],
    mood: { sky: '#232c33', sun: '#8fb0c8', si: 1.2, sp: [14, 22, -6], hs: '#5d7888', hg: '#262a2a', hi: 1.5, far: 48, noche: 1 } },
  alcanadre: { n: 'Alcanadre', seed: 41, cols: 3, rows: 4, N: 21, hito: 'acueducto', hitoN: 'Galerías del acueducto romano', rio: 1, mapa: [880, 300],
    kinds: { caminante: 3, corredor: 2, escupidor: 2, bruto: 1 }, muros: ['#d9b98c', '#c79a68', '#e2cfa9', '#b9835a'],
    mood: { sky: '#c79a86', sun: '#ffd2a0', si: 2.3, sp: [22, 14, 10], hs: '#d6b3b0', hg: '#5b4b44', hi: 1.5, far: 52 } },
  ausejo: { n: 'Ausejo', seed: 53, cols: 4, rows: 3, N: 22, hito: 'ruinas', hitoN: 'Bodegas del viejo castillo', mapa: [820, 425],
    kinds: { caminante: 3, corredor: 3, escupidor: 2, bruto: 2 }, muros: ['#b9a689', '#94806a', '#cdbb98', '#8c6f55'],
    mood: { sky: '#46505a', sun: '#a9bac6', si: 1.4, sp: [-12, 24, 4], hs: '#7d909c', hg: '#373a38', hi: 1.6, far: 48, lluvia: 1 } },
  murillo: { n: 'Murillo de Río Leza', seed: 67, cols: 4, rows: 3, N: 23, hito: 'torre', hitoN: 'Torre de las campanas', mapa: [490, 310],
    kinds: { caminante: 3, corredor: 3, escupidor: 2, bruto: 2, cerebro: 1 }, muros: ['#c4925f', '#ad7a4e', '#d3b182', '#94674a'],
    mood: { sky: '#5b3a34', sun: '#ff9a62', si: 1.9, sp: [-22, 13, 8], hs: '#9a6a66', hg: '#40302c', hi: 1.5, far: 54 } },
  ribafrecha: { n: 'Ribafrecha', seed: 71, cols: 3, rows: 4, N: 23, hito: 'fronton', hitoN: 'Frontón cubierto', mapa: [350, 425],
    kinds: { caminante: 2, corredor: 4, escupidor: 3, bruto: 2, cerebro: 1 }, muros: ['#d1a673', '#b88a5b', '#ddc59a', '#9f7450'],
    mood: { sky: '#9aa08a', sun: '#fff0c0', si: 2.1, sp: [8, 26, 12], hs: '#bcc3a8', hg: '#54523f', hi: 1.5, far: 54 } },
  villamediana: { n: 'Villamediana de Iregua', seed: 83, cols: 4, rows: 4, N: 25, hito: 'bodega', hitoN: 'Bodega de los Arce', mapa: [285, 275],
    kinds: { caminante: 2, corredor: 3, escupidor: 3, bruto: 3, cerebro: 2 }, muros: ['#cda27a', '#b3835c', '#e0c8a4', '#8f5f48'],
    mood: { sky: '#2a2a3a', sun: '#a9b4dc', si: 1.3, sp: [12, 24, 10], hs: '#6a7096', hg: '#2b2830', hi: 1.6, far: 48, noche: 1 } },
  logrono: { n: 'Logroño', seed: 97, cols: 4, rows: 4, N: 28, hito: 'redonda', hitoN: 'Cripta de la Redonda', rio: 1, mapa: [215, 165],
    kinds: { caminante: 2, corredor: 3, escupidor: 3, bruto: 3, cerebro: 2 }, muros: ['#b9a58c', '#9a8874', '#d0bea0', '#a3735a'],
    mood: { sky: '#3d1f22', sun: '#ff7a5a', si: 1.7, sp: [-14, 18, 10], hs: '#8a4f52', hg: '#33232a', hi: 1.6, far: 50, noche: 1 } },
};

/* --- Capítulos ---
   Tipos de misión (t):
   talk hablar · cure curar n · named curar a alguien concreto · search buscar objetos en casas
   fires apagar fuegos · nests destruir nidos · repair reparar (E) · defend resistir · goto ir · boss jefe
   at: 'plaza' 'camion' 'iglesia' 'hito' 'casa:3'  · in: dentro del edificio
   d: diálogo al empezar · f: diálogo al terminar                                     */
const CAPS = [
/* ───────────── 1 ───────────── */
{ town: 'agoncillo', titulo: 'El último turno', npcs: {},
  intro: ['Año 2041.', 'Hace tres años, la Autoridad cerró los pueblos del valle del Ebro con muros y drones. «Por vuestra seguridad», dijeron.', 'Esta noche ha sonado la alarma en el parque de bomberos de Agoncillo. Has salido solo. Cuando has vuelto… ya no quedaba nadie.', 'Nadie que siguiera siendo persona.'],
  steps: [
  { t: 'goto', at: 'iglesia', o: 'Ve hasta la iglesia y busca supervivientes',
    d: [['a', 'Atención, vecinos de Agoncillo. Permanezcan en sus casas. No hay ninguna emergencia. La Autoridad cuida de ustedes.'], ['t', 'Ninguna emergencia, dice… El pueblo entero está a oscuras.'], ['t', 'Lucía, los niños, mi padre… Salieron hacia Logroño esta mañana. Tienen que estar bien. Primero, el pueblo.']],
    f: [['t', '¿Begoña? Soy {n}, el bombero. ¿Me oyes?'], ['v', 'Begoña… ya no… está. Estamos… NOSOTROS.'], ['t', '¡Esa voz no es suya!']] },
  { t: 'fires', n: 3, o: 'Apaga los incendios con el extintor',
    d: [['t', 'El pueblo se quema. Lo primero es lo primero: soy bombero.']], ayuda: 'Mantén pulsado el botón derecho del ratón (o la tecla K) para usar el extintor. Se rellena en las bocas de incendio rojas.',
    f: [['i', '¿…Hola? ¿Alguien me recibe? Soy la doctora Inés Solana. Estoy encerrada en una casa de Agoncillo.'], ['t', 'Aquí {n}, bombero. Voy a por usted. ¿En qué casa?'], ['i', 'La señalo en tu mapa. Cuidado: no estoy sola aquí dentro.']] },
  { t: 'rescue', who: 'i', at: 'casa:2', in: 1, o: 'Entra en la casa y rescata a la doctora Inés',
    ayuda: 'Pulsa E delante de una puerta para entrar. El hacha se usa con el botón izquierdo o la barra espaciadora. Shift para esquivar.',
    f: [['i', '¡Gracias! Escúchame bien: no están muertos. Es un virus. Están dormidos ahí dentro.'], ['t', '¿Se pueden curar?'], ['i', 'Sí. Primero los dejas aturdidos, con el lado plano del hacha. Luego les pones esta vacuna. Tienes unos segundos antes de que se levanten.'], ['i', 'Toma cinco. Y busca medicinas en las casas: con dos medicinas puedo enseñarte a fabricar otra vacuna.'], ['t', 'Entonces no voy a dejar a nadie atrás. A nadie.']], da: { vac: 5 } },
  { t: 'cure', n: 4, o: 'Aturde a los infectados y ponles la vacuna', ayuda: 'Cuando un infectado caiga, acércate y mantén pulsada la E para vacunarlo.',
    f: [['i', '¡Funciona! Míralos, vuelven a ser ellos. Y algunos ya están ayudando a los demás.'], ['v', 'Bombero… Has roto… cuatro… de NOSOTROS. Aprendemos… de ti.'], ['i', '¿Te ha hablado? Un virus no habla… Este es inteligente. Que Dios nos ayude.']] },
  { t: 'search', item: 'caja de medicinas', n: 3, o: 'Busca cajas de medicinas en las casas señaladas', ayuda: 'Pulsa C para fabricar una vacuna con 2 medicinas.',
    f: [['i', 'Con esto tendremos vacunas de sobra. Mira en todos los armarios: siempre queda algo.']], da: { med: 6 } },
  { t: 'named', who: 'be', at: 'iglesia', in: 1, o: 'Cura a Begoña, la panadera, dentro de la iglesia',
    f: [['be', '¿{n}? Ay, hijo… He soñado que era mil personas a la vez. Todas pensaban lo mismo.'], ['be', 'Vi pasar a tu familia. Iban en el coche de Ramón, hacia el aeródromo de Recajo. Vega me dio esto para ti.'], ['t', 'Es un dibujo suyo. Los cinco, con el camión rojo.'], ['be', 'Goyo, el herrero, está en el castillo. Es el que manda sobre los demás. Ten cuidado, que ya de normal es una bestia.']],
    pista: 'Dibujo de Vega: toda la familia delante del camión rojo. Detrás pone «Papá, vamos a ver los aviones».' },
  { t: 'boss', who: 'go', at: 'hito', in: 1, hp: 240, atq: ['carga', 'onda'], o: 'Entra en el castillo y cura a Goyo, el herrero',
    d: [['i', 'El castillo de Aguas Mansas lleva ahí setecientos años. Aguantará una pelea más. Lleva vacunas.']],
    f: [['go', 'Buf… qué dolor de cabeza. ¿He roto algo?'], ['t', 'Medio castillo, Goyo.'], ['go', 'Pues lo arreglo. Tú vete a por los tuyos. De Agoncillo nos encargamos nosotros… los de verdad.'], ['v', 'Este cuerpo… era fuerte. Buscaremos… más. En cada… pueblo.'], ['i', 'Se está extendiendo, {n}. Recajo ha dejado de responder por radio.']] },
  ] },
/* ───────────── 2 ───────────── */
{ town: 'recajo', titulo: 'Los aviones no despegan', npcs: { ma: 'plaza' }, desbloquea: 'bengala',
  steps: [
  { t: 'talk', who: 'ma', o: 'Habla con la superviviente de la plaza',
    d: [['i', 'Me quedo en Agoncillo montando un laboratorio. Te acompaño por radio. Cuidado: en Recajo los infectados corren.']],
    f: [['ma', '¡No dispares! Soy Marisa, mecánica. Estoy limpia, llevo dos días metida en el motor de una avioneta.'], ['t', 'Busco a una mujer, dos niños y un abuelo. ¿Los has visto?'], ['ma', 'Querían volar. La Autoridad cerró la pista y se fueron por la carretera de Arrúbal. Pero no llegarás sin combustible: la nube ha cubierto la carretera.'], ['ma', 'Ayúdame a encender la torre de control y te despejo el camino.']] },
  { t: 'search', item: 'bidón de gasóleo', n: 3, o: 'Encuentra bidones de gasóleo en las casas señaladas', f: [['ma', 'Perfecto. Ahora el generador, que está en la plaza. Hará ruido. Mucho ruido.']] },
  { t: 'repair', at: 'plaza', cosa: 'generador', s: 6, o: 'Arranca el generador de la plaza', f: [['ma', '¡Ya ruge! Y también ellos… ¡Vienen!']] },
  { t: 'defend', at: 'plaza', s: 50, o: 'Defiende el generador', f: [['ma', '¡Aguantó! Tenemos luz.'], ['v', 'La luz… nos dice… dónde estás. Gracias… bombero.']] },
  { t: 'nests', n: 3, o: 'Destruye los nidos del virus', ayuda: 'Los nidos crean engendros: son virus puro, no personas. Rómpelos con el hacha.',
    d: [['i', 'Marisa me describe unas masas verdes que laten. Son nidos: el virus construye. No lo dejes echar raíces.']], f: [['i', 'Menos nidos, menos engendros. Bien hecho.']] },
  { t: 'cure', n: 7, o: 'Cura a los vecinos de Recajo', f: [['ma', 'Esa de ahí es mi prima. ¡Está hablando! Gracias, de verdad.'], ['ma', 'Falta el comandante Salas. Está en el hangar. Era el más rápido del aeródromo… y lo sigue siendo.']] },
  { t: 'boss', who: 'sa', at: 'hito', in: 1, hp: 300, atq: ['carga', 'carga', 'escupe'], vel: 1.35, o: 'Entra en el hangar y cura al comandante Salas',
    f: [['sa', 'Comandante Salas… a la orden. ¿Cuánto tiempo he estado…? Da igual. Le debo una, bombero.'], ['sa', 'Le vi la cara a su hija. Me regaló un avión de papel. Mire, lleva algo escrito.'], ['t', '«Papá, el abuelo tose. Vamos a la fábrica, que hay un médico.»'], ['sa', 'Llévese mis bengalas. Esas cosas van hacia la luz como polillas.'], ['i', '¿La fábrica de Arrúbal? {n}… yo trabajé allí. Tengo que contarte algo.']],
    pista: 'Avión de papel de Vega: «Papá, el abuelo tose. Vamos a la fábrica, que hay un médico».' },
  ] },
/* ───────────── 3 ───────────── */
{ town: 'arrubal', titulo: 'Programa Calma', npcs: { ig: 'plaza' }, desbloquea: 'dardos',
  steps: [
  { t: 'talk', who: 'ig', o: 'Habla con el vigilante',
    d: [['i', 'El virus se hizo aquí, {n}. Se llamaba Programa Calma. La Autoridad quería que la gente obedeciera sin protestar.'], ['t', '¿Y tú lo sabías?'], ['i', 'Yo creía que era una medicina para la ansiedad. Cuando lo entendí, me escapé. Llevo tres años intentando arreglarlo.']],
    f: [['ig', 'Alto. Ah, un bombero. Bajo la linterna. Soy Íñigo, vigilante de esa casa de locos.'], ['ig', 'La directora Valdés soltó el virus para ver qué pasaba. Y lo que pasó es que se puso a pensar.'], ['ig', 'El laboratorio está cerrado. Hacen falta tres tarjetas y las tienen los empleados… en sus casas.']] },
  { t: 'search', item: 'tarjeta de acceso', n: 3, o: 'Busca las tarjetas de acceso en las casas de los empleados', f: [['ig', 'Una, dos y tres. Pero sin corriente la puerta no abre, y el transformador está ardiendo.']] },
  { t: 'fires', n: 5, o: 'Apaga los incendios del polígono', f: [['a', 'Atención. El incendio de Arrúbal no existe. Quien afirme verlo será sancionado.'], ['t', 'Pues acabo de apagar cinco que no existían.']] },
  { t: 'repair', at: 'iglesia', cosa: 'transformador', s: 7, o: 'Repara el transformador junto a la iglesia', f: [['ig', '¡Hay luz en el laboratorio! Aunque ahora saben que estás aquí.']] },
  { t: 'cure', n: 8, o: 'Cura a los trabajadores de Arrúbal', d: [['i', 'Algunos ahora escupen. El virus ha visto tu hacha y no quiere acercarse. Te está estudiando.']], f: [['i', 'Los que has curado están abriendo la farmacia. Un pueblo despierto es lo que más miedo le da.']] },
  { t: 'nests', n: 3, o: 'Limpia los nidos que rodean el laboratorio', f: [['v', 'Construimos… Rompes… Construimos mejor. ¿Por qué… no descansas… bombero?'], ['t', 'Porque estoy de guardia.']] },
  { t: 'boss', who: 'va', at: 'hito', in: 1, hp: 380, atq: ['escupe', 'llama', 'onda'], o: 'Entra en el laboratorio y cura a la directora Valdés',
    f: [['va', 'Yo… yo quería un mundo tranquilo. Sin peleas, sin gritos.'], ['t', 'Sin personas.'], ['va', 'Tiene un origen. Un núcleo. Todo lo que aprende un infectado va a parar allí. Destruidlo y se quedará mudo.'], ['va', 'Su familia estuvo aquí. Le di un jarabe a su padre. Huyeron río abajo, hacia Alcanadre. Coja este lanzador de dardos: vacuna a distancia.'], ['i', 'Un núcleo… Hay que averiguar dónde. Alguien tiene que haberlo visto crecer.']],
    pista: 'Ficha médica del laboratorio: «Ramón, 71 años. Tos. Primeros síntomas. La niña no se separa de él».' },
  ] },
/* ───────────── 4 ───────────── */
{ town: 'alcanadre', titulo: 'Lo que trae el río', npcs: { as: 'plaza' },
  steps: [
  { t: 'talk', who: 'as', o: 'Habla con la maestra',
    f: [['as', 'Baja la voz. Oyen los pasos. Soy Asun, la maestra. Tengo a once críos escondidos en la escuela.'], ['t', '¿Están bien?'], ['as', 'Asustados y con hambre. Y sin noticias de sus padres. Los padres están… ahí fuera.'], ['t', 'Entonces vamos a devolverles a sus padres.']] },
  { t: 'search', item: 'caja de comida', n: 4, o: 'Reúne comida para los niños', f: [['as', '¡Galletas! Les has salvado el día. Uno pregunta si puede tocar el casco.'], ['t', 'Dile que cuando acabe todo, le subo al camión.']] },
  { t: 'cure', n: 8, o: 'Cura a los padres de los niños', d: [['i', 'Ojo con los grandes, los llamo brutos. Avisan antes de golpear: esquiva y contraataca.']], f: [['as', 'Tenías que haberlos visto abrazarse. Ha valido la pena todo el miedo.']] },
  { t: 'named', who: 'ig2', at: 'casa:5', in: 1, persona: { n: 'Enrique', rol: 'Molinero', k: 'bruto' }, o: 'Cura a Enrique, el molinero, en su casa',
    f: [['ig2', 'Oía a mi hija llamarme y no podía contestar. Era como estar debajo del agua.'], ['ig2', 'El virus baja por el río. Viene de arriba, de la ciudad. Lo sentía tirar de mí hacia allí.'], ['i', '¡Logroño! El núcleo está en Logroño.']] },
  { t: 'nests', n: 4, o: 'Destruye los nidos que contaminan el Ebro', f: [['i', 'El agua vuelve a bajar limpia. Has salvado también a los pueblos de más abajo.']] },
  { t: 'defend', at: 'plaza', s: 65, o: 'Protege la escuela del ataque', d: [['as', '¡Vienen todos a la vez! ¡Alguien los dirige!'], ['v', 'Los pequeños… tienen… mentes nuevas. Dánoslos.'], ['t', 'Por encima de mi casco.']], f: [['as', 'Se retiran. No ha entrado ni uno. Los niños te han hecho una medalla de cartón.']], da: { pie: 12 } },
  { t: 'boss', who: 'ni', at: 'hito', in: 1, hp: 440, atq: ['onda', 'escupe', 'onda'], o: 'Baja a las galerías del acueducto y cura a Nicasio',
    f: [['ni', '¡Madre del amor hermoso! ¡Tengo barro hasta en las orejas!'], ['ni', 'A tu gente la crucé yo en la barca. El abuelo iba malo. Querían subir a Ausejo, que desde allí se ve todo el valle.'], ['ni', 'El pequeño se dejó esto en la barca. Una brújula.'], ['t', 'Se la regalé yo. Leo no se la quita nunca… La ha dejado para que la encuentre.']],
    pista: 'La brújula de Leo. Dentro hay un papelito: «Subimos a lo alto. Señalamos con luces».' },
  ] },
/* ───────────── 5 ───────────── */
{ town: 'ausejo', titulo: 'La tormenta', npcs: { pi: 'plaza' }, desbloquea: 'sirena',
  steps: [
  { t: 'talk', who: 'pi', o: 'Habla con Pilar, la radioaficionada',
    f: [['pi', '¡Un bombero! Ya era hora, llevo llamando desde el martes. Pilar, indicativo Eco Alfa Uno.'], ['pi', 'Si me arreglas la antena, hablaremos con todos los pueblos a la vez. Y oiremos a tu familia, si tienen radio.']] },
  { t: 'search', item: 'pieza de radio', n: 4, o: 'Busca piezas para la antena', f: [['pi', 'Un condensador, dos válvulas y… ¿esto es de una tostadora? Servirá.']] },
  { t: 'fires', n: 5, o: 'Apaga los fuegos provocados por los rayos', f: [['pi', 'Ni con esta lluvia se apagaban. Eres bueno en lo tuyo.']] },
  { t: 'repair', at: 'hito', cosa: 'antena', s: 8, o: 'Monta la antena junto al castillo', f: [['l', '…¿alguien…? Aquí Lucía… estamos en… Villamediana… Ramón está muy mal… por favor…'], ['t', '¡LUCÍA! ¡Lucía, soy yo! ¡Aguantad!'], ['pi', 'Se ha cortado. Pero están vivos. ¡Están vivos, chico!']], pista: 'La voz de Lucía por la radio: están en Villamediana. El abuelo está muy mal.' },
  { t: 'defend', at: 'hito', s: 70, o: 'Defiende la antena', d: [['v', 'Hemos oído… la voz. Lucía. Bonito… nombre.'], ['t', 'No te atrevas.']], f: [['pi', '¡La antena resiste!']] },
  { t: 'cure', n: 9, o: 'Cura a los vecinos de Ausejo', f: [['pi', 'He llamado a mi club de radio. Seis pueblos escuchando. Ya no estás solo, bombero.']] },
  { t: 'boss', who: 'fe', at: 'hito', in: 1, hp: 500, atq: ['llama', 'carga', 'llama', 'onda'], o: 'Entra en las bodegas y cura a Fermín, el pastor',
    f: [['fe', 'Mis ovejas… ¿Están bien mis ovejas?'], ['t', 'Todas. Se han subido al tejado del bar.'], ['fe', 'Ahí dentro no se piensa solo, ¿sabes? Pero tampoco se está acompañado. Es lo peor.'], ['fe', 'Quédate la sirena del castillo. Les revienta los oídos.'], ['go', '¡{n}! ¡Aquí Goyo, por radio! ¡Han vuelto a Agoncillo! ¡Son muchos!']] },
  ] },
/* ───────────── 6 ───────────── */
{ town: 'agoncillo', titulo: 'Volver a casa', rebrote: 9, npcs: { go: 'plaza' }, nivel: 4,
  steps: [
  { t: 'talk', who: 'go', o: 'Vuelve a Agoncillo y habla con Goyo',
    f: [['go', 'Han venido de noche y sin hacer ruido. Como si tuvieran un plan.'], ['i', 'Lo tienen. Quiere que pierdas el tiempo aquí para que no llegues a Villamediana.'], ['t', 'Es mi pueblo. No pienso dejarlo caer. Pero voy a hacerlo rápido.']] },
  { t: 'fires', n: 6, o: 'Apaga los incendios de Agoncillo', f: [['be', '¡El horno se ha salvado! Cuando acabes, hay pan para ti.']] },
  { t: 'cure', n: 7, o: 'Cura de nuevo a tus vecinos', f: [['go', 'Esta vez los vecinos no se han escondido. Mira: han salido todos con escobas y extintores.']] },
  { t: 'defend', at: 'plaza', s: 80, o: 'Resiste el asalto junto a tus vecinos', d: [['v', 'Os conocemos… a todos. Sabemos… cómo os llamáis.'], ['go', '¡Y nosotros sabemos cómo te llamas tú: plaga!']], f: [['i', '¡Se marchan! Es la primera vez que retrocede. Tiene miedo.'], ['go', 'Agoncillo ya no cae más. Palabra de herrero. Vete a por los tuyos.']], da: { pie: 15, vac: 4 } },
  ] },
/* ───────────── 7 ───────────── */
{ town: 'murillo', titulo: 'Las campanas', npcs: { ju: 'plaza' },
  steps: [
  { t: 'talk', who: 'ju', o: 'Habla con el farmacéutico',
    d: [['i', 'La carretera a Villamediana está cortada. Hay que pasar por Murillo. Suenan campanas… y nadie las toca por gusto.']],
    f: [['ju', 'Cada vez que suenan, todos los infectados se mueven a la vez. ¡Es su forma de dar órdenes!'], ['ju', 'Algunos llevan la cabeza hinchada y brillante. Son cerebros: vuelven más listos a los de alrededor. Ve a por ellos los primeros.']] },
  { t: 'cure', n: 9, o: 'Cura a los vecinos de Murillo', f: [['ju', 'He abierto la farmacia. Los que curas vienen, se lavan la cara y preguntan en qué ayudan.']] },
  { t: 'search', item: 'frasco de reactivo', n: 4, o: 'Encuentra los reactivos para una vacuna mejor', f: [['i', 'Con esto puedo hacer la vacuna más fuerte. Pásamelos por el dron de Marisa.'], ['ma', '¡Dron en camino! Lo he hecho con piezas de avioneta.']], da: { vac: 6 } },
  { t: 'named', who: 'ro', at: 'casa:4', in: 1, persona: { n: 'Rosario', rol: 'Alcaldesa de Murillo', k: 'cerebro' }, o: 'Cura a la alcaldesa, que se ha convertido en un cerebro',
    f: [['ro', 'Yo repartía sus órdenes. Y las oía llegar de debajo de una iglesia grande. De dos torres.'], ['i', '¡La Redonda! ¡La concatedral de Logroño!'], ['ro', 'La llave del campanario. Benita está arriba. Pobrecilla, no puede parar.']] },
  { t: 'nests', n: 5, o: 'Destruye los nidos alrededor de la torre', f: [['v', 'Cada nido… era una idea. Nos has quitado… cinco ideas.']] },
  { t: 'fires', n: 5, o: 'Apaga los incendios de Murillo', f: [['ju', 'Ya se respira. Ahora, el campanario.']] },
  { t: 'boss', who: 'bn', at: 'hito', in: 1, hp: 580, atq: ['onda', 'onda', 'escupe', 'llama'], o: 'Entra en la torre y cura a Benita, la campanera',
    f: [['bn', 'Silencio… Por fin. Llevaba cuatro días tocando sin poder soltar la cuerda.'], ['bn', 'Vi pasar un coche viejo hacia Ribafrecha. Lo seguían. Muchos.'], ['bn', 'Desde ahora, estas campanas avisarán a los buenos.']],
    pista: 'Benita vio el coche del abuelo: iba hacia Ribafrecha con muchos infectados detrás.' },
  ] },
/* ───────────── 8 ───────────── */
{ town: 'ribafrecha', titulo: 'El partido', npcs: { do: 'plaza' }, desbloquea: 'suero',
  steps: [
  { t: 'talk', who: 'do', o: 'Habla con la alguacil',
    f: [['do', 'Identifíquese. …Es broma, llevas un camión rojo. Soy Dora, alguacil. Lo que queda del ayuntamiento soy yo.'], ['do', 'El coche que buscas está aquí, ardiendo en una calle. Tranquilo: vacío. Se fueron a pie.']] },
  { t: 'fires', n: 6, o: 'Apaga los incendios y busca el coche de Ramón', f: [['t', 'Es su coche. La sillita de Vega… y la gorra de mi padre.'], ['t', 'Han dejado una flecha pintada en el suelo. Hacia Villamediana. Buena chica, Lucía.']], pista: 'La gorra del abuelo y una flecha pintada en el suelo que señala a Villamediana.' },
  { t: 'cure', n: 9, o: 'Cura a los vecinos de Ribafrecha', d: [['i', 'Ahora atacan por la espalda. Te rodean. No te quedes quieto.']], f: [['do', 'Ya tengo patrulla. Están barriendo la calle Mayor. Literalmente: con escobas.']] },
  { t: 'search', item: 'cartucho de suero', n: 5, o: 'Encuentra los cartuchos de suero que lanzó el dron', f: [['i', '¡Eso es! Suero concentrado. Una sola dosis alcanzará a varios si están juntos.']], da: { vac: 5 } },
  { t: 'repair', at: 'iglesia', cosa: 'bomba de agua', s: 8, o: 'Arranca la bomba de agua', f: [['do', 'Agua limpia en todo el pueblo. ¡Y ahí vienen a quejarse!']] },
  { t: 'defend', at: 'iglesia', s: 80, o: 'Defiende la bomba de agua', f: [['do', 'Ribafrecha uno, virus cero.']] },
  { t: 'boss', who: 'ch', at: 'hito', in: 1, hp: 660, atq: ['escupe', 'carga', 'escupe', 'onda'], vel: 1.25, o: 'Entra en el frontón y cura a Chema, el pelotari',
    f: [['ch', '¿Quién ha ganado?'], ['t', 'Digamos que empate.'], ['ch', 'Tu mujer me pegó con un paraguas para que no entrara en su escondite. Es la única que me ha ganado un tanto en años.'], ['ch', 'Están en una bodega de Villamediana. Corre.'], ['v', 'Sí… corre. Te… esperamos.']] },
  ] },
/* ───────────── 9 ───────────── */
{ town: 'villamediana', titulo: 'La familia', npcs: { te: 'plaza' },
  steps: [
  { t: 'talk', who: 'te', o: 'Habla con el bodeguero',
    f: [['te', '¿Tú eres el bombero? Lucía habla de ti sin parar. Los escondí en mi bodega.'], ['te', 'Pero tuve que salir a por medicinas y ya no he podido volver. Hay nidos en toda la calle. Han cerrado la puerta por dentro.']] },
  { t: 'nests', n: 5, o: 'Abre camino hasta la bodega: destruye los nidos', f: [['te', '¡Camino libre! Pero la puerta… la han cubierto de raíces.']] },
  { t: 'cure', n: 10, o: 'Cura a los vecinos de Villamediana', d: [['v', 'Tu padre… es ya… casi… NOSOTROS. Ven. Únete. Estaréis… juntos. Sin dolor. Sin miedo.'], ['t', 'Si no tienes miedo, ¿por qué hablas tanto?']], f: [['te', 'Entre todos hemos cortado las raíces. Diez vecinos con hachas de cocina, qué estampa.']] },
  { t: 'search', item: 'medicina para el abuelo', n: 5, o: 'Encuentra la medicina para el abuelo Ramón', f: [['i', 'Con esto y la vacuna, tu padre tiene una oportunidad. Date prisa.']] },
  { t: 'rescue', who: 'l', at: 'casa:6', in: 1, extra: ['ve', 'le'], o: 'Lucía ha encendido una luz en una casa. ¡Ve!',
    d: [['l', '¡{n}! ¡Te veo desde la ventana! ¡Hemos tenido que salir de la bodega! ¡La luz encendida, somos nosotros!']],
    f: [['ve', '¡¡PAPÁ!!'], ['le', 'Te dije que encontraría la brújula. Te lo dije.'], ['t', 'Ya estoy aquí. Ya estoy aquí… Dejadme veros.'], ['l', 'Has tardado, bombero.'], ['t', 'Había tráfico. ¿Y mi padre?'], ['l', 'Se ha encerrado él solo en la bodega. Dijo que prefería estar lejos cuando… cuando pasara.'], ['ve', 'El abuelo no es un monstruo, ¿verdad?'], ['t', 'No, cariño. Está dormido. Y papá va a despertarlo.']],
    pista: '¡Encontrados! Lucía, Vega y Leo están a salvo en Villamediana.' },
  { t: 'boss', who: 'r', at: 'hito', in: 1, hp: 740, atq: ['carga', 'escupe', 'onda', 'llama'], o: 'Entra en la bodega y salva a tu padre',
    f: [['r', '…¿Hijo?'], ['t', 'Aquí estoy, papá.'], ['r', 'Le he visto las tripas a ese bicho. Me ha tenido dentro y yo le he tenido a él. Está debajo de la Redonda y está asustado.'], ['r', 'No entiende por qué la gente se ayuda. Es lo único que no ha podido aprender.'], ['l', 'Ve a terminarlo. Nosotros ayudamos aquí. Pero vuelve a cenar.'], ['t', 'Volveré a cenar.']],
    pista: 'El abuelo, curado. «No entiende por qué la gente se ayuda».' },
  ] },
/* ───────────── 10 ───────────── */
{ town: 'logrono', titulo: 'El origen', npcs: { no: 'plaza' },
  steps: [
  { t: 'talk', who: 'no', o: 'Habla con la capitana de la resistencia',
    d: [['a', 'Atención, Logroño. La Autoridad ha abandonado… la Autoridad… la Autoridad somos NOSOTROS.']],
    f: [['no', 'Nora, resistencia de Logroño. La Autoridad cayó anoche. Resulta que tampoco estaban vacunados.'], ['no', 'El núcleo está en la cripta de la Redonda, tras una puerta de raíces. Cada nido grande de la ciudad la alimenta.'], ['t', 'Pues empezamos por los nidos.']] },
  { t: 'nests', n: 6, o: 'Destruye los nidos que alimentan el núcleo', f: [['no', 'Las raíces se están secando. Lo nota, se retuerce.']] },
  { t: 'fires', n: 7, o: 'Apaga los incendios del casco viejo', f: [['no', 'La calle Laurel, a salvo. Tenías prioridades claras.']] },
  { t: 'cure', n: 11, o: 'Cura a los vecinos de Logroño', f: [['no', 'La gente sale de los portales. Están haciendo una cadena para pasar medicinas.']] },
  { t: 'named', who: 'al', at: 'casa:7', in: 1, persona: { n: 'Álvaro', rol: 'Jefe de la Autoridad', k: 'cerebro' }, o: 'Cura al jefe de la Autoridad',
    f: [['al', 'Firmé el Programa Calma sin leerlo. Firmé los muros. Lo firmé todo.'], ['t', 'Pues firma una cosa más: abre los muros.'], ['al', 'Está hecho. Todas las puertas del valle. Se acabó.']] },
  { t: 'search', item: 'parte del suero final', n: 5, o: 'Reúne las partes del suero final', d: [['i', 'He enviado el suero final en cinco partes, cada una de un pueblo. Agoncillo, Recajo, Arrúbal, Alcanadre, Ausejo… todos han puesto algo.']], f: [['i', 'Es un suero hecho por miles de personas distintas. A ver cómo aprende eso.']] },
  { t: 'defend', at: 'plaza', s: 95, o: 'Aguanta el último asalto', d: [['v', 'Lo enviamos… todo. Todo lo que… somos.']],
    f: [['go', '¡Aquí Agoncillo! ¡Hemos venido con el tractor!'], ['sa', 'Recajo en el aire, bombero. Le cubrimos.'], ['bn', '¿Oís las campanas? ¡Son las de Murillo!'], ['t', 'Han venido todos…'], ['no', '¡La puerta de la cripta está abierta! ¡Ve!']], da: { vac: 5, pie: 15 } },
  { t: 'boss', who: 'v', at: 'hito', in: 1, hp: 950, atq: ['escupe', 'onda', 'llama', 'escupe', 'onda'], origen: 1, o: 'Entra en la cripta y acaba con el Origen',
    d: [['v', 'Bombero. Ya hablamos bien. Hemos aprendido de cada mente. Solo queremos que nadie esté solo.'], ['t', 'Eso no se consigue metiéndose en la cabeza de la gente. Se consigue llamando a su puerta.']],
    f: [['v', 'No… entendemos. Os hacéis daño. Tenéis miedo. Y aun así… venís… a buscaros.'], ['t', 'Eso es ser persona.'], ['v', 'Ojalá… hubiéramos… aprendido… eso.'], ['i', '¡La señal ha desaparecido! ¡En todos los pueblos! ¡{n}, lo has conseguido!']] },
  ],
  fin: ['Los muros del valle cayeron esa misma semana.', 'Goyo reconstruyó el castillo. Marisa volvió a volar. Pilar todavía contesta a la radio cada martes.', 'En Agoncillo hubo una cena en la plaza, con una mesa tan larga que llegaba hasta el río.', '{n} llegó a tiempo. Vega le había guardado sitio.', 'Pero un bombero nunca cuelga el casco del todo. En algún lugar del valle, una alarma vuelve a sonar…'] },
];

const NOMBRES = ['Pilar','Jesús','Carmen','Ángel','Rosa','Javier','Milagros','Félix','Teresa','Luis','Aurora','Martín','Concha','Andrés','Elena','Pablo','Isabel','Santi','Marta','Vicente','Nuria','Eusebio','Clara','Tomás','Sofía','Rubén','Amparo','Diego','Irene','Honorio','Lola','Mateo','Blanca','Óscar','Julia','Raquel','Emilio','Silvia','Hugo','Paula'];
const OFICIOS = ['agricultor|agricultora','carpintero|carpintera','profesor|profesora','camarero|camarera','cartero|cartera','albañil|albañil','enfermero|enfermera','músico|música','jubilado|jubilada','electricista|electricista','frutero|frutera','viticultor|viticultora','conductor|conductora','cocinero|cocinera','peluquero|peluquera','veterinario|veterinaria'];
const FEM = new Set(['Pilar','Carmen','Rosa','Milagros','Teresa','Aurora','Concha','Elena','Isabel','Marta','Nuria','Clara','Sofía','Amparo','Irene','Lola','Blanca','Julia','Raquel','Silvia','Paula']);

const GRACIAS = [
  '¿Qué… qué hacía yo en mitad de la calle?', '¡Gracias! Voy a buscar a mi familia.', 'Tenía mucho frío. Ahora ya no.', 'He soñado con miles de voces. Gracias por sacarme.',
  'Me has devuelto mi nombre. No lo olvidaré.', '¡Un bombero! Sabía que vendría alguien.', 'Dame una escoba, que esto está hecho un desastre.', 'Voy a ayudar a los demás. Es lo que toca.',
  '¿Me he perdido la cena?', 'Lo veía todo desde dentro. Gracias por no hacerme daño.', 'Ve a por mis vecinos. Yo me quedo vigilando.', '¡Ay, qué susto! Bueno, a trabajar.' ];
const CHARLA = [
  'Hemos abierto el bar. Solo queda mosto, pero algo es algo.', 'De noche hacemos guardia por turnos. Ya no nos pilla desprevenidos.', 'Si ves una boca de incendio roja, ahí puedes rellenar el extintor.', 'Mira siempre en las neveras. La gente guarda las medicinas ahí.',
  'Los nidos hay que romperlos rápido: cuanto más tardas, más engendros salen.', 'Antes ni saludaba a mi vecino. Ahora le he traído sopa.', 'Dicen que el virus aprende de lo que más haces. Yo iría variando.', 'Los brutos levantan los brazos antes de pegar. Es el momento de esquivar.',
  'Mi abuela decía que un pueblo son las puertas abiertas.', 'Estamos quitando los tablones de las ventanas. Entra otra luz.' ];
const VIRUS_DICE = [
  'Te vemos… por muchos ojos.', '¿Cuántas vacunas… te quedan?', 'Descansa… bombero. Ven… con NOSOTROS.', 'Aprendemos… cómo te mueves.', 'Ese vecino… estaba tranquilo.', 'Uno solo… contra todos.', 'Giras siempre… hacia el mismo lado.' ];
const AUTORIDAD_DICE = [
  'La Autoridad informa: todo va bien. Sonría.', 'Recuerde: hacer preguntas cansa. Descanse.', 'Los rumores sobre zombis son falsos. No los mire.', 'Salir de casa está prohibido. Quedarse, también.', 'Su pueblo ha obtenido una puntuación de felicidad del 100 %.' ];

const MASCOTAS = ['Canela', 'Trueno', 'Migas', 'Pimiento', 'Luna', 'Bolo'];
const RECUERDOS = ['las gafas de leer', 'el álbum de fotos', 'la guitarra', 'el reloj de mi padre', 'las recetas de la abuela', 'la llave del taller', 'el audífono', 'mi cuaderno de poemas'];

const MEJORAS = {
  hacha: { n: 'Hacha', d: 'Aturde antes a los infectados', max: 6 },
  vida: { n: 'Chaquetón', d: 'Más salud máxima', max: 6 },
  tanque: { n: 'Extintor', d: 'Más carga y más alcance', max: 5 },
  botas: { n: 'Botas', d: 'Corres más y te cansas menos', max: 5 },
  casco: { n: 'Casco', d: 'Recibes menos daño', max: 5 },
  lab: { n: 'Botiquín de laboratorio', d: 'Probabilidad de fabricar una vacuna extra', max: 4 },
};
const HERRAM = {
  bengala: { n: 'Bengalas', d: 'Pulsa F para lanzar una bengala: los infectados irán hacia la luz.' },
  dardos: { n: 'Lanzador de dardos', d: 'Ahora puedes vacunar a los infectados aturdidos desde lejos con la E.' },
  sirena: { n: 'Sirena', d: 'Pulsa R para aturdir a todos los que tengas alrededor. Tarda en recargarse.' },
  suero: { n: 'Suero concentrado', d: 'Cada vacuna cura también a los infectados aturdidos que estén al lado.' },
};
const MUTA = {
  hacha: ['Piel dura', 'Has usado mucho el hacha. Ahora los golpes le hacen menos daño.'],
  espuma: ['Sangre caliente', 'Has usado mucho el extintor. La espuma lo frena menos tiempo.'],
  esquiva: ['Anticipación', 'Has esquivado mucho. Ahora ataca más deprisa.'],
  distancia: ['Reflejos', 'Has mantenido las distancias. Ahora corre más.'],
};
const RANGOS = ['Bombero', 'Bombero de primera', 'Cabo', 'Cabo primero', 'Sargento', 'Sargento primero', 'Suboficial', 'Oficial', 'Inspector', 'Jefe de parque', 'Leyenda del valle'];
