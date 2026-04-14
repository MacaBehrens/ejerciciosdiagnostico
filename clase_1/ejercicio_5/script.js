function contarOcurrencias(array, valor) {
  let contador = 0; // variable para contar

  array.forEach(function(elemento) { // recorre el array
    if (elemento === valor) { // compara cada elemento con el valor
      contador++; // si coincide, suma 1
    }
  });

  return contador; // devuelve el total
}