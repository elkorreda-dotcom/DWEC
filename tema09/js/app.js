/*
  Tarea 9 · DWEC · Reda EL Qourchi
  Laboratorio de eventos: formas de enganchar un evento, teclado, captura y burbujeo,
  delegación, expresiones regulares y cookies.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

// Forma 2: la propiedad onclick. Solo guarda UN manejador: la segunda asignación pisa a la primera
const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1(".onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1(".onclick", "segundo manejador");

// Forma 3: addEventListener. Los manejadores se suman, así que se ejecutan los dos
const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

// { once: true }: el navegador quita el manejador después del primer clic
document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  console.log("target:", e.target, "currentTarget:", e.currentTarget);
  anotar1("once: true", "solo responde al primer clic");
  // e.currentTarget es siempre el botón; e.target podría ser el icono <i> si pulso justo encima
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1 · registro limpio");
});


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

// Enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

// e.key: el carácter que sale ("a" o "A"); e.code: la tecla física ("KeyA" en los dos casos)
teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2 · key: ${e.key} · code: ${e.code}`);
});

// Solo cifras: las teclas especiales tienen nombres largos ("Backspace", "Tab"...) y no se bloquean
soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /^[0-9]$/.test(e.key);
  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · bloqueada la tecla ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});

// Atajo para toda la página: Esc limpia los registros y las etiquetas
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Ejercicio 2 · Esc: registros limpios");
  }
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget)
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

// Dos manejadores en cada caja: uno en la captura (baja) y otro en el burbujeo (sube)
document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  // Captura: true como tercer parámetro
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  // Burbujeo: sin tercer parámetro
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

// Crea un <li> como los del HTML. Sin addEventListener: de los clics se encarga la lista
function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.classList.add("btn-close");
  cerrar.setAttribute("aria-label", "Borrar");

  li.append(span, cerrar);
  ideas.append(li);
  console.log(`Ejercicio 4 · idea nueva: ${texto}`);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · idea vacía");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

idea.addEventListener("input", () => idea.classList.remove("is-invalid"));

// Delegación: el clic de cualquier <li> sube (burbujeo) hasta la lista
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }
  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4 · idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4 · idea tachada o destachada");
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
};

// Delegación: el evento input de cada campo sube hasta el formulario
document.querySelector("#comprobador").addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  document.querySelector("#patron").textContent = String(regla);

  const valor = campo.value.trim();
  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }
  const correcto = regla.test(valor);
  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);
  console.log(`Ejercicio 5 · ${campo.id}: «${valor}» → ${correcto}`);
});

// Ocultar teléfonos: con la g se buscan TODAS las coincidencias
document.querySelector("#ocultar").addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const telefonos = /[6789][0-9]{8}/g;

  const encontrados = texto.match(telefonos);         // null si no hay ninguno
  const total = encontrados === null ? 0 : encontrados.length;

  document.querySelector("#resultado5").textContent = texto.replace(telefonos, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Ejercicio 5 · teléfonos encontrados:", encontrados);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Crea o cambia UNA cookie (las demás siguen ahí)
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Devuelve el valor decodificado de la cookie, o null si no está
function leerCookie(nombre) {
  const trozo = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${nombre}=`));
  if (trozo === undefined) {
    return null;
  }
  // Todo lo que va detrás del primer "=" (aunque el valor tenga otro "=")
  return decodeURIComponent(trozo.slice(nombre.length + 1));
}

// Para borrarla: la misma cookie, vacía, con max-age=0 y el mismo path
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
  console.log(`Ejercicio 6 · cookie borrada: ${nombre}`);
}

// Pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Aplica lo que haya en las cookies: tema, formulario, saludo y document.cookie
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") ?? "claro";

  aplicarTema(tema);
  document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;
  nombre6.value = nombre ?? "";

  const saludo = document.querySelector("#saludo");
  if (nombre === null) {
    saludo.textContent = "No hay preferencias guardadas.";
  } else {
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  }

  document.querySelector("#verCookies").textContent = document.cookie === "" ? "(vacío)" : document.cookie;
  console.log("Ejercicio 6 · cookies:", document.cookie);
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 · nombre vacío: no se guarda nada");
    return;
  }
  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log(`Ejercicio 6 · guardado: ${nombre}, ${tema}`);
  mostrarPreferencias();
});

nombre6.addEventListener("input", () => nombre6.classList.remove("is-invalid"));

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  mostrarPreferencias();
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
