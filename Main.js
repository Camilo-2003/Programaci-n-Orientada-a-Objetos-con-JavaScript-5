const camilo = {
    nombre: "Camilo",
    edad: 21,
    cursosAprobados: [
        "Curso Definitivo de HTML y CSS",
        "Curso Practico de HTML y CSS",
    ],
    aprobarCurso(nuevoCurso) {
        this.cursosAprobados.push(nuevoCurso);
    },
};

camilo.cursosAprobados.push("Curso de Responsive Design");
camilo.aprobarCurso("Curso de JavaScript");
console.log(camilo);

function Student (nombre, edad, cursosAprobados) {
    this.nombre = nombre;
    this.edad = edad;
    this.cursosAprobados = cursosAprobados;
    // this.aprobarCurso = function (nuevoCurso) {

    // }
}
Student.prototype.aprobarCurso = function (nuevoCurso) {
    this.cursosAprobados.push(nuevoCurso);
}

const juanita = new Student("Juanita Perez", 25, ["Curso de Responsive Design", "Curso de JavaScript"]);

//Prototipos con la sintaxis de clases
class Student2 {
    constructor(nombre, edad, cursosAprobados) {
        this.nombre = nombre;
        this.edad = edad;
        this.cursosAprobados = cursosAprobados;
    }
    aprobarCurso(nuevoCurso) {
        this.cursosAprobados.push(nuevoCurso);
    }
} 

const juan = new Student2("Juan Perez", 25, ["Curso de Responsive Design", "Curso de JavaScript"]);

class Student3 {
    constructor({nombre, edad, cursosAprobados, email}) {
        this.nombre = nombre;
        this.edad = edad;
        this.cursosAprobados = cursosAprobados;
        this.email = email;
    }
    aprobarCurso(nuevoCurso) {
        this.cursosAprobados.push(nuevoCurso);
    }
} 

const juanC = new Student2("Juan Perez", 25, "juan@gmail.com", ["Curso de Responsive Design", "Curso de JavaScript"]);

