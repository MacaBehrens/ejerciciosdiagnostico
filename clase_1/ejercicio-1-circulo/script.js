class Circulo { 
    constructor(radio) {
  this.radio = radio; // guardamos el valor del radio
}

area() {
    return Math.PI * this.radio;// calculamos el area

}
perimetro() {
    return 2 * Math.PI * this.radio //caluclamos el perimetro
}
}

const c = new Circulo(5); // creamos un nuevo circulo con radio 5
console.log("Area del circulo: " + c.area());// mostramos el area del circulo
console.log("Perimetro del circulo: " + c.perimetro());// mostramos el perimetro del circulo    
