// Datos del juego. Para agregar una escena, copia una de las de abajo.
// foco = personaje que aparece a la derecha al inicio de la escena (Tamb siempre va a la izquierda).
// Opción: {t:texto, s:stat, d:dificultad, r:resultado bien, q:resultado torpe, req:marca necesaria}
// Sin "s" la opción está siempre disponible. v = cambios de vínculo, m = marcas que se guardan.
// Carpetas (relativas a index.html). Respeta las mayúsculas: en GitHub Pages importan.
const RUTAS = {personajes:'Imagenes/', fondos:'Escenarios/'};
// n = nombre en pantalla, c = color del rectángulo de respaldo, e = escala del sprite.
// exp = expresiones: base (normal), alto (vínculo 6 o más), bajo (vínculo 1 o menos).
// Busca: Imagenes/<id>_<expresion>.png; si no está, Imagenes/<id>.png (también prueba mayúscula inicial, .webp y .jpg).
// Si no encuentra ninguna imagen, muestra el rectángulo de color.
const PERSONAJES = {
  tamb:{n:'Tamb',c:'#6f8f5b',e:1,exp:{base:'dudoso',alto:'decidido'}},
  grakk:{n:'Grakk',c:'#4f6b55',t:'grande',e:1.15,exp:{base:'serio',alto:'tranquilo',bajo:'angustiado'}},
  snik:{n:'Snik',c:'#8aa82e',t:'chico',e:.85,exp:{base:'burlon',alto:'burlon',bajo:'herido'}},
  mora:{n:'Mora',c:'#6d8387',e:1,exp:{base:'calculadora',alto:'aliviada',bajo:'preocupada'}},
  vrak:{n:'Vrak',c:'#7d7d6c',e:1,exp:{base:'sereno',alto:'sereno',bajo:'molesto'}},
  zuzu:{n:'Zuzu',c:'#3fae8a',t:'chico',e:.85,exp:{base:'sarcastica',alto:'orgullosa',bajo:'resentida'}},
  dorn:{n:'Dorn',c:'#c8641e',e:1.05,exp:{base:'carismatico',alto:'carismatico',bajo:'impaciente'}}
};
// fondo: nombre del escenario. Busca Escenarios/fondo_<nombre>.png (también <nombre>.png, .jpg, .webp).

const ESCENAS = [
{
  id:1, titulo:'La silla vacía', fondo:'campamento', foco:'dorn', pj:['tamb','grakk','snik','mora','vrak','zuzu','dorn'],
  situacion:[
    {p:'narr',t:'Han pasado pocas semanas desde que tu padre ya no está. Alrededor de la fogata, la banda cena.'},
    {p:'narr',t:'Grakk reparte platos con un delantal manchado. Snik hace chistes con la boca llena. Mora revisa un mapa, apartada. Vrak mira el fuego. Zuzu ajusta un artefacto sin levantar la vista.'},
    {p:'dorn',t:'Hermanos, el invierno viene y las Tierras Secas ya no alcanzan para todos. Altaluz tiene un valle entero y una muralla que nunca ha visto a nadie como nosotros. Atacamos antes de la primera nevada.'},
    {p:'narr',t:'Todos te miran. Sientes el peso de la hombrera que te queda grande.'}
  ],
  decisiones:[
    {p:'narr',t:'Todos esperan que hables. ¿Qué haces?',op:[
      {t:'Quedarte callado.',r:{x:'Callas. Dorn sigue hablando y la banda se acomoda a su idea.',v:{dorn:1}}},
      {t:'Pedir tiempo: “Lo voy a pensar. Les respondo mañana.”',s:'lid',d:3,r:{x:'Mora asiente despacio: no decides a la carrera.',v:{mora:1}}},
      {t:'Pedir la palabra a cada uno antes de decidir.',s:'esc',d:5,r:{x:'Vrak y Grakk se sorprenden: hacía tiempo que nadie los consultaba. Dorn frunce el ceño.',v:{vrak:1,grakk:1,dorn:-1}}},
      {t:'Declarar tu decisión con firmeza.',s:'ase',d:5,r:{x:'Hablas claro. Dorn te mide con la mirada y asiente.',v:{dorn:1}}}
    ]},
    {p:'dorn',t:'¿Estás con nosotros, jefe? ¿O todavía esperas que tu padre vuelva?',op:[
      {t:'Responder “Sí, estoy con ustedes” sin más.',r:{x:'Dorn sonríe. No decidiste nada.',v:{dorn:1}}},
      {t:'Responder con calma: “Estoy con la banda. Por eso quiero hacerlo bien.”',s:'con',d:4,r:{x:'La tensión baja. Mora te mira distinto.',v:{mora:1}},q:{x:'Suena a excusa. Dorn sonríe.',v:{dorn:1}}},
      {t:'Responder corto y firme: “Eso no está en discusión.”',s:'ase',d:4,r:{x:'Silencio. La banda te mira distinto.',v:{dorn:-1}},q:{x:'La voz se te quiebra y Snik se ríe nervioso.',v:{}}}
    ]},
    {p:'zuzu',t:'Bonito silencio, jefe. Muy diplomático.',op:[
      {t:'Ignorarla.',r:{x:'Se va con una sonrisa torcida.',v:{}}},
      {t:'Preguntarle: “¿Qué habrías querido que dijera?”',s:'esc',d:4,r:{x:'“Que alguien dijera algo, aunque fuera equivocado.” Zuzu se queda pensando.',v:{zuzu:1}},q:{x:'Se encoge de hombros y se va.',v:{}}},
      {t:'Contestar con humor: “Estoy practicando.”',s:'ase',d:3,r:{x:'Zuzu casi sonríe. Snik se ríe fuerte.',v:{zuzu:1,snik:1}},q:{x:'El chiste sale flojo. Zuzu levanta una ceja.',v:{}}}
    ]}
  ],
  cierre:'Callarte, pedir tiempo y preguntar son respuestas distintas, y cada una dice algo de ti. Pedir tiempo para decidir no es debilidad, siempre que digas cuándo vas a responder.'
},
{
  id:2, titulo:'El plan', fondo:'tienda', foco:'dorn', pj:['tamb','dorn','mora','snik','vrak','zuzu','grakk'],
  situacion:[
    {p:'narr',t:'Al día siguiente, el mapa de Altaluz está abierto sobre la mesa de la tienda de mando.'},
    {p:'dorn',t:'Ataque frontal en la frontera, con Grakk al frente y mi ariete. Lo preparé con cuidado.'},
    {p:'mora',t:'Primero tres semanas de reconocimiento.'},
    {p:'snik',t:'Yo salgo esta noche con los exploradores.'},
    {p:'vrak',t:'Tu padre nunca atacó sin buscar primero una tregua. Eso…'},
    {p:'dorn',t:'Ya lo sabemos, Vrak.'},
    {p:'narr',t:'Snik y Mora empiezan a discutir. Al fondo, Zuzu aprieta la mandíbula al oír “mi ariete”.'}
  ],
  decisiones:[
    {p:'snik',t:'¡Esperar es lo que mata! (Mora: “Y correr también.”)',op:[
      {t:'Dejar que se desahoguen.',r:{x:'Gritan hasta cansarse. La tensión queda pendiente.',v:{},m:{smTension:true}}},
      {t:'Pedir que cada uno diga qué quiere evitar antes de seguir.',s:'con',d:4,r:{x:'Los dos dicen lo mismo: “Que no muera nadie.”',v:{snik:1,mora:1}},q:{x:'Te hacen caso a medias.',v:{},m:{smTension:true}}},
      {t:'Cortar: “Basta. Los escucho a los dos, uno por uno.”',s:'ase',d:4,r:{x:'Hay silencio. Hablan por turnos.',v:{mora:1,snik:1}},q:{x:'Dorn aprovecha y toma la palabra.',v:{dorn:1}}}
    ]},
    {p:'narr',t:'Dorn presenta el ariete como suyo. Zuzu desvía la mirada.',op:[
      {t:'Felicitar a Dorn.',r:{x:'Dorn sonríe satisfecho. Zuzu baja la cabeza.',v:{dorn:1,zuzu:-1}}},
      {t:'Cruzar una mirada con Zuzu y asentir: viste de quién era el trabajo.',s:'emp',d:5,r:{x:'Ella lo nota. Solo un segundo, pero lo nota.',v:{zuzu:1},m:{zuzuVista:true}}},
      {t:'Preguntar en voz alta: “¿Quién lo diseñó?”',s:'ase',d:5,r:{x:'Dorn duda. Zuzu levanta la cabeza por primera vez.',v:{zuzu:2,dorn:-1}},q:{x:'Suena a acusación. Dorn responde: “El equipo, jefe.”',v:{}}}
    ]},
    {p:'narr',t:'Hay que elegir el plan base.',op:[
      {t:'Plan rápido de Dorn: atacar pronto en la frontera.',r:{x:'Dorn sonríe. Mora y Grakk no.',v:{dorn:1,mora:-1,grakk:-1},m:{plan:'rapido'}}},
      {t:'Plan cauto de Mora: tres semanas de reconocimiento.',r:{x:'Mora asiente. Snik resopla.',v:{mora:1,snik:-1,dorn:-1},m:{plan:'cauto'}}},
      {t:'Plan mixto: una semana de reconocimiento y ataque listo.',s:'lid',d:5,r:{x:'Mora y Snik se miran: no es lo que querían, pero lo aceptan.',v:{mora:1,snik:1},m:{plan:'mixto'}},q:{x:'Nadie queda conforme. Dorn frunce el ceño.',v:{dorn:-1},m:{plan:'mixto'}}}
    ]}
  ],
  cierre:'En una reunión no basta con tener razón: importa cómo y cuándo hablas. Una herramienta útil es preguntar “¿qué quieres evitar?” antes de discutir soluciones.'
},
{
  id:3, titulo:'El que no quiere pelear', fondo:'campamento', foco:'grakk', pj:['tamb','grakk','dorn'],
  situacion:[
    {p:'narr',t:'Una semana después, una patrulla debe salir al camino del norte a tantear la guardia. Es la hora de la cena.'},
    {p:'grakk',t:'Yo voy al frente.'},
    {p:'narr',t:'Lo dice rápido, sin mirar a nadie, con la voz tensa.'},
    {p:'dorn',t:'Ese es mi orco.'}
  ],
  decisiones:[
    {p:'narr',t:'Grakk se ofrece al frente, pero algo no cuadra. ¿Qué haces?',op:[
      {t:'Aceptar sin más.',r:{x:'Grakk asiente sin levantar la vista. Por ahora no sabrás qué le pasa.',v:{dorn:1,grakk:-1}}},
      {t:'Preguntarle delante de todos: “¿Seguro que quieres ir?”',r:{x:'Grakk se endurece: “Seguro.” Dorn lo aprovecha: “¿Dudas del que más pelea?”',v:{grakk:-1}}},
      {t:'Fijarte en sus manos, que tiemblan, y esperar a hablar con él a solas.',s:'esc',d:5,r:{x:'Esperas. Esa noche sabes dónde buscarlo.',v:{grakk:1}},q:{x:'Te das cuenta tarde y llegas cuando ya se cerró.',v:{}}}
    ]},
    {p:'narr',t:'Esa noche no puedes dormir y ves luz en la cocina. Grakk revuelve un caldo en silencio, con el cucharón apretado como si temiera romperlo.',op:[
      {t:'Sentarte y ayudarle a pelar raíces, sin hablar.',r:{x:'Pasa un rato. Después dice: “No duermo bien. Hace tiempo.”',v:{grakk:1}}},
      {t:'Decirle: “Aquí no tienes que demostrar nada.”',s:'emp',d:6,r:{x:'Grakk deja el cucharón. “No quiero pelear. Me gusta cuidar.” Es la primera vez que lo dice en voz alta.',v:{grakk:2},m:{grakkAbierto:true}},q:{x:'Se tensa: “¿Demostrar qué?”',v:{}}},
      {t:'Preguntar directo: “¿Qué no me estás diciendo?”',s:'ase',d:3,r:{x:'Responde con la verdad, aunque a la defensiva: no quiere pelear.',v:{grakk:1},m:{grakkAbierto:true}},q:{x:'“Nada, jefe.” Y se cierra.',v:{}}}
    ]},
    {p:'narr',t:'Mañana Dorn va a cuestionar lo que decidas sobre Grakk.',op:[
      {t:'Mantenerlo al frente.',r:{x:'Dorn queda contento. Grakk traga saliva y no dice nada.',v:{dorn:1,grakk:-1},m:{grakkFrente:true}}},
      {t:'Preguntarle qué le gustaría hacer y dejar que lo diga él ante la banda.',s:'emp',d:6,r:{x:'Grakk habla delante de todos y nadie lo interrumpe. Pedirá ocuparse de los heridos y la comida.',v:{grakk:2,dorn:-1},m:{grakkReasignado:true}},q:{x:'No se atreve, y lo anuncias tú por él. Aun así, queda a cargo de los heridos.',v:{grakk:1},m:{grakkReasignado:true}}},
      {t:'Reasignarlo a heridos y logística por decisión tuya, y sostenerlo ante Dorn.',s:'lid',d:4,r:{x:'Dorn protesta, pero no cambias de idea. Grakk te mira con alivio.',v:{grakk:1,dorn:-1},m:{grakkReasignado:true}},q:{x:'Dorn te cuestiona y retrocedes. Grakk sigue al frente.',v:{},m:{grakkFrente:true}}}
    ]}
  ],
  cierre:'No hace falta ser fuerte para pertenecer. Dos herramientas: las preguntas abiertas (“¿qué te pasa?” en vez de “¿seguro?”) y validar lo que la otra persona siente.'
},
{
  id:4, titulo:'Dos formas de salvar vidas', fondo:'sendero', foco:'snik', pj:['tamb','snik','mora'],
  situacion:[
    {p:'narr',t:'Misión de reconocimiento al amanecer. Tamb, Snik y Mora recorren el sendero hacia la frontera. En una bifurcación, junto a un paso estrecho, la guardia cambiará de turno pronto.'},
    {p:'narr',t:'No es la primera vez que discuten así: ya lo viste en la tienda de mando.',si:m=>m.smTension},
    {p:'snik',t:'Cruzamos ahora, corriendo, antes del cambio de guardia.'},
    {p:'mora',t:'Primero mapeamos y esperamos.'},
    {p:'snik',t:'¡Por esperar murió todo el escuadrón!'},
    {p:'mora',t:'Y por correr.'},
    {p:'narr',t:'Silencio. Ya sabes de dónde vienen: de una banda de goblins que cayó entera, y de que tu padre los acogió después.'}
  ],
  decisiones:[
    {p:'narr',t:'Se rompió el silencio y las voces vuelven a subir.',op:[
      {t:'Esperar a que se calmen solos.',r:{x:'Se callan cuando aparece una patrulla a lo lejos, pero la herida sigue abierta.',v:{},m:{smTension:true}}},
      {t:'Pedir una pausa de cinco minutos y apartar a cada uno por separado.',s:'con',d:3,r:{x:'Se calman. Cada uno agradece, a su manera, que no les hayas dado un sermón.',v:{snik:1,mora:1}}},
      {t:'Cortar: “Basta. Ahora hablo yo.”',s:'ase',d:4,r:{x:'Los dos callan y te escuchan.',v:{}},q:{x:'La voz se te quiebra y Snik se ríe nervioso.',v:{}}}
    ]},
    {p:'narr',t:'Los dos esperan que digas quién tiene razón.',op:[
      {t:'Darle la razón a Snik.',r:{x:'Snik sonríe. Mora aprieta los labios: se siente juzgada.',v:{snik:1,mora:-2}}},
      {t:'Darle la razón a Mora.',r:{x:'Mora asiente. Snik mira al suelo: se siente juzgado.',v:{mora:1,snik:-2}}},
      {t:'Preguntarle a cada uno qué quiere evitar y repetirlo con tus palabras.',s:'esc',d:6,r:{x:'Los dos dicen casi lo mismo: “Que no muera nadie más.” Se miran distinto.',v:{snik:2,mora:2}},q:{x:'Lo dicen, pero Mora desconfía de que lo repitas “de memoria”.',v:{snik:1}}},
      {t:'Proponer tú la solución: “Hagan esto.”',s:'lid',d:4,r:{x:'Te hacen caso, pero sin compromiso real.',v:{snik:1,mora:1}},q:{x:'No te creen.',v:{mora:-1}}}
    ]},
    {p:'narr',t:'Hay que cerrar la discusión con un acuerdo para que no vuelva a pasar.',op:[
      {t:'Imponer una regla: “Hasta nueva orden, decide uno de ustedes.”',r:{x:'Una tregua incómoda. Nadie quedó conforme.',v:{},m:{smAcuerdo:'no'}}},
      {t:'Proponer probar un acuerdo en una misión pequeña antes de usarlo en grande.',s:'con',d:4,r:{x:'Aceptan probar. Es un comienzo.',v:{snik:1,mora:1},m:{smAcuerdo:'parcial'}},q:{x:'Aceptan probar, aunque con poca fe.',v:{snik:1,mora:1},m:{smAcuerdo:'parcial'}}},
      {t:'Preguntarles cómo harían para que no vuelva a pasar y dejar que lo propongan ellos.',s:'con',d:6,r:{x:'Acuerdan un plan base con señales de cambio: Mora lo marca y Snik puede improvisar rápido cuando se da la señal.',v:{snik:2,mora:2},m:{smAcuerdo:'si'}},q:{x:'Llegan a un acuerdo a medias.',v:{snik:1,mora:1},m:{smAcuerdo:'parcial'}}}
    ]}
  ],
  cierre:'Pelean por el método, pero quieren lo mismo: que nadie más muera. Herramientas: separar posiciones de intereses, parafrasear lo que dijo el otro y hablar de qué hacer distinto la próxima vez, no de quién se equivocó. Aunque salga bien, queda una pequeña tensión que se pondrá a prueba más adelante.'
},
{
  id:5, titulo:'El revés', fondo:'campamento', foco:'dorn', pj:['tamb','dorn','grakk','snik','mora','zuzu','vrak'],
  situacion:[
    {p:'narr',t:'Pasan los días. Una carreta con comida y piezas del ariete sale hacia el punto de reunión y la guardia de Altaluz la intercepta. Vuelven tres heridos y se perdió la mitad de las provisiones.'},
    {p:'narr',t:'En el campamento todos gritan a la vez.'},
    {p:'narr',t:'Snik y Mora ya se están repartiendo el trabajo, sin pelear.',si:m=>m.smAcuerdo==='si'},
    {p:'narr',t:'Snik y Mora se echan la culpa otra vez.',si:m=>m.smAcuerdo!=='si'},
    {p:'narr',t:'Grakk ya está con los heridos, con las manos firmes.',si:m=>m.grakkReasignado},
    {p:'narr',t:'Grakk iba al frente de la carreta y se quedó paralizado. Ahora no mira a nadie.',si:m=>m.grakkFrente},
    {p:'narr',t:'Zuzu mira las piezas perdidas del ariete con rabia callada. Vrak, apartado, murmura: “Lo advertí.”'}
  ],
  decisiones:[
    {p:'narr',t:'Los heridos se quejan y la gente grita. ¿Qué haces primero?',op:[
      {t:'Gritar: “¡Cállense todos!”',r:{x:'Se hace silencio de golpe, pero por miedo. Dorn te ve desbordado.',v:{dorn:1}}},
      {t:'Ir primero con los heridos y preguntarle a Grakk qué necesita.',s:'emp',d:5,r:{x:'La banda ve que primero va la gente. Grakk lo agradece.',v:{grakk:1}},q:{x:'Llegas tarde y ya estaba todo resuelto sin ti.',v:{}}},
      {t:'Dar tres instrucciones claras: heridos con Grakk, perímetro con Snik, inventario con Mora.',s:'lid',d:5,r:{x:'Cada uno sabe qué hacer. El caos se ordena.',v:{snik:1,mora:1}},q:{x:'Das las órdenes, pero las tareas se pisan entre sí.',v:{}}}
    ]},
    {p:'dorn',t:m=>({cauto:'Llevamos semanas esperando y ellos se prepararon. Esto pasa por no decidir.',rapido:'Salimos con prisa y sin revisar el camino. Esto pasa por no tener un jefe que sepa mandar.',mixto:'Nos pidieron un plan a medias y salió a medias. Esto pasa por no elegir.'}[m.plan]||'Esto pasa por no tener un jefe que decida.'),op:[
      {t:'Callarte.',r:{x:'El silencio se alarga. La banda duda.',v:{dorn:2},m:{dornReto:'gana'}}},
      {t:'Devolver el ataque: “Tú también estabas en la reunión.”',r:{x:'Dorn pierde terreno, pero la banda se tensa más.',v:{dorn:-2},m:{dornReto:'pelea'}}},
      {t:'Reconocer lo cierto sin contraatacar: “Tienes razón en que hay que decidir más rápido. Lo hablamos en la tienda.”',s:'ase',d:5,r:{x:'Dorn queda descolocado. Mora y Vrak lo notan.',v:{dorn:-1,mora:1,vrak:1},m:{dornReto:'calma'}},q:{x:'Suena a excusa.',v:{},m:{dornReto:'gana'}}},
      {t:'Pedirle hablar a solas después.',s:'con',d:4,r:{x:'Dorn acepta. Te ahorras una escena pública.',v:{},m:{dornReto:'calma'}},q:{x:'Dorn responde: “Aquí, delante de todos.”',v:{},m:{dornReto:'gana'}}}
    ]},
    {p:'vrak',t:'Lo advertí.',op:[
      {t:'Ignorarlo y seguir.',r:{x:'Vrak se encoge de hombros y se aparta un poco más.',v:{vrak:-1}}},
      {t:'Pedirle su opinión delante de todos y escucharlo sin interrumpir.',s:'esc',d:6,r:{x:'Vrak se endereza: “Tu padre habría pedido una tregua de tres días antes de perder más gente.” Nadie lo interrumpe.',v:{vrak:2}},q:{x:'Vrak se alarga en un discurso y nadie lo sigue.',v:{vrak:1}}},
      {t:'Pedirle que sea breve: “Vrak, dime lo importante en dos frases.”',s:'ase',d:4,r:{x:'Vrak se queda sorprendido, pero responde con una advertencia clara.',v:{vrak:1}},q:{x:'Lo siente como desprecio.',v:{vrak:-1}}}
    ]}
  ],
  cierre:'En una crisis primero van las personas, luego las tareas y al final las culpas. Para la crítica en público: reconoce lo que es cierto, no contraataques y lleva el resto a una conversación privada.'
},
{
  id:6, titulo:'La voz que ya nadie oye', fondo:'tienda', foco:'vrak', pj:['tamb','vrak'],
  situacion:[
    {p:'narr',t:'Esa noche encuentras a Vrak sentado en la silla de tu padre, con el bastón entre las manos. No se levanta cuando entras.'},
    {p:'vrak',t:'Tu padre se sentaba aquí cuando algo no le cuadraba. Yo me paraba allá, a su izquierda.'},
    {p:'narr',t:'Hay algo que quiere decir y no sabe cómo.'}
  ],
  decisiones:[
    {p:'narr',t:'¿Cómo lo recibes?',op:[
      {t:'Decirle: “Vrak, es tarde.”',r:{x:'Se cierra: “Mañana, entonces.”',v:{vrak:-1}}},
      {t:'Sentarte frente a él y dejarlo hablar sin interrumpir.',s:'esc',d:5,r:{x:'Habla mucho, pero en una frase se le escapa lo importante: “Ya nadie me pregunta nada.”',v:{vrak:1}},q:{x:'Te distraes y se te pasa la frase que importaba.',v:{}}},
      {t:'Decirle: “Hace falta tu voz. No solo tu consejo: tú.”',s:'emp',d:6,r:{x:'Vrak baja la mirada. No dice nada, pero se le afloja el gesto.',v:{vrak:1}},q:{x:'Lo toma como una cortesía vacía.',v:{}}}
    ]},
    {p:'vrak',t:'Tu padre habría pedido la tregua.',op:[
      {t:'Responder: “Si mi padre lo hubiera hecho, lo hacemos.”',r:{x:'Vrak asiente. Tú sientes que otra vez no decidiste tú.',v:{vrak:1}}},
      {t:'Decirle: “Mi padre ya no está. Quiero tu consejo, no el suyo.”',s:'ase',d:5,r:{x:'Vrak se endereza en la silla.',v:{vrak:2}},q:{x:'Se ofende y frunce el ceño.',v:{vrak:-1}}},
      {t:'Preguntarle: “¿Y tú qué piensas?”',s:'emp',d:6,r:{x:'Vrak habla por sí mismo por primera vez en semanas.',v:{vrak:2}},q:{x:'Queda un silencio incómodo.',v:{}}}
    ]},
    {p:'vrak',t:'Te lo advertí. Y nadie me escuchó.',op:[
      {t:'Callarte.',r:{x:'Vrak sigue igual. Más tarde Dorn se burla de él.',v:{vrak:-1}}},
      {t:'Decirle: “Cuando dices ‘te lo advertí’, siento que no vienes a ayudar y dejo de escuchar. Yo quiero escucharte.”',s:'ase',d:6,r:{x:'Vrak se queda callado un buen rato y luego asiente.',v:{vrak:2}},q:{x:'Lo dices demasiado duro. Vrak se levanta, herido.',v:{vrak:-1}}},
      {t:'Reconocer que tenía razón en la reunión y pedirle que lo diga de otra forma.',s:'emp',d:6,r:{x:'Vrak lo piensa. “Puedo intentarlo.”',v:{vrak:1}},q:{x:'No cambia nada.',v:{}}}
    ]}
  ],
  fin:E=>{E.m.vrakTregua=E.v.vrak>=6;return E.m.vrakTregua?'Antes de irse, Vrak te cuenta lo que sabía: en Altaluz existe la tregua de los tres días, una costumbre antigua. Durante tres días después de pedirla nadie ataca y se puede negociar. Tu padre la usó una vez para conseguir pastos.':'Vrak se levanta despacio y se guarda lo que iba a decir.';},
  cierre:'Escuchar activamente es preguntar, no interrumpir y repetir lo que entendiste. Ayudar a alguien a hacerse escuchar también es parte de escucharlo. Herramienta: el mensaje en primera persona (“cuando pasa esto, yo siento esto, necesito esto”).'
},
{
  id:7, titulo:'El crédito', fondo:'taller', foco:'zuzu', pj:['tamb','zuzu'],
  situacion:[
    {p:'narr',t:'Dorn le exige a Zuzu la versión final del ariete para el ataque. Ella lleva tres días “ajustando detalles”. Entras al taller: chispas, planos clavados en la pared y Zuzu sin levantar la vista.'},
    {p:'zuzu',t:'Si vienes a apurarme, la puerta está donde la dejaste.'},
    {p:'narr',t:'Sobre el banco, el ariete se ve terminado.'},
    {p:'zuzu',t:'Tú te diste cuenta, ¿verdad? En la reunión.',si:m=>m.zuzuVista}
  ],
  decisiones:[
    {p:'narr',t:'¿Cómo entras?',op:[
      {t:'Reclamarle el retraso: “Dorn está esperando.”',r:{x:'“Que espere.” Zuzu sigue trabajando sin mirarte.',v:{zuzu:-1}}},
      {t:'Preguntar con curiosidad por su trabajo: “¿Qué hace este mecanismo?”',s:'esc',d:4,r:{x:'Se anima y te explica cada pieza. Se le nota el orgullo.',v:{zuzu:1}},q:{x:'La pregunta suena superficial y responde con sarcasmo.',v:{}}},
      {t:'Decirle: “Sí, me di cuenta. Y no estuvo bien.”',s:'emp',d:5,req:'zuzuVista',r:{x:'Deja la herramienta sobre el banco. Por primera vez te mira de frente.',v:{zuzu:2}}}
    ]},
    {p:'zuzu',t:'Qué sorpresa, el jefe se acuerda de que existo.',op:[
      {t:'Responder con otro sarcasmo.',r:{x:'El ambiente se hiere. Zuzu aprieta los labios.',v:{zuzu:-1}}},
      {t:'Ir directo: “¿Quieres que diga en público que fue tuyo?”',s:'ase',d:5,r:{x:'Se queda sin sarcasmo. “Sí. Quiero.”',v:{zuzu:2}},q:{x:'Suena a reproche. Ella se ríe, sin humor.',v:{}}},
      {t:'Decirle: “Cuando retrasas las entregas, no sé si estás molesta o si hay un problema técnico, y el equipo paga. Necesito que me digas qué pasa.”',s:'con',d:4,r:{x:'Zuzu reconoce que lo estaba retrasando a propósito.',v:{zuzu:2}},q:{x:'Se pone a la defensiva: “No es tan simple.”',v:{}}}
    ]},
    {p:'narr',t:'Queda lo más importante: devolverle el crédito.',op:[
      {t:'No hacer nada y pedirle que entregue el ariete.',r:{x:'Lo entrega, pero sin ánimo. Algo quedó sin resolver.',v:{},m:{zuzuResentida:true}}},
      {t:'Nombrar a Zuzu como autora ante toda la banda en la siguiente reunión.',s:'lid',d:4,r:{x:'La banda lo escucha. Dorn queda expuesto.',v:{zuzu:2,dorn:-2}},q:{x:'Dorn lo niega y la banda queda dividida.',v:{}}},
      {t:'Hablar con Dorn en privado y pedirle que corrija la historia él mismo.',s:'con',d:5,r:{x:'Dorn reconoce a medias que “Zuzu ayudó”.',v:{zuzu:1}},q:{x:'Se ofende: “¿Ahora me juzgas tú?”',v:{dorn:-1}}},
      {t:'Preguntarle qué necesita para sentirse reconocida y acompañarla para que ella misma lo diga ante la banda.',s:'emp',d:6,r:{x:'Ensaya sus palabras contigo. Está nerviosa, pero lo hará.',v:{zuzu:3},m:{zuzuVoz:true}},q:{x:'Se pone nerviosa y no se atreve.',v:{zuzu:1}}}
    ]}
  ],
  cierre:'Zuzu sabe lo que vale; su problema es cómo lo reclama. Herramientas: pedir reconocimiento de forma directa y usar mensajes en primera persona. Diferencia clave: la comunicación pasivo-agresiva (ironía, retrasos, “sin querer”) frente a la asertiva (decir qué necesito).'
},
{
  id:8, titulo:'La víspera', fondo:'frontera', foco:'dorn', pj:['tamb','dorn','grakk','snik','mora','vrak','zuzu'],
  situacion:[
    {p:'narr',t:'Atardecer ante la muralla de Altaluz. La banda acampa a unos cientos de pasos, a la vista de las torres y las banderas. Es la última noche antes del ataque.'},
    {p:'dorn',t:'Atacamos al amanecer. Quien esté con la banda, está conmigo. Y el jefe tiene que decidir si de verdad está con nosotros o si prefiere seguir pensando.'},
    {p:'narr',t:'Todos te miran, pero ya no miran igual.'},
    {p:'narr',t:'Grakk se pone a tu lado, con el delantal todavía puesto.',si:(m,E)=>E.v.grakk>=6},
    {p:'narr',t:'Vrak se apoya en su bastón, a tu izquierda.',si:(m,E)=>E.v.vrak>=6},
    {p:'narr',t:'Zuzu se cruza de brazos junto a ti. Ya no es una pregunta.',si:(m,E)=>E.v.zuzu>=6},
    {p:'narr',t:'Al fondo se oye a Snik y a Mora discutiendo otra vez.',si:m=>m.smAcuerdo!=='si'}
  ],
  decisiones:[
    {p:'narr',t:'Todos esperan que hables.',op:[
      {t:'No dar discurso y dejar que Dorn siga hablando.',r:{x:'Dorn sigue y la banda lo escucha a él.',v:{dorn:2}}},
      {t:'Hablar con la verdad: “Tengo miedo. Todos lo tienen. Prefiero decirlo a esconderlo.”',s:'ase',d:5,r:{x:'La banda se queda en silencio. Nadie esperaba oírte decir eso.',v:{},va:1},q:{x:'La voz se te quiebra, pero se nota que es sincero.',v:{grakk:1}}},
      {t:'Hablar como jefe: dar la decisión y las razones.',s:'lid',d:5,r:{x:'Hablas con orden. Dorn no tiene respuesta inmediata.',v:{dorn:-1},va:1},q:{x:'Suenas a imitar a Dorn, y se nota.',v:{}}},
      {t:'Nombrar a cada uno por lo que aportó: Grakk, Snik y Mora, Vrak, Zuzu.',s:'emp',d:6,r:{x:'Cada uno levanta la cabeza al oír su nombre. Zuzu aguanta la respiración.',v:{},vm:1},q:{x:'Se te olvida alguien, y se nota.',v:{}}}
    ]},
    {p:'dorn',t:'Si no estás con el ataque, yo lidero.',op:[
      {t:'Ceder el mando: “Está bien, hazlo tú.”',r:{x:'Dorn sonríe y empieza a dar órdenes antes de que termines de hablar.',v:{},m:{cedioMando:true}}},
      {t:'Proponer que la banda vote.',s:'lid',d:4,r:{x:'Los que confían en ti se ponen a tu lado. Dorn acepta el resultado.',v:{dorn:1},va:1},q:{x:'La votación sale dividida y se oyen reproches.',v:{}}},
      {t:'Reconocer lo que Dorn tiene de razón y definir tu decisión: “Tienes razón en que hay que decidir. Mi decisión es esta.”',s:'con',d:6,r:{x:'Dorn te mira distinto. No sonríe, pero asiente.',v:{dorn:2}},q:{x:'Dorn insiste en que no estás listo.',v:{}}}
    ]},
    {p:'narr',t:'Es la última decisión antes del amanecer.',si:m=>!m.cedioMando,op:[
      {t:'Atacar al amanecer.',r:{x:'Se prepara el ataque. Nadie duerme.',v:{},m:{decisionFinal:'atacar'}}},
      {t:'Pedir la tregua de los tres días.',req:'vrakTregua',r:{x:'Sale un mensajero hacia Altaluz. Dorn aprieta la mandíbula, pero lo permite. Vrak sonríe por primera vez en semanas.',v:{vrak:1},m:{decisionFinal:'tregua'}}},
      {t:'Dejar que cada quien elija: quien quiera seguir a Dorn, que vaya con él.',r:{x:'La banda se mueve en la oscuridad. Unos se acercan a ti y otros a Dorn.',v:{},m:{decisionFinal:'dividir'}}}
    ]}
  ],
  cierre:'Liderar frente a un rival no es ganarle la discusión: es reconocer lo que tiene de cierto, sostener tu decisión y no atacar a la persona. Herramientas: autocontrol y manejo de la crítica.'
},
{
  id:9, titulo:'Amanecer en la frontera', fondo:'frontera', foco:'dorn', final:true, pj:['tamb','dorn','grakk','snik','mora','vrak','zuzu'],
  situacion:[
    {p:'narr',t:'El cielo se aclara sobre la muralla de Altaluz. La banda se alinea en silencio, lista para atacar.',si:m=>m.decisionFinal==='atacar'},
    {p:'narr',t:'Pasaron los tres días. Las puertas de Altaluz se abren apenas lo suficiente para que salga una delegación.',si:m=>m.decisionFinal==='tregua'},
    {p:'narr',t:'Al amanecer, la banda ya no es una sola. Cada grupo recoge sus cosas.',si:m=>m.decisionFinal==='dividir'},
    {p:'narr',t:'Dorn dio la orden de ataque antes de que despertaras del todo.',si:m=>m.cedioMando},
    {p:'narr',t:'Aparece una patrulla inesperada en el camino.'},
    {p:'mora',t:'Mora levanta la mano. Snik ve la señal y actúa rápido, y los dos se miran como un equipo.',si:m=>m.smAcuerdo==='si'},
    {p:'snik',t:'Funciona, pero con gritos entre Snik y Mora.',si:m=>m.smAcuerdo==='parcial'},
    {p:'snik',t:'Snik y Mora se pisan al reaccionar y alguien sale herido.',si:m=>m.smAcuerdo!=='si'&&m.smAcuerdo!=='parcial'},
    {p:'grakk',t:'Grakk lleva a los heridos a salvo y cuida de los que no pueden pelear.',si:(m,E)=>m.grakkReasignado&&E.v.grakk>=6},
    {p:'grakk',t:'Grakk, al frente, se queda paralizado.',si:(m,E)=>m.grakkFrente&&E.v.grakk<6},
    {p:'zuzu',t:'El artefacto de Zuzu abre el paso.',si:(m,E)=>E.v.zuzu>=6||m.zuzuVoz},
    {p:'zuzu',t:'El ariete falla “sin querer”. Zuzu mira hacia otro lado.',si:m=>m.zuzuResentida},
    {p:'vrak',t:'Vrak da un paso adelante y habla ante la guardia. La voz que nadie oía es la que ahora se escucha.',si:m=>m.decisionFinal==='tregua'&&m.vrakTregua},
    {p:'dorn',t:'Dorn está a tu lado, esperando tu orden.',si:(m,E)=>E.v.dorn>=5&&!m.cedioMando},
    {p:'dorn',t:'Dorn actúa por su cuenta, sin mirarte.',si:(m,E)=>E.v.dorn<5||m.cedioMando},
    {p:'narr',t:'Todo lo que construiste, o dejaste de construir, se decide ahora.'}
  ],
  decisiones:[]
}
];

