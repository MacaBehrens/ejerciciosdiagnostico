function agruparPorCiudad(personas) {
  let resultado = {}; // este objeto va a guardar el agrupamiento final

  personas.forEach(function(persona) { // recorre person por persona con foreach
    if (!resultado[persona.ciudad]) { //verificamos si esa cuidad existe, sino la cargamos con el array vacio de la linea 6
      resultado[persona.ciudad] = [];
    }

    resultado[persona.ciudad].push(persona.nombre);// agregamos el nombre al array de esa ciudad

  });

  return resultado; // objeto final
}

const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

console.log(agruparPorCiudad(personas));