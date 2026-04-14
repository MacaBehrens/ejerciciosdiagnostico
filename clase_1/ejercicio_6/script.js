function filtrarPorEdad(personas) {
  return personas.filter(function(persona) {
    return persona.edad >= 18;
  });
}

const personas = [
  { nombre: "Juan", edad: 16 },
  { nombre: "Ana", edad: 22 },
  { nombre: "Carlos", edad: 18 },
  { nombre: "Luis", edad: 15 }
];

console.log(filtrarPorEdad(personas));
