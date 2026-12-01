const missions = [
 {title:"Descubre los conceptos",category:"Metodología, estrategia y técnica",emoji:"🧭",intro:"Primero, conozcan las ideas que orientan la enseñanza. Lean con atención y distingan cada concepto.",questions:[
  {q:"¿Qué es una metodología educativa?",opts:["Una forma organizada de orientar el proceso de enseñanza y aprendizaje.","Un material que se entrega a cada niño.","Una calificación al final de la clase."],a:0,why:"La metodología es el conjunto organizado de principios y formas de enseñar que orienta cómo se desarrolla el aprendizaje."},
  {q:"¿Qué es una técnica educativa?",opts:["El objetivo general de todo el año escolar.","Un procedimiento concreto que utiliza el docente para facilitar el aprendizaje.","El edificio donde se aprende."],a:1,why:"Una técnica es un procedimiento específico, como narrar un cuento, observar o realizar preguntas."},
  {q:"¿Cuál opción diferencia correctamente metodología, estrategia y técnica?",opts:["Son palabras que significan exactamente lo mismo.","La metodología orienta, la estrategia organiza acciones y la técnica concreta cómo realizarlas.","La técnica es más amplia que la metodología."],a:1,why:"La metodología es el marco general; la estrategia es el plan para alcanzar un propósito; la técnica es el procedimiento puntual."}
 ]},
 {title:"Métodos para aprender",category:"Metodologías en Educación Inicial",emoji:"🏫",intro:"En Educación Inicial se aprende haciendo, jugando, explorando y compartiendo. Identifiquen enfoques adecuados.",questions:[
  {q:"¿Qué metodología es especialmente adecuada para que los niños aprendan mediante experiencias lúdicas?",opts:["Aprendizaje basado en el juego.","Memorización de largas definiciones.","Copiar textos durante toda la jornada."],a:0,why:"El juego permite aprender de forma activa, motivadora y significativa, respetando los intereses y ritmos infantiles."},
  {q:"¿Qué enfoque permite que los niños investiguen una pregunta y elaboren un producto o solución?",opts:["Repetición mecánica.","Aprendizaje basado en proyectos.","Dictado permanente."],a:1,why:"En el aprendizaje basado en proyectos, los niños participan en una experiencia que parte de una pregunta o necesidad y culmina en un producto o resultado."},
  {q:"¿Qué debe considerar el docente al elegir una metodología para Educación Inicial?",opts:["Solo terminar rápido la actividad.","La edad, necesidades, intereses y ritmos de los niños.","Que todos hagan exactamente lo mismo sin adaptaciones."],a:1,why:"La metodología debe ser pertinente, flexible, inclusiva y adecuada al desarrollo infantil."}
 ]},
 {title:"Aprende jugando",category:"Aprendizaje basado en el juego",emoji:"🧸",intro:"¡A jugar! Descubran por qué el juego es una herramienta poderosa para aprender.",questions:[
  {q:"¿Cuál es una característica del aprendizaje basado en el juego?",opts:["Los niños participan activamente y aprenden mientras juegan.","El docente evita toda interacción.","Solo importa ganar y competir."],a:0,why:"El juego promueve participación activa, motivación, creatividad, interacción y aprendizaje significativo."},
  {q:"La docente entrega bloques para construir torres, contar piezas y comparar tamaños. ¿Qué está favoreciendo?",opts:["Únicamente el entretenimiento sin intención.","El aprendizaje mediante el juego y la exploración.","Una evaluación escrita."],a:1,why:"Los bloques son recursos didácticos que permiten trabajar nociones matemáticas, coordinación, creatividad y resolución de problemas."},
  {q:"¿Qué papel cumple el docente durante el juego educativo?",opts:["Controlar cada movimiento sin dejar decidir.","Observar, acompañar, proponer retos y facilitar experiencias.","Retirarse y no intervenir nunca."],a:1,why:"El docente prepara el ambiente, acompaña, observa y realiza intervenciones oportunas sin quitar protagonismo a los niños."}
 ]},
 {title:"Pequeños exploradores",category:"Descubrimiento y exploración",emoji:"🔍",intro:"La curiosidad abre caminos. En esta misión deberán reconocer el aprendizaje por descubrimiento y exploración.",questions:[
  {q:"¿En qué consiste el aprendizaje por descubrimiento y exploración?",opts:["En recibir todas las respuestas sin experimentar.","En aprender investigando, manipulando materiales y descubriendo relaciones.","En repetir una respuesta de memoria."],a:1,why:"Los niños construyen conocimientos al observar, manipular, probar, comparar y formular explicaciones."},
  {q:"Un niño mezcla agua con arena para observar qué sucede. ¿Qué proceso está realizando?",opts:["Experimentación y exploración.","Copia de información.","Dramatización."],a:0,why:"Está explorando materiales y observando los resultados de sus acciones para construir aprendizajes."},
  {q:"¿Cuál recurso didáctico favorece mejor la exploración?",opts:["Materiales seguros y variados para manipular, como hojas, agua, arena y recipientes.","Una hoja llena de definiciones para copiar.","Un premio que no se relaciona con la actividad."],a:0,why:"Los materiales concretos y seguros permiten observar características, comparar, clasificar y experimentar."}
 ]},
 {title:"Manos a la obra",category:"Aprendizaje basado en proyectos",emoji:"🧩",intro:"Un proyecto nace de una pregunta y se desarrolla con participación. Organicen las ideas.",questions:[
  {q:"¿Cuál podría ser el inicio de un proyecto en Educación Inicial?",opts:["Una pregunta cercana al interés de los niños, como: ¿cómo crecen las plantas?","Una lista de respuestas que deben memorizar.","Una actividad sin propósito ni relación."],a:0,why:"Los proyectos pueden partir de preguntas, intereses o situaciones significativas para los niños."},
  {q:"¿Qué actividad corresponde a un proyecto sobre las plantas?",opts:["Investigar semillas, sembrarlas, cuidarlas y observar su crecimiento.","Mirar una imagen una sola vez y terminar.","Copiar diez veces la palabra planta."],a:0,why:"Investigar, sembrar, cuidar y registrar cambios permite integrar experiencias y construir conocimientos."},
  {q:"¿Qué caracteriza al aprendizaje basado en proyectos?",opts:["El docente hace todo y los niños solo miran.","Los niños participan en un proceso de investigación y creación con un propósito.","No se utilizan recursos didácticos."],a:1,why:"El alumnado participa activamente, colabora, investiga y elabora un producto o resultado relacionado con el proyecto."}
 ]},
 {title:"La caja de herramientas docente",category:"Observación, preguntas y narración",emoji:"🧰",intro:"El docente cuenta con técnicas variadas para acompañar el aprendizaje. Identifiquen cuál utilizar en cada situación.",questions:[
  {q:"La maestra registra cómo un niño comparte los juguetes durante el juego. ¿Qué técnica utiliza?",opts:["Observación.","Dramatización.","Experimentación."],a:0,why:"La observación permite recoger información sobre comportamientos, habilidades e interacciones en situaciones reales."},
  {q:"¿Cuál es un ejemplo de pregunta abierta?",opts:["¿Es rojo?","¿Te gustó, sí o no?","¿Qué crees que pasará si ponemos la semilla al sol?"],a:2,why:"Las preguntas abiertas invitan a explicar, imaginar, argumentar y expresar ideas con libertad."},
  {q:"La docente cuenta un cuento usando diferentes voces y mostrando imágenes. ¿Qué técnica aplica?",opts:["Narración.","Trabajo colaborativo.","Observación."],a:0,why:"La narración comunica historias y experiencias mediante la palabra, la expresión y recursos visuales."}
 ]},
 {title:"El gran desafío",category:"Roles, dramatización, colaboración y experimentación",emoji:"🎭",intro:"Último tramo de la aventura. Reconozcan otras técnicas que enriquecen las experiencias de aprendizaje.",questions:[
  {q:"Los niños representan que están en un mercado y se turnan para vender y comprar. ¿Qué técnica utilizan?",opts:["Juego de roles.","Observación pasiva.","Lectura individual."],a:0,why:"En el juego de roles, los niños asumen personajes o funciones de situaciones de la vida cotidiana."},
  {q:"Un grupo representa una historia usando disfraces, gestos y movimientos. ¿Qué técnica es?",opts:["Preguntas abiertas.","Dramatización.","Clasificación."],a:1,why:"La dramatización representa situaciones o historias mediante expresión corporal, gestos, voz y movimiento."},
  {q:"Cuatro niños construyen juntos un puente con bloques y toman decisiones en equipo. ¿Qué técnica se destaca?",opts:["Trabajo colaborativo.","Trabajo aislado.","Memorización."],a:0,why:"El trabajo colaborativo implica cooperar, compartir ideas, asumir responsabilidades y alcanzar una meta común."},
  {q:"Los niños prueban qué objetos flotan o se hunden en un recipiente con agua. ¿Qué técnica están aplicando?",opts:["Narración.","Experimentación.","Dramatización."],a:1,why:"La experimentación permite probar ideas, observar resultados y aprender a partir de la experiencia directa."}
 ]}
];


