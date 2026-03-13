/*
====================================================
SCRIPT DEL CLIENTE
====================================================

Este archivo se ejecuta en el navegador.

Permite enviar peticiones HTTP al servidor
utilizando fetch().
*/

/*
Función cargar()

Obtiene las tareas del servidor
y las muestra en la página.
*/
async function cargar(){

const res = await fetch("/tareas");

const data = await res.json();

const lista = document.getElementById("listaTareas");

const hechas = document.getElementById("listaRealizadas");

lista.innerHTML="";
hechas.innerHTML="";

/*
forEach()

Recorre cada tarea pendiente.
*/
data.tareas.forEach(t=>{

lista.innerHTML+=`
<li>
<input type="checkbox" value="${t}">
${t}
</li>
`;

});

/*
Recorre tareas realizadas.
*/
data.realizadas.forEach(t=>{

hechas.innerHTML+=`
<li>
<input type="checkbox" value="${t}">
${t}
</li>
`;

});

}

/*
====================================================
AGREGAR TAREA
====================================================
*/
async function agregar(){

const tarea=document.getElementById("tarea").value;

if(tarea===""){

alert("La caja está vacía");

return;

}

const res=await fetch("/agregar",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({tarea})

});

const data=await res.json();

if(data.error){

alert(data.error);

}

cargar();

}

/*
====================================================
ELIMINAR TAREAS PENDIENTES
====================================================
*/
async function eliminar(){

const checks=document.querySelectorAll("#listaTareas input:checked");

const tareas=[];

checks.forEach(c=>{

tareas.push(c.value);

});

await fetch("/eliminar",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({tareas})

});

cargar();

}

/*
====================================================
MARCAR TAREAS REALIZADAS
====================================================
*/
async function realizar(){

const checks=document.querySelectorAll("#listaTareas input:checked");

const tareas=[];

checks.forEach(c=>{

tareas.push(c.value);

});

await fetch("/realizar",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({tareas})

});

cargar();

}

/*
====================================================
ELIMINAR TAREAS REALIZADAS
====================================================
*/
async function eliminarRealizadas(){

const checks=document.querySelectorAll("#listaRealizadas input:checked");

const tareas=[];

checks.forEach(c=>{

tareas.push(c.value);

});

await fetch("/eliminarRealizadas",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({tareas})

});

cargar();

}

/*
Se ejecuta al cargar la página.
*/
cargar();