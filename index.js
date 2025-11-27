
const estudiantes = [
  { nombre: "Ana", notas: [3.5, 4.0, 3.8], proyectoEntregado: true },
  { nombre: "Luis", notas: [2.8, 3.0, 2.5], proyectoEntregado: false },
  { nombre: "María", notas: [4.5, 4.2, 4.8], proyectoEntregado: true },
  { nombre: "Carlos", notas: [3.0, 3.1, 2.9], proyectoEntregado: false },
  { nombre: "Sofía", notas: [4.0, 3.9, 4.1], proyectoEntregado: true },
  { nombre: "Diego", notas: [2.0, 2.5, 2.8], proyectoEntregado: false },
  { nombre: "Valentina", notas: [4.8, 4.9, 5.0], proyectoEntregado: true },

  { nombre: "Andrés", notas: [3.2, 3.5, 3.4], proyectoEntregado: true },
  { nombre: "Camila", notas: [3.0, 2.7, 3.1], proyectoEntregado: false },
  { nombre: "Mateo", notas: [4.1, 4.3, 4.2], proyectoEntregado: true },
  { nombre: "Juliana", notas: [2.9, 2.8, 3.0], proyectoEntregado: false },
  { nombre: "Felipe", notas: [3.7, 3.6, 3.8], proyectoEntregado: true },
  { nombre: "Isabela", notas: [4.4, 4.6, 4.7], proyectoEntregado: true },
  { nombre: "Samuel", notas: [3.3, 3.1, 3.2], proyectoEntregado: false },
  { nombre: "Laura", notas: [2.5, 2.9, 2.7], proyectoEntregado: false },
  { nombre: "Tomás", notas: [4.2, 3.9, 4.4], proyectoEntregado: true },
  { nombre: "Natalia", notas: [3.0, 3.2, 3.1], proyectoEntregado: true },
  { nombre: "Esteban", notas: [4.0, 4.1, 4.2], proyectoEntregado: true },
  { nombre: "Daniela", notas: [2.3, 2.8, 2.6], proyectoEntregado: false },
  { nombre: "Julián", notas: [3.4, 3.6, 3.5], proyectoEntregado: true },
  { nombre: "Lucía", notas: [4.8, 4.9, 4.7], proyectoEntregado: true },
  { nombre: "Sebastián", notas: [3.9, 4.0, 3.8], proyectoEntregado: true },
  { nombre: "Carolina", notas: [2.7, 2.9, 3.0], proyectoEntregado: false },
  { nombre: "Pedro", notas: [3.5, 3.7, 3.6], proyectoEntregado: true },
  { nombre: "Martina", notas: [4.1, 4.3, 4.0], proyectoEntregado: true },
  { nombre: "Gabriel", notas: [2.6, 2.5, 2.9], proyectoEntregado: false },
  { nombre: "Sara", notas: [4.0, 3.9, 4.1], proyectoEntregado: true },
  { nombre: "Nicolás", notas: [3.1, 3.2, 3.3], proyectoEntregado: true },
  { nombre: "Elena", notas: [4.5, 4.7, 4.6], proyectoEntregado: true },
  { nombre: "Pablo", notas: [2.4, 2.8, 2.7], proyectoEntregado: false }
];



const calcularPromedio = notas => {
  const suma = notas.reduce((acc, n) => acc + n, 0);
  return (suma / notas.length).toFixed(2);
};


estudiantes.forEach(est => {
  est.promedio = parseFloat(calcularPromedio(est.notas));
});

console.log("PROMEDIOS:");
estudiantes.slice(0, 4).forEach(e => {
  console.log(`${e.nombre} → Promedio: ${e.promedio}`);
});



const aprobados = estudiantes.filter(e => e.promedio >= 3.0);
console.log("\nAprobados:", aprobados.map(e => e.nombre));



const buscado = estudiantes.find(e => e.nombre === "María");
console.log(`\nEstudiante encontrado: ${buscado.nombre} (Promedio ${buscado.promedio})`);



const faltaProyecto = estudiantes.some(e => e.proyectoEntregado === false);
console.log(`\n¿Alguien no ha entregado el proyecto? → ${faltaProyecto}`);



function procesarEstudiantes(estudiantes, callback) {
  console.log("\nProcesamiento completado ✅");
  callback(estudiantes);
}


const mostrarInfo = lista => {
  console.log(`Total de estudiantes procesados: ${lista.length}`);
};


procesarEstudiantes(aprobados, mostrarInfo);



console.log("\nAPROBADOS (Nombre y Promedio):");

aprobados.forEach(est => {
  const { nombre, promedio } = est;
  console.log(`${nombre} → ${promedio}`);
});
