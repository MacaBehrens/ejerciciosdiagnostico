function filtrarPares(numeros) { 
  let pares = []; // nuevo array donde guardo los parex

  numeros.forEach(function(numero) { // recorro cada número del array
    if (numero % 2 === 0) { // verifico si el número es par
      pares.push(numero); // agrego l numero par al nuevo array
    }
  });

  return pares; 
}

console.log(filtrarPares([1, 2, 3, 4, 5, 6])); // [2, 4, 6]