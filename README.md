# ejercicio_s3_javascript
Aplicación web de gestión de tareas desarrollada con **JavaScript**, enfocada en el uso estratégico de:

- Manipulación del DOM
- `localStorage`
- `sessionStorage`

El objetivo principal no es solo crear una To-Do List, sino decidir correctamente qué información debe permanecer guardada incluso después de cerrar el navegador y qué información solo debe existir durante la sesión actual.

---

# Objetivo del Proyecto

Crear una mini aplicación donde el usuario pueda:

✅ Agregar tareas  
✅ Marcar tareas como completadas  
✅ Eliminar tareas  
✅ Filtrar tareas:

- Todas
- Pendientes
- Completadas

Todo se actualiza dinámicamente utilizando JavaScript y manipulación del DOM.

---

# Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- localStorage
- sessionStorage

---

# Estructura del Proyecto

```bash
📁 ejercicio_s3_javascript
│
├── index.html
├── style.css
├── index.js
└── README.md
```

---

# Explicación del Uso de Storage

La aplicación utiliza dos tipos de almacenamiento del navegador:

- `localStorage`
- `sessionStorage`

Cada uno se usa estratégicamente dependiendo de si la información debe mantenerse o no después de cerrar el navegador.

---

# localStorage

Se utiliza para guardar información permanente o persistente.

## Información almacenada

### 1. Lista de tareas

Las tareas creadas por el usuario permanecen guardadas aunque el navegador se cierre.


## Implementación

```javascript
localStorage.setItem("tareas", JSON.stringify(tareas));
```

---

### 2. Modo oscuro

El estado del modo oscuro también se guarda para mantener la preferencia visual del usuario.

## Implementación

```javascript
localStorage.setItem("darkMode", esDark);
```

## ¿Por qué usar localStorage?

Porque tanto las tareas como la preferencia visual deben mantenerse incluso después de cerrar el navegador.

---

# sessionStorage

Se utiliza para guardar información temporal de la sesión actual.

##  Información almacenada

### 1. Último filtro seleccionado

El filtro activo se mantiene únicamente mientras la pestaña siga abierta.

Ejemplo:

- Todas
- Pendientes
- Completadas

## Implementación

```javascript
sessionStorage.setItem("filtroActivo", filtroActivo);
```

## ¿Por qué usar sessionStorage?

Porque el filtro es información temporal y no necesariamente debe conservarse para siempre.

Cuando el usuario cierra la pestaña, el filtro se reinicia automáticamente.

---

# Funcionalidades Implementadas

✅ Agregar tareas  
✅ Eliminar tareas  
✅ Editar tareas  
✅ Marcar tareas como completadas  
✅ Filtrar tareas  
✅ Contador de tareas  
✅ Contador de tareas completadas  
✅ Contador de tareas pendientes  
✅ Modo oscuro persistente  
✅ Renderizado dinámico con DOM  
✅ Persistencia de datos con localStorage  
✅ Persistencia temporal con sessionStorage  

---
