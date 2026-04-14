class estudiante{
    contructor(nombre,calificaciones){
        this.nombre = nombre;//guarda el nombre del est
        this.calificaciones = calificaciones; //guarda calific.

       }
       promedio(){
        let suma = 0;//empiezo a sumar desde 0 
        this.calificaciones.forEach(function(calificacion) { // recorre su historial de notas 
            suma +=calificacion; // suma cada nota 
        });
        return suma / this.calificaciones.length; // devuelve el promedio dividiendo la suma por la cantidad de notas}
}
}

const estudiante = new estudiante("Ana", [90, 80, 100, 70]);
console.log(estudiante.promedio()); 