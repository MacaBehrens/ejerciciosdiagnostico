function mayorQue(num1, num2) {
  if (num1 > num2) {
    return num1; // si el primero es mayor, devuelve el primero
  } else if (num2 > num1) {
    return num2; // si el segundo es mayor, devuelve el segundo
  } else {
    return "Son iguales"; // si son iguales, devuelve este texto
  }
}

console.log(mayorQue(10, 5)); // 10
console.log(mayorQue(3, 8)); // 8
console.log(mayorQue(7, 7)); // Son iguales