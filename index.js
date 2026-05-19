const inp_tarea = document.getElementById("inp_tarea");
const botonEnviar = document.getElementById("btn_enviar");
const listado = document.getElementById("listado");
const cantidad = document.getElementById("cantidad");
const cant_completadas = document.getElementById("cant_completadas");
const cant_pendientes = document.getElementById("cant_pendientes");
const btn_dark = document.getElementById("btn_dark");
const emptyMsg = document.getElementById("empty-msg");
const botonesFilter = document.querySelectorAll(".filters button");


let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// sessionStorage del filtro activo
let filtroActivo = sessionStorage.getItem("filtroActivo") || "todas";

// modo oscuro persistente
if (localStorage.getItem("darkMode") === "true") {
  document.documentElement.classList.add("dark");
  btn_dark.textContent = "Modo claro";
}

// se guarda en localstorage
function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

// contadores
function actualizarContadores() {
  const total       = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes  = total - completadas;
  cantidad.textContent         = total;
  cant_completadas.textContent = completadas;
  cant_pendientes.textContent  = pendientes;
}

// se renderiza segun el filtro
function renderizar() {
  listado.innerHTML = "";

  let visibles = tareas;
  if (filtroActivo === "pendientes")  visibles = tareas.filter(t => !t.completada);
  if (filtroActivo === "completadas") visibles = tareas.filter(t =>  t.completada);

  emptyMsg.style.display = visibles.length === 0 ? "block" : "none";

  visibles.forEach(tarea => {
    const li = crearElementoLi(tarea);
    listado.appendChild(li);
  });

  actualizarContadores();

  botonesFilter.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filtro === filtroActivo);
  });
}

// cracion li
function crearElementoLi(tarea) {
  const li = document.createElement("li");
  if (tarea.completada) li.classList.add("completada");

  // checkbox
  const check = document.createElement("input");
  check.type = "checkbox";
  check.checked = tarea.completada;
  check.onchange = () => {
    tarea.completada = check.checked;
    guardarTareas();
    renderizar();
  };

  // tarea
  const span = document.createElement("span");
  span.className = "texto-tarea";
  span.textContent = tarea.texto;

  // boton editar
  const btnEditar = document.createElement("button");
  btnEditar.className = "btn-editar";
  btnEditar.textContent = "✎";
  btnEditar.title = "Editar";
  btnEditar.onclick = () => activarEdicion(li, tarea, span, btnEditar);

  // boton eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn-eliminar";
  btnEliminar.textContent = "×";
  btnEliminar.title = "Eliminar";
  btnEliminar.onclick = () => {
    tareas = tareas.filter(t => t.id !== tarea.id);
    guardarTareas();
    renderizar();
  };

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(btnEditar);
  li.appendChild(btnEliminar);
  return li;
}

// edicion
function activarEdicion(li, tarea, span, btnEditar) {
  const input = document.createElement("input");
  input.className = "edit-input";
  input.value = tarea.texto;

  li.replaceChild(input, span);
  btnEditar.textContent = "✓";
  input.focus();

  const guardarEdicion = () => {
    const nuevoTexto = input.value.trim();
    if (nuevoTexto) tarea.texto = nuevoTexto;
    guardarTareas();
    renderizar();
  };

  btnEditar.onclick = guardarEdicion;
  input.onkeydown = (e) => { if (e.key === "Enter") guardarEdicion(); };
}

// agregar tarea
botonEnviar.onclick = () => {
  const texto = inp_tarea.value.trim();
  if (!texto) return;

  const nuevaTarea = {
    id: Date.now(),
    texto: texto,
    completada: false
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizar();

  inp_tarea.value = "";
  inp_tarea.focus();
};

// enter para agregar
inp_tarea.onkeydown = (e) => { if (e.key === "Enter") botonEnviar.click(); };


botonesFilter.forEach(btn => {
  btn.onclick = () => {
    filtroActivo = btn.dataset.filtro;
    sessionStorage.setItem("filtroActivo", filtroActivo); // temporal
    renderizar();
  };
});

// modo oscuro
btn_dark.onclick = () => {
  const esDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("darkMode", esDark); // persistente
  btn_dark.textContent = esDark ? "Modo claro" : "Modo oscuro";
};

renderizar();