// Música alegre generada con Web Audio API: no necesita descargar archivos.
let audioCtx = null, musicTimer = null, musicStep = 0, musicOn = false;
const melody = [659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 1046.50];
function tone(freq, duration = 0.22, volume = 0.035, wave = 'sine', delay = 0) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = wave; osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
  gain.gain.setValueAtTime(0.0001, audioCtx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + delay + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + delay); osc.stop(audioCtx.currentTime + delay + duration + 0.03);
}
function musicBeat() {
  if (!audioCtx || !musicOn) return;
  const note = melody[musicStep % melody.length];
  tone(note, 0.28, 0.018, 'triangle');
  if (musicStep % 4 === 0) tone([261.63, 196.00, 220.00, 174.61][Math.floor(musicStep / 4) % 4], 0.48, 0.012, 'sine');
  musicStep++;
}
async function startMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) { $('musicBtn').textContent = '🔇 Audio no disponible'; return; }
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') await audioCtx.resume();
  if (musicOn) return;
  musicOn = true; musicBeat(); musicTimer = window.setInterval(musicBeat, 360);
  $('musicBtn').textContent = '🎵 Música encendida'; $('musicBtn').setAttribute('aria-pressed', 'true');
}
function stopMusic() {
  musicOn = false; if (musicTimer) window.clearInterval(musicTimer); musicTimer = null;
  $('musicBtn').textContent = '🔇 Música apagada'; $('musicBtn').setAttribute('aria-pressed', 'false');
}
function toggleMusic() { if (musicOn) stopMusic(); else startMusic(); }
function answerSound(correct) {
  if (!audioCtx || !musicOn) return;
  if (correct) { tone(783.99, 0.16, 0.045, 'sine'); tone(987.77, 0.24, 0.04, 'sine', 0.13); }
  else { tone(293.66, 0.22, 0.025, 'triangle'); }
}

let teams = ["Equipo Arcoíris","Equipo Explorador"];
let scores = [0,0], activeTeam = 0, completed = new Set(), currentMission = 0, questionIndex = 0, selected = null, answered = false;
const $ = id => document.getElementById(id);
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});}
function saveTeams(){teams=[$('teamOne').value.trim()||"Equipo 1",$('teamTwo').value.trim()||"Equipo 2"];updateStats();$('saveTeamsBtn').textContent="✓ Equipos guardados";setTimeout(()=>$('saveTeamsBtn').textContent="Guardar equipos",1300);}
function updateStats(){$('totalStars').textContent=scores.reduce((a,b)=>a+b,0);$('completedCount').textContent=completed.size;}
function renderMap(){const strip=$('scoreStrip');strip.innerHTML=teams.map((t,i)=>`<div class="team-score ${i===activeTeam?'active-team':''}"><span>${i===activeTeam?'👉 ':''}${escapeHtml(t)}</span><span>⭐ ${scores[i]}</span></div>`).join('');$('missionMap').innerHTML=missions.map((m,i)=>`<button class="mission-card ${completed.has(i)?'done':''}" data-mission="${i}"><span class="mission-number">0${i+1}</span><span class="mission-emoji">${m.emoji}</span><h3>${m.title}</h3><p>${m.category}</p><span class="mission-status">${completed.has(i)?'✓ COMPLETADA':'▶ ENTRAR A LA MISIÓN'}</span></button>`).join('');document.querySelectorAll('[data-mission]').forEach(b=>b.addEventListener('click',()=>startMission(Number(b.dataset.mission))));$('mapProgress').textContent=`${completed.size} de 7 misiones completadas`;updateStats();}
function startMission(i){currentMission=i;questionIndex=0;selected=null;answered=false;showScreen('gameScreen');renderQuestion();}
function renderQuestion(){const m=missions[currentMission],q=m.questions[questionIndex];$('challengeVisual').textContent=m.emoji;$('challengeCategory').textContent=m.category.toUpperCase();$('challengeTitle').textContent=m.title;$('challengeIntro').textContent=m.intro;$('missionLabel').textContent=`MISIÓN ${currentMission+1} DE 7`;$('progressFill').style.width=`${(questionIndex/m.questions.length)*100}%`;$('turnPill').textContent=`Turno: ${teams[activeTeam]}`;$('questionNumber').textContent=`RETO ${questionIndex+1} DE ${m.questions.length}`;$('questionText').textContent=q.q;$('answerArea').innerHTML=q.opts.map((o,i)=>`<button class="answer-option" data-answer="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${o}</span></button>`).join('');document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>selectAnswer(Number(b.dataset.answer))));$('feedback').className='feedback hidden';$('feedback').textContent='';$('checkBtn').classList.remove('hidden');$('checkBtn').disabled=true;$('nextBtn').classList.add('hidden');$('checkBtn').textContent='Comprobar respuesta';selected=null;answered=false;}
function selectAnswer(i){if(answered)return;selected=i;document.querySelectorAll('[data-answer]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.answer)===i));$('checkBtn').disabled=false;}
function checkAnswer(){if(selected===null||answered)return;answered=true;const q=missions[currentMission].questions[questionIndex],good=selected===q.a;document.querySelectorAll('[data-answer]').forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add('correct');else if(i===selected)b.classList.add('wrong');});const fb=$('feedback');fb.className=`feedback ${good?'good':'bad'}`;fb.innerHTML=`${good?'⭐ ¡Muy bien! +10 puntos para '+escapeHtml(teams[activeTeam]):'💡 ¡Buen intento! La respuesta correcta está marcada.'}<br>${q.why}`;answerSound(good);if(good){scores[activeTeam]+=10;updateStats();} $('checkBtn').classList.add('hidden');$('nextBtn').classList.remove('hidden');$('nextBtn').textContent=questionIndex===missions[currentMission].questions.length-1?'Terminar misión ✓':'Siguiente reto →';}
function nextQuestion(){if(questionIndex<missions[currentMission].questions.length-1){questionIndex++;renderQuestion();}else{completed.add(currentMission);activeTeam=1-activeTeam;updateStats();if(completed.size===7){renderFinal();showScreen('finalScreen');}else{renderMap();showScreen('mapScreen');}}}
function renderFinal(){const sorted=scores[0]===scores[1]?'¡Empate! Los dos equipos son campeones.':`${escapeHtml(teams[scores[0]>scores[1]?0:1])} obtiene la mayor puntuación. ¡Felicitaciones!`;$('finalScores').innerHTML=teams.map((t,i)=>`<div class="final-score"><span>${escapeHtml(t)}</span><strong>⭐ ${scores[i]}</strong><span>puntos acumulados</span></div>`).join('');$('finalMessage').textContent=sorted;}
function restart(){scores=[0,0];activeTeam=0;completed=new Set();renderMap();showScreen('mapScreen');}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('musicBtn').addEventListener('click',toggleMusic);$('startBtn').addEventListener('click',()=>{startMusic();saveTeams();renderMap();showScreen('mapScreen');});$('saveTeamsBtn').addEventListener('click',saveTeams);$('howBtn').addEventListener('click',()=>$('howPanel').classList.toggle('hidden'));$('closeHow').addEventListener('click',()=>$('howPanel').classList.add('hidden'));$('backHomeBtn').addEventListener('click',()=>showScreen('homeScreen'));$('backMapBtn').addEventListener('click',()=>{renderMap();showScreen('mapScreen');});$('checkBtn').addEventListener('click',checkAnswer);$('nextBtn').addEventListener('click',nextQuestion);$('restartBtn').addEventListener('click',restart);$('finalMapBtn').addEventListener('click',()=>{renderMap();showScreen('mapScreen');});
updateStats();