const FINALES = {
  1:{t:'El colmillo que arde junto',x:E=>E.m.decisionFinal==='tregua'
    ? 'Vrak habla ante la guardia de Altaluz y hay tres días de negociación. La banda consigue pastos en el borde del valle, sin invadir el reino. Tamb ya no baja la mirada.'
    : 'La banda entra coordinada y con pocas bajas: Grakk cuida, Snik abre camino, Mora marca la señal, Zuzu abre la puerta y Dorn lidera la primera línea bajo tus órdenes. Tamb ya no baja la mirada.'},
  2:{t:'La banda dividida',x:'Al amanecer la banda se parte: unos se quedan con Tamb y otros se van con Dorn. Cada grupo sigue su camino, algunos con tristeza y otros con alivio. La unidad no se rompió en un día, se rompió en conversaciones que no tuvieron lugar.'},
  3:{t:'Traición desde adentro',x:'Dorn toma el mando y la banda ataca sin Tamb. Los que confiaban en él se quedan a su lado a pesar de todo. Todavía puede empezar de nuevo.'},
  4:{t:'Victoria vacía',x:E=>(E.m.smAcuerdo!=='si'
    ? 'Ganan la batalla, pero Snik y Mora no resolvieron lo suyo y uno de los dos cae en el momento clave.'
    : 'Ganan la batalla, pero Grakk se quiebra y se va después.')+' Tamb queda con un valle conquistado y una banda rota.'}
};
const CIERRE_JUEGO = ['¿Qué habilidad usaste más?','¿Qué conversación habrías hecho distinta?','¿Con qué personaje te identificaste?'];
const APRENDIZAJE = 'Cada escena trabaja una habilidad blanda.';
