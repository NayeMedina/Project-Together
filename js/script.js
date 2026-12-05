function mostrarInicio() {

    document.getElementById("app").innerHTML = `
    <section id="boot-screen" class="screen">

        <div class="panel">

            <h1>RELATIONSHIP CONTROLLER</h1>

            <p class="version">
                Project Together v2.0
            </p>

            <div id="terminal-text"></div>

            <button id="start-btn" class="btn-industrial">
                ▶️ ENTER CONTROL PANEL
            </button>

        </div>

    </section>
    `;

    iniciarBoot();
}


function iniciarBoot() {

    const mensajes = [

        "[INFO] Initializing Relationship Controller...",
        "[ OK ] Loading memories...",
        "[ OK ] Loading smiles...",
        "[ OK ] Loading hugs...",
        "[ OK ] Loading PLC Modules...",
        "",
        "Searching Engineer...",
        "✔️ Eduardo",
        "",
        "Alias detected:",
        "❤️ Amorcito",
        "",
        "System Status:",
        "READY"

    ];

    const terminal = document.getElementById("terminal-text");
    const boton = document.getElementById("start-btn");

    let indice = 0;

    function escribirLinea(){

        if(indice >= mensajes.length){

            boton.classList.add("show");
            return;

        }

        const linea = document.createElement("p");

        linea.textContent = mensajes[indice];

        if(
            mensajes[indice].includes("✔️") ||
            mensajes[indice].includes("READY") ||
            mensajes[indice].includes("[ OK ]")
        ){
            linea.classList.add("success");
        }

        terminal.appendChild(linea);

        indice++;

        setTimeout(escribirLinea,700);

    }

    escribirLinea();

    boton.addEventListener("click", mostrarDashboard);

}

function mostrarDashboard(){

    document.getElementById("app").innerHTML = `

    <section class="screen">

        <div class="panel">

            <div class="topbar">

                <h2>RELATIONSHIP CONTROLLER</h2>

                <span class="online">● ONLINE</span>

            </div>

            <div class="dashboard">

                <div class="card">

                    <h3>Engineer 01</h3>

                    <p>Eduardo</p>

                </div>

                <div class="card">

                    <h3>Engineer 02</h3>

                    <p>Nayeli</p>

                </div>

                <div class="card">

                    <h3>Relationship</h3>

                    <p class="success">ONLINE ❤️</p>

                </div>

                <div class="card">

                    <h3>Version</h3>

                    <p>2 Months</p>

                </div>

                <div class="card">

                    <h3>PLC Status</h3>

                    <p class="success">CONNECTED</p>

                </div>

                <div class="card">

                    <h3>Heart Module</h3>

                    <p class="success">RUNNING</p>

                </div>

            </div>

            <button id="timelineBtn" class="btn-industrial">

                EVENT LOG →

            </button>

        </div>

    </section>

    `;

    document
        .getElementById("timelineBtn")
        .addEventListener("click", mostrarTimeline);

}
function mostrarTimeline(){

    document.getElementById("app").innerHTML = `

    <section class="screen">

        <div class="panel">

            <h1>EVENT LOG</h1>

            <p class="version">
                Relationship History
            </p>

            <div class="timeline">

                <div class="event">

                    <span>29 Marzo</span>
                    <h3>[SUCCESS]</h3>

                    <h3>Relationship Request</h3>

                    <p>
                        Eduardo asked Nayeli to be his girlfriend ❤️
                    </p>

                </div>

                <div class="event">

                    <span>01 Mayo</span>
                    <h3>[RUNNING]</h3>

                    <h3>Official Relationship</h3>

                    <p>
                        Project Together started.
                    </p>

                </div>
                <div class="event">

                    <span>01 Junio</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 1.0</h3>

                    <p>
                        Firsth Month ❤️.
                    </p>

                </div>

                <div class="event">

                    <span>01 Julio</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 2.0</h3>

                    <p>
                        Two months completed ❤️
                    </p>

                </div>
                <div class="event">

                    <span>01 Agosto</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 3.0</h3>

                    <p>
                        Three months completed ❤️
                    </p>

                </div>
                <div class="event">

                    <span>01 Septiembre</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 4.0</h3>

                    <p>
                        Four months completed ❤️
                    </p>

                </div>
                </div>
                <div class="event">

                    <span>01 Octubre</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 5.0</h3>

                    <p>
                        Five months completed ❤️
                    </p>

                </div>
                <div class="event">

                    <span>01 November</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 6.0</h3>

                    <p>
                        Six months completed ❤️
                    </p>

                </div>
                <div class="event">

                    <span>01 December</span>
                    <h3>[UPDATE]</h3>

                    <h3>Version 7.0</h3>

                    <p>
                        Seven months completed ❤️
                    </p>

                </div>
        
            <button id="plcBtn" class="btn-industrial">

                OPEN PLC CONTROLER →

            </button>

        </div>

    </section>

    `;
document
    .getElementById("plcBtn")
    .addEventListener("click", mostrarPLC);
    
    const eventos = document.querySelectorAll(".event");

    eventos.forEach((evento, indice)=>{

    evento.style.opacity="0";
    evento.style.transform="translateX(-40px)";

    setTimeout(()=>{

        evento.style.transition=".6s";
        evento.style.opacity="1";
        evento.style.transform="translateX(0)";

    },indice*500);

});
}
function mostrarPLC() {
    document.getElementById("app").innerHTML = `
    <div class="plc-container">
        <!-- BOTONES DE CONTROL -->
        <div class="plc-controls">
            <button id="monitorBtn" class="btn-industrial">🔍 MONITOR MODE</button>
            <button id="galleryBtn" class="btn-industrial">GALLERY →</button>
        </div>

        <div class="ladder">
            <!-- RUNG 1 -->
            <div class="rung" id="rung1">
                <span class="rail">|</span>
                <div class="contact" id="i00">I0.0 DAY OF FLOWERS</div>
                <div class="line"></div>
                <div class="coil" id="m00_c">M0.0 CONFESSION</div>
                <span class="rail">|</span>
            </div>

            <!-- RUNG 2 -->
            <div class="rung" id="rung2">
                <span class="rail">|</span>
                <div class="contact" id="m00_t">M0.0 CONFESSION</div>
                <div class="contact">I0.1 FIRST DATE</div>
                <div class="line"></div>
                <div class="coil" id="m01_c">M0.1 LOVE</div>
                <span class="rail">|</span>
            </div>

            <!-- RUNG 3 -->
            <div class="rung" id="rung3">
                <span class="rail">|</span>
                <div class="contact" id="m01_t">M0.1 LOVE</div>
                <div class="contact">I0.2 29_MARCH</div>
                <div class="line"></div>
                <div class="coil" id="q00_c">Q0.0 GIRLFRIEND</div>
                <span class="rail">|</span>
            </div>

            <!-- RUNG 4 -->
            <div class="rung" id="rung4">
                <span class="rail">|</span>
                <div class="contact" id="q00_t">Q0.0 GIRLFRIEND</div>
                <div class="contact">I0.3 01_MAY</div>
                <div class="line"></div>
                <div class="coil" id="db1_c">DB1 PROJECT_TOGETHER</div>
                <span class="rail">|</span>
            </div>

            <!-- RUNG 5 -->
            <div class="rung" id="rung5">
                <span class="rail">|</span>
                <div class="contact" id="db1_t">DB1 MEMORIES</div>
                <div class="contact">HUG</div>
                <div class="contact">KISS</div>
                <div class="contact">LAUGHTER</div>
                <div class="line"></div>
                <div class="coil" id="m10_c">M1.0 HAPPINESS</div>
                <span class="rail">|</span>
            </div>

            <!-- RUNG 6 -->
            <div class="rung" id="rung6">
                <span class="rail">|</span>
                <!-- CORRECCIÓN: Se cambió class="coil" a class="contact" -->
                <div class="contact" id="m10_t">M1.0 HAPPINESS</div>
                <div class="contact">TRUST</div>
                <div class="line"></div>
                <div class="coil" id="q10_c">Q1.0 FUTURE</div>
                <span class="rail">|</span>
            </div>
        </div>

        <!-- PANEL DE COMPILACIÓN -->
        <div class="compile">
            CPU 1511-1 PN<br>
            RUN <span id="cpu-status">🟢</span><br><br>
            Cycle Time........2 ms<br>
            Memory Usage......2 %<br>
            Communication.....ONLINE<br>
            Project...........Relationship Controller<br>
            DB1...............Loaded<br>
            OB1...............Running
        </div>
    </div>
    `;

    // Eventos vinculados directamente post-render
    document.getElementById("galleryBtn").addEventListener("click", mostrarGaleria);
    document.getElementById("monitorBtn").addEventListener("click", iniciarMonitoreo);
}

function iniciarMonitoreo() {
    const boton = document.getElementById("monitorBtn");
    boton.disabled = true;
    boton.textContent = "⚡ MONITORING...";
    document.getElementById("cpu-status").textContent = "🔵 (MONITOR)";

    // Limpiar simulaciones anteriores de forma segura
    const todos = document.querySelectorAll(".contact, .coil, .line");
    todos.forEach(el => el.classList.remove("activated-plc"));

    // --- RUNG 1 ---
    setTimeout(() => {
        document.getElementById("i00").classList.add("activated-plc");
    }, 400);
    setTimeout(() => {
        const contactosRung1 = document.querySelectorAll("#rung1 .contact");
        contactosRung1.forEach(c => c.classList.add("activated-plc"));
        document.querySelector("#rung1 .line").classList.add("activated-plc");
        document.getElementById("i00").classList.add("activated-plc");
        document.getElementById("m00_c").classList.add("activated-plc");
    }, 900);

    // --- RUNG 2 ---
    setTimeout(() => {
        document.getElementById("m00_t").classList.add("activated-plc");
    }, 1400);
    setTimeout(() => {
        const contactosRung2 = document.querySelectorAll("#rung2 .contact");
        contactosRung2.forEach(c => c.classList.add("activated-plc"));
        document.querySelector("#rung2 .line").classList.add("activated-plc");
        document.getElementById("m01_c").classList.add("activated-plc");
    }, 1900);

    // --- RUNG 3 ---
    setTimeout(() => {
        document.getElementById("m01_t").classList.add("activated-plc");
    }, 2400);
    setTimeout(() => {
        const contactosRung3 = document.querySelectorAll("#rung3 .contact");
        contactosRung3.forEach(c => c.classList.add("activated-plc"));
        document.querySelector("#rung3 .line").classList.add("activated-plc");
        document.getElementById("q00_c").classList.add("activated-plc");
    }, 2900);

    // --- RUNG 4 ---
    setTimeout(() => {
        document.getElementById("q00_t").classList.add("activated-plc");
    }, 3400);
    setTimeout(() => {
        const contactosRung4 = document.querySelectorAll("#rung4 .contact");
        contactosRung4.forEach(c => c.classList.add("activated-plc"));
        document.querySelector("#rung4 .line").classList.add("activated-plc");
        document.getElementById("db1_c").classList.add("activated-plc");
    }, 3900);

    // --- RUNG 5 ---
    setTimeout(() => {
        document.getElementById("db1_t").classList.add("activated-plc");
        const contactosRung5 = document.querySelectorAll("#rung5 .contact");
        contactosRung5.forEach(c => c.classList.add("activated-plc"));
    }, 4400);
    setTimeout(() => {
        document.querySelector("#rung5 .line").classList.add("activated-plc");
        document.getElementById("m10_c").classList.add("activated-plc");
    }, 4900);

    // --- RUNG 6 ---
    setTimeout(() => {
        document.getElementById("m10_t").classList.add("activated-plc");
        const contactosRung6 = document.querySelectorAll("#rung6 .contact");
        contactosRung6.forEach(c => c.classList.add("activated-plc"));
    }, 5400);
    setTimeout(() => {
        document.querySelector("#rung6 .line").classList.add("activated-plc");
        document.getElementById("q10_c").classList.add("activated-plc");
    }, 5900);

    // Resetear entorno de control
    setTimeout(() => {
        boton.disabled = false;
        boton.textContent = "🔍 MONITOR MODE";
        document.getElementById("cpu-status").textContent = "🟢 RUN";
    }, 6500);
}
function mostrarGaleria() {
    document.getElementById("app").innerHTML = `
    <section class="screen">
        <div class="panel">
            <h1>MEMORIES</h1>
            <p class="version">Evidence Database</p>

            <div class="gallery">
                <div class="photo">
                    <img src="img/foto1.jpeg" class="foto-entera">
                    <p>📍Donde todo comenzó.</p>
                </div>

                <div class="photo">
                    <img src="img/foto2.jpeg">
                    <p>☕ Nuestra primera salida.</p>
                </div>

                <div class="photo">
                    <img src="img/foto3.jpeg">
                    <p>🎤 Sin miedo a nada.</p>
                </div>

                <div class="photo">
                    <video id="gallery-video" controls muted playsinline width="100%">
                        <source src="img/foto4.mp4" type="video/mp4">
                    </video>
                    <p>😂 Tu sonrisa favorita.</p>
                </div>

                <div class="photo">
                    <img src="img/foto5.jpeg">
                    <p>❤️ Nosotros.</p>
                </div>

                <div class="photo">
                    <img src="img/foto6.jpeg">
                    <p>∞ Y apenas comenzamos.</p>
                </div>
            </div>

            <button id="letterBtn" class="btn-industrial">LETTER →</button>
        </div>
    </section>
    `;
document
.getElementById("letterBtn")
.addEventListener("click",mostrarCarta);
    // 1. Asignar evento al botón de la carta
    document.getElementById("letterBtn").addEventListener("click", mostrarCarta);

    // 2. Seleccionar el video AHORA que ya existe en el DOM
    const video = document.getElementById("gallery-video");

    // 3. Configurar los eventos de reproducción interactiva
    if (video) {
        video.addEventListener("mouseenter", () => {
            video.play().catch(error => {
                console.log("La reproducción automática fue bloqueada por el navegador:", error);
            });
        });

        video.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0; // Reinicia el video al salir
        });
    }
}
function mostrarCarta(){

document.getElementById("app").innerHTML=`

<section class="screen">

<div class="panel">

<h1>PERSONAL MESSAGE</h1>

<p class="version">
Only for Eduardo ❤️
</p>

<div id="carta" class="carta"></div>
<!-- Contenedor para el reproductor de Spotify (Fuera del script de máquina de escribir) -->
            <div style="margin-top: 30px; display: flex; justify-content: center;">
                <iframe style="border-radius:12px; max-width: 500px;" 
                        src="https://open.spotify.com/embed/track/02bKaAG61tMw9c63fzKXal?utm_source=generator&theme=0" 
                        width="100%" height="152" frameBorder="0" allowfullscreen="" 
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                        loading="lazy">
                </iframe>
            </div>

<br><br>

<button id="finalBtn" class="btn-industrial"> CHANGELOG →</button>
</div>
</section>
`;

const texto=`
Hola amorcito...

Hace unos meses jamás imaginé que aquel chico  que impartía un curso de PLC terminaría convirtiéndose en la persona que más feliz me hace.

Todo comenzó cuando te presentaste, en las conversaciones en la oficina y poco a poco descubrí que contigo podía ser completamente yo.

Me encanta que me hagas reír, que me hagas sentir segura con un abrazo, que pueda apagar mi cerebro cuando estoy contigo y simplemente disfrutar el momento.

Recuerdo la salida a Guanajuato, nuestra primera cita en la plaza, el karaoke cantando "Sin miedo a nada" y ese momento en el estacionamiento cuando me preguntaste:

"Naye... ¿te gustaría ser mi novia?"

Han pasado solamente dos meses oficialmente, pero ya tenemos muchísimos recuerdos que guardar.

Gracias por cada abrazo, por cada beso donde me inflas los cachetes jaja, por hacerme sonreír incluso con las cosas más simples y por convertir los días normales en días especiales.

Espero que este sea apenas el comienzo del proyecto más bonito que podamos construir juntos.

Con amor...

Nayesita ❤️

`;

escribirCarta(texto);

document
.getElementById("finalBtn")
.addEventListener("click",mostrarChangelog);

}
function mostrarChangelog(){

    document.getElementById("app").innerHTML = `

    <section class="screen">

        <div class="panel">

            <h1>CHANGELOG.md</h1>

            <p class="version">
                Project Together Updates
            </p>

            <div class="event">

                <span>Version 3.0 · 01 August 2026</span>

                <h3>[RELEASED]</h3>

                <p><strong>Status:</strong> Released ✅</p>

                <br>

                <h3>❤️ New Memory</h3>

                <p>
                Este mes conociste a mis amigos. Pasamos una tarde muy agradable entre pláticas, risas y buena compañía. Me hizo muy feliz verte convivir con las personas que son importantes para mí.
                </p>

                <br>

                <h3>☕ Favorite Moment</h3>

                <p>
                Aunque solo tengamos una foto de nuestras bebidas, cada vez que la vea recordaré esa tarde. También ame ser parte de la eleccion de tú outfit y que me mandaras tus fotitos posando.
                </p>

                <br>

                <img src="img/bebidas.jpeg" class="memory-photo">

                <br><br>

                <h3>Release Notes</h3>

                <p>

                <li>Eduardo met my friends.</li>
                <li>New memory unlocked.</li>
                <li>Relationship continues running ❤️</li>

                </p>

            </div>

            <br>
            <div class="event">

                <span>Version 4.0 · 01 September 2026</span>

                <h3>[RELEASED]</h3>

                <p><strong>Status:</strong> Released ✅</p>

                <br>

                <h3>❤️ New Memory</h3>

                <p>
                En este mesesito pasaron varias cosas bellas como:<br>
                <li>Viajaste a ver a tu fam y supieron de mi.❤️</li><br>
                <li>Me regalaste floresitas de sorpresa. +1,000 de aura como dice la chaviza jajaja❤️</li><br>
                <li>Fuimos a la primera reunión con mi fam.❤️</li><br>
                <li>Encontramos dos esferas del dragón.</li>
                </p>

                <br>

                <h3>☕ Favorite Moments</h3>

                <p>
                En esta ocasión todos los momentos fueron especiales, el que pensaras en que a mi me gustan mucho las florecitas y me las regalaras me hizo sentir especial.
                Que tu fam supiera de mi, aunque te falto un pequeño detalle jajaja, pero lo importante es que ya saben de mi y eso me agrada mucho.
                Fue divertido ir a la reunión con mi fam, me sentí muy agustito y creo que la pasamos bien aunque casi nos cae un rayo.
                Y por ultimo, encontrar las esferas del dragón jaja me hizo muy feliz verte feliz en esta actividad que nos gusta a los dos. Niño de 339 meses y niña de 321 meses buscando las esferas del dragon.❤️
                </p>

                <br>

                <div class="favorite-gallery">

                    <img src="img/floresSorpresa.jpeg" class="memory-photo">

                    <img src="img/primeraReunionFam.jpeg" class="memory-photo">

                    <img src="img/busquedaEsferas.jpeg" class="memory-photo">

                </div>

                <br><br>

                <h3>Release Notes</h3>

                <p>
                <li>Family Integration completed ❤️</li>
                <li>Surprise flowers received 🌸 +1000 aura</li>
                <li>Dragon Balls Mission completed 🔮</li>
                <li>First family meeting unlocked ❤️</li>
                <li>New adventures added to Project Together</li>
                <li>⚠️ Warning: Almost struck by lightning 😅</li>

                </p>

            </div>

            <br>

             <br>
            <div class="event">

                <span>Version 5.0 · 01 October 2026</span>

                <h3>[RELEASED]</h3>

                <p><strong>Status:</strong> Released ✅</p>

                <br>

                <h3>❤️ New Memory</h3>

                <p>
                Fue un mesesito productivo mi amorcito, hicimos:<br>
                <li>Fuimos al cumpleaños de Gera</li><br>
                <li>Grandes fotos de los 80´s</li><br>
                <li>Fuimos a la fiestita de mi colonia, comimos rico</li><br>
                <li>Comimos pozole.</li>
                <li>Me hiciste un video romantico jaja.</li>
                <li>Me regalaste flores amarillas, Lilys, mis favoritas.</li>
                <li>Y muchas otras saliditas a buscar cosos.</li>
                <li>Te estoy preparando una sorpresa, ya quiero ver tu reaccion.❤️</li>
                </p>

                <br>

                <h3>☕ Favorite Moments</h3>

                <p>
                Ame mucho verte cantar y ser maestro de ceremonias en el cumpleaños de Gera, las fiestitas contigo siempre son divertidas. Tambien nuestra fotito de los 80´s 
                tenemos estilo mi amorcito jaja. Experimentaste por primera vez la fiesta de mi colonia, tal vez nos falto subir a los jueguitos pero comimos muy rico.
                Mi parte fav de este mes fue cuando me acompañaste en un dia muy importante para mi, te agradezco que fueras conmigo a misa y a comer con mi fam,
                el que estuvieras presente me hizo sentir acompañada y feliz entre la nostalgia del día.
                El video jajaja, tu novio es ingeniero?, pues... jaja, amo esos detalles mi amorcito.
                Gracias por las florecitas amarillas, que bello es que no dejes que sea espectadora, me encanta que me hagas sentir especial, aprecio mucho el esfuerzo mi amor
                porque aunque no tuvieras claro el porque se hace aun asi lo hiciste jaja.
                Para este punto ya viste la sorpresa que te hice, me falto tomarte fotito jeje pero me alegra que te hayan gustado tus carritos, con amor siempre,
                mientras yo exista tu jamas seras espectador, siempre seras protagonista de mi vida y de mis detalles, te amo mucho mi amorcito, gracias por un mes mas.❤️
                </p>

                <br>

                <div class="favorite-gallery">
                    <video class="memory-video" controls>
                    <source src="img/karaokeConGera.mp4" type="video/mp4">
                    </video>
                    <img src="img/cumpdeGera.jpeg" class="memory-photo">
                    <img src="img/80´s.jpeg" class="memory-photo">
                    <img src="img/fiestadeColonia.jpeg" class="memory-photo">
                    <img src="img/fiestaMexicana.jpeg" class="memory-photo">
                    <video class="memory-video" controls>
                    <source src="img/videoRomantico.mp4" type="video/mp4">
                    </video>
                    <img src="img/floresAmarillas.jpeg" class="memory-photo">

                </div>

                <br><br>

                <h3>Release Notes</h3>

                <p>
                <li>80s Photo Session unlocked 📸</li>
                <li>Gera's Birthday Event completed 🎂</li>
                <li>First Neighborhood Fair experience unlocked 🎡</li>
                <li>Pozole Event completed</li>
                <li>Romantic Video successfully delivered ❤️</li>
                <li>Yellow Lilies added to the flower collection 🌼</li>
                <li>New adventures and spontaneous outings added ✨</li>
                <li>Secret Surprise successfully delivered 🎁❤️</li>
                </p>

            </div>

            <br>
            <div class="event">

                <span>Version 6.0 · 01 November 2026</span>

                <h3>[RELEASED]</h3>

                <p><strong>Status:</strong> Released ✅</p>

                <br>

                <h3>❤️ New Memory</h3>

                <p>
                Memories: <br>
                <li>Tuvimos la pequeña cena romantica</li><br>
                <li>Me cortaste el felco</li><br>
                <li>Fuimos a la fiesta de titulación de Glo</li><br>
                <liComimos chilaquiles rellenos con mi fam</li>
                <li>Y muchas cosas mas de las que no tomamos evidencia jaja</li>
                <li>Intentamos buscar un disfraz y fracasamos en el intento jaja</li>
                <li>Nos falta la fiesta de J¿Hallowen y celebración del fercho</li>
                <li>Prometo añadirlos despues.❤️</li>
                </p>

                <br>

                <h3>☕ Favorite Moments</h3>

                <p>
                Hola amorcito, este mes ha sido un poco diferente porque hemos vivido cambios, me mude a los Guanajuatos y tu pronto estarás en la misma situación,
                esta vez voy a escribir un poco como si fuera un diario jaja, bueno creo que siempre lo hago pero esta vez es más especial porque quiero decirte que 
                estoy orgullosa de ti por el paso que diste, que se que sera para bien, debo decir que me emociona verte crecer, quiero ser parte de esos procesos siempre,
                tambien se que seran muchos para ambos y con un poco de dificultad, puede ser, pero quiero que sepas que estaré ahi siempre para apoyarte.❤️
                ¿Ya mencioné que me gusta mucho oirte cantar?, tambien amo grabarte mientras lo haces y tomar fotitos cuando estas distraído, deseo que podamos
                seguir compartiendo karaokes y fiestitas juntos, gracias por ser mi acompañante siempre. Nuestra cenita de aniversary que parecia más altar de muertos segun
                la encuesta jajaja, ame los adornos, el acomodo pero amo todo mientras se trate de ti, de estar contigo. Amorcito me cortaste el cabello, grandes dones descubiertos.
                Pido perdón porque esta vez estará un poco incompleta la actualización pero prometo que añadire lo que falta.
                Feliz 6th month mi vida.❤️

                </p>

                <br>

                <div class="favorite-gallery">
                    <video class="memory-video" controls>
                    <source src="img/karaokeGlo.mp4" type="video/mp4">
                    </video>
                    <img src="img/fiestaGlo.jpeg" class="memory-photo">
                    <img src="img/desayunoChilaquiles.jpeg" class="memory-photo">
                    <img src="img/altardemuertos.jpeg" class="memory-photo">
                    <video class="memory-video" controls>
                    <source src="img/corteCabello.mp4" type="video/mp4">
                    </video>

                </div>
                <br>

                <br><br>
                <h3>Release Notes</h3>

                <p>
                <li>Six-month anniversary unlocked</li>
                    <li>Romantic dinner completed</li>
                    <li>New haircut skill discovered</li>
                    <li>Graduation celebration attended</li>
                    <li>Family breakfast completed</li>
                    <li>Karaoke memories saved</li>
                    <li>New life chapter: loading...</li>
                    <li>More memories pending documentation</li>
                </p>

            </div>
            <br>
            
            <br>
            <div class="event">

                <span>Version 7.0 · 01 December 2026</span>

                <h3>[RELEASED]</h3>

                <p><strong>Status:</strong> Released ✅</p>

                <br>

                <h3>❤️ New Memory</h3>

                <p>
                Memories: <br>
                <li>31/01 en Gto con amigos</li><br>
                <li>Fuimos a la plaza y nos tomamos fotitos en elarbolito </li><br>
                <li>Fuimos a la fiestita de Danna</li><br>
                <li>Fuimos a la fiestita de Axel (aunque creo que aqui no tomamos fotitos jeje)</li>
                <li>Y mi fav. festejamos mi cumpleaños juntos❤️ </li>
                <li>Tuvimos salida de noche para celebrar tambien </li>
                <li>Al dia siguiente fuimos a almorzar, comimos heladito y volvimos a subir al pipila </li>
                </p>

                <br>
                <h3>☕ Favorite Moments</h3>
                <p>
                Amorcito este mes fue muy especial, bueno creo que siempre digo eso jaja pero es real, cada mes contigo es especial,
                pero tu sabes que este es mi fav porque es mi cump, agradezco de todo corazón que estuvieras presente, otra primera vez
                para mi el celebrar de esta forma mi cump, gracias por ayudarme en las decoraciones, por tus regalitos preciosos que me encantaron,
                por tu compañia, por tus abrazos, por tus besitos, por tu amor y por hacerme sentir especial este dia y todos.
                Este mesesito fue un poco mucho de drama para mi y tambien agradezco que siempre escuches y me animes en esos momentos, lo guardo en
                mi corazoncito my love, gracias infinitas.
                Me encantan los nuevos recuerdos que estamos creando en mi ciudad fav, bueno hasta el momento es mi fav jaja.
                Te dejo aqui mis fotos tuyas favoritas, eres el mas guapo mi amorcito, me gustas muuuuucho muchoooooo de verdad. 
                Amo los momentos a solas y los compartidos con amigos y mi fam, gracias por ser parte mi vida.
                Otro mes de aventuras y recuerdos que se van sumando a nuestra historia.
                Te amoooooooo en demasía.❤️

                </p>

                <br>
                <div class="favorite-gallery">
                    <img src="img/fotofav31.jpeg" class="memory-photo horizontal">
                    <img src="img/dormidos.jpeg" class="memory-photo horizontal">
                    <img src="img/fotodiademuertos1.jpeg" class="memory-photo">
                    <img src="img/fotodiademuertos2.jpeg" class="memory-photo">
                    <img src="img/comiendoboneless.jpeg" class="memory-photo">
                    <img src="img/fotofavarbolito.jpeg" class="memory-photo">
                    <img src="img/cumpledanna.jpeg" class="memory-photo horizontal">
                    <img src="img/fotofavdecump.jpeg" class="memory-photo">
                    <img src="img/cumpdenoche.jpeg" class="memory-photo">
                    <img src="img/fotofavdenoche.jpeg" class="memory-photo">
                    <img src="img/heladito.jpeg" class="memory-photo">
                    <img src="img/fotoengelato.jpeg" class="memory-photo">
                </div>
                <br>

                <br><br>
                <h3>Release Notes</h3>
                <p>
                <li>Six-month anniversary unlocked</li>
                    <li>Guanajuato Friends Trip completed 🏙️</li>
                    <li>Christmas Tree Photo Session unlocked 🎄📸</li>
                    <li>Danna's Birthday Event attended 🎉</li>
                    <li>Axel's Birthday Event attended 🎂</li>
                    <li>Nayeli's Birthday Celebration unlocked 🎁❤️</li>
                    <li>Birthday Night Party completed 🥳</li>
                    <li>Post-Birthday Ice Cream Mission completed 🍦</li>
                    <li>El Pípila Summit conquered again ⛰️</li>
                    <li>New memories added to Project Together ❤️</li>
                </p>

            </div>
            <br>

            <div class="event status">

                <span>Version 8.0</span>

                <h3>[PENDING]</h3>
                <p>01 Enero 2027</p>

                <p>Waiting for another smile...</p>

            </div>
            <div class="event status">

                <span>Version 9.0</span>

                <h3>[PENDING]</h3>
                <p>01 Febrero 2027</p>

                <p>To be continued...</p>

            </div>
            <div class="event status">

                <span>Version 10.0</span>

                <h3>[PENDING]</h3>
                <p>01 Marzo 2027</p>

                <p>Future update pending...</p>

            </div>

            <div class="event status">

                <span>Version 11.0</span>

                <h3>[PENDING]</h3>
                <p>01 Abril 2027</p>

                <p>One more update to go...</p>

            </div>

            <div class="event status">

                <span>Version 12.0</span>

                <h3>[TARGET]</h3>
                <p>01 Mayo 2027</p>

                <p>❤️ First Anniversary ❤️</p>

            </div>

            <div class="final-module">

           <p class="end-text">
            CHANGELOG COMPLETE
            <br>
             07 / 12 Versions Installed<br>
             Every month unlocks a new memory...
            </p>

         <button id="finalBtn" class="btn-industrial">
             EXECUTE FINAL PROGRAM →
        </button>

        </div>
        </div>

    </section>

    `;
    document
    .getElementById("finalBtn")
    .addEventListener("click", mostrarFinal);

}
function escribirCarta(texto){

const carta=document.getElementById("carta");

let i=0;

function escribir(){

if(i<texto.length){

carta.innerHTML+=texto.charAt(i);

i++;

setTimeout(escribir,35);

}

}

escribir();

}
function mostrarFinal(){

document.getElementById("app").innerHTML=`

<section class="screen">

<div class="panel terminal">

<h1>PROJECT TOGETHER</h1>

<p class="version">
Relationship Compiler v2.0
</p>

<div id="compileText"></div>

</div>

</section>

`;

const pasos=[

"Compiling Project Together...",
"",
"[ OK ] Memories loaded",
"[ OK ] Hugs loaded",
"[ OK ] Kisses loaded",
"[ OK ] Laughs loaded",
"[ OK ] Trust verified",
"",
"Checking future...",
"",
"██████░░░░░░░░░░ 35%",
"",
"████████████░░░░ 75%",
"",
"████████████████ 100%",
"",
"BUILD SUCCESSFUL ❤️"

];

const contenedor=document.getElementById("compileText");

let i=0;

function escribir(){

if(i>=pasos.length){

setTimeout(pantallaFinal,1500);

return;

}

const p=document.createElement("p");

p.textContent=pasos[i];

if(pasos[i].includes("[ OK ]") || pasos[i].includes("SUCCESSFUL"))
p.classList.add("success");

contenedor.appendChild(p);

i++;

setTimeout(escribir,600);

}

escribir();

}
function pantallaFinal(){

document.getElementById("app").innerHTML=`

<section class="screen">

<div class="panel">

<h1>PROJECT TOGETHER.exe</h1>

<p class="version">
Running...
</p>

<h2 style="color:#3FB950">
❤️ STATUS: RUNNING
</h2>

<br>

<p>
Este proyecto inició oficialmente el
<b>1 de mayo de 2026.</b>
</p>

<br>

<h3 id="contador"></h3>

<br><br>

<p style="font-size:22px">

"No sé cuánto dure nuestra historia...

pero sí sé que quiero seguir programándola contigo."

</p>

<br>

<p>

Con amor,

<b>Nayesita❤️</b>

<b>Felices 2 meses amorcito❤️</b>

</p>
<p>
</p>
<br>
<p>
Property of 
</p>
<p>
<b>❤️ Nayeli Medina ❤️</b>
</p>
</br>

<div class="cpu-control">
    <br><p>CPU CONTROL</p></br>
    <button id="restartBtn"
    class="btn-industrial">
        RESTART PROGRAM →
    </button>
</div>

</div>
</section>

`;

actualizarContador();

setInterval(actualizarContador,1000);

document
.getElementById("restartBtn")
.addEventListener("click", reiniciarProyecto);

}

function actualizarContador() {

    const contador = document.getElementById("contador");

    if (!contador) return;

    const inicio = new Date("2026-05-01T00:00:00");
    const ahora = new Date();

    const diferencia = ahora - inicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    contador.textContent =
        `${dias} días ${horas} horas ${minutos} minutos ${segundos} segundos juntos ❤️`;

}
function reiniciarProyecto(){

    document.getElementById("app").innerHTML = `

    <section class="screen">

        <div class="panel">

            <h1>PROJECT TOGETHER.exe</h1>

            <div id="terminal"></div>

        </div>

    </section>

    `;

    const terminal = document.getElementById("terminal");

    const mensajes = [

        "Stopping CPU...",
        "Resetting Memory...",
        "Loading Main OB1...",
        "Checking DB1...",
        "Starting Inputs...",
        "Starting Outputs...",
        "CPU Status: RUN",
        "",
        "Launching Project Together..."

    ];

    mensajes.forEach((mensaje, i)=>{

        setTimeout(()=>{

            terminal.innerHTML += `<p>> ${mensaje}</p>`;

        }, i*700);

    });

    setTimeout(()=>{

        mostrarInicio();

    }, mensajes.length*700 + 500);

}
mostrarInicio();