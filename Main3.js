class Comment {
    constructor({
        content,
        studentName,
        studentRole = "estudiante",
    }) {
        this.content = content;
        this.studentName = studentName;
        this.studentRole = studentRole;
        this.likes = 0;
    }

    publicar() {
        console.log(this.studentName + " (" + this.studentRole + ")");
        console.log(this.likes +  " likes");
        console.log(this.content);
    }
}
function videoPlay(id) {
    const urlSecreta = "www.platzi.com" + " - " + id;
    console.log("Se esta reproduciendo el video desde la url " + urlSecreta);
}
function videoStop(id) {
    const urlSecreta = "www.platzi.com" + " - " + id;
    console.log("Pausamos la url " + urlSecreta);
}
class platziClass {   //export init and mjs
    constructor({
        name,
        videoID,
    }) {
        this.name = name;
        this.videoID = videoID;
    }

    reproducir() {
        videoPlay(this.videoID);
    }
    pausar() {
        videoStop(this.videoID);
    }
}
class Course {
    constructor({
        name, 
        classes = [],
        isFree = false,
        lang = "spanish",
    }) {
        this._name = name;
        this.classes = classes;
        this.isFree = isFree;
        this.lang = lang;
    }
    get name() {
        return this._name;
    }

    set name(nuevoNombree) {
        if (nuevoNombree === "Curso Malo de programacion basica") {
            console.error("Este nombre no es valido");
        } else {
            this._name = nuevoNombree;
        }

    }

    // changeName(nuevoNombre) {
    //     this._name = nuevoNombre;
    // }
}

const cursoProgramacionBasica = new Course({
    name: "Curso de programacion basica",
    isFree: true,
});

// cursoProgramacionBasica.name;
// cursoProgramacionBasica.changeName("...");


const cursoDefinitivoHTML = new Course({
    name: "Curso definitivo de HTML y CSS",
    isFree: true,
});

const cursoPracticoHTML = new Course({
    name: "Curso practico de HTML y CSS",
    lang: "english",
});

class LearningPath {
  constructor({
    name,
    courses = [],
  }) {
    this.name = name;
    this.courses = courses;
  }
}

const escuelaWeb = new LearningPath({
    name: "Escuela de Desarrollo Web",
    courses: [
        cursoProgramacionBasica,
        cursoDefinitivoHTML,
        cursoPracticoHTML,
    ],
});

const escuelaData = new LearningPath({
    name: "Escuela de Data Science",
    courses: [
       "cursoPython",
        "CursoMatematicas",
        "CursoExcel",
    ],
});

const escuelaVideojuegos = new LearningPath({
    name: "Escuela de Videojuegos",
    courses: [
       "Unity",
        "UnrealEngine",
        "C#",
    ],
});








class Student {
    constructor({
        name,
        email,
        username,
        twitter = undefined,
        instagram = undefined,
        facebook = undefined,
        approvedCourses = [],
        learningPaths = [],
    }) {
        this.name = name;
        this.email = email;
        this.username = username;
        this.socialMedia = {
            twitter,
            instagram,
            facebook,
        },
        this.approvedCourses = approvedCourses;
        this.learningPaths = learningPaths;
        }

    publicarComentario (commentContent) {
        const comment = new Comment({
            content: commentContent,
            studentName: this.name,
        });
        comment.publicar();
    }
};

class FreeStudent extends Student {
    constructor(props) {
        super(props);
    }
    approveCourse(newCourse) {
        if (newCourse.isFree) {
            this.approvedCourses.push(newCourse);
        } else {
            console.warn("Lo sentimos, " + this.name + ", solo puedes tomar cursos abiertos");
        }
    }
}

class BasicStudent extends Student {
    constructor(props) {
        super(props);
    }

    approveCourse(newCourse) {
        if (newCourse.lang !== "english") {
            this.approvedCourses.push(newCourse);
        } else {
            console.warn("Lo sentimos, " + this.name + ", solo puedes tomar cursos en ingles");
        }
    }
}
class ExpertStudent  extends Student {
    constructor(props) {
        super(props);
    }

    approvedCourse(newCourse) {
        this.approvedCourses.push(newCourse);
    }
}


class TeacherStudent extends Student {
    constructor(props) {
        super(props);
    }

    approveCourse(newCourse) {
        this.approvedCourses.push(newCourse);
    }

    publicarComentario (commentContent) {
        const comment = new Comment({
            content: commentContent,
            studentName: this.name,
            studentRole: "profesor",
        });
        comment.publicar();
    }
}

const juan = new FreeStudent({
    name: "JuanCM",
    username: "juancm",
    email: "juan@gmail",
    instagram: "juan_m",
    learningPaths:[
        escuelaWeb,
        escuelaData
    ],
});

const miguel = new BasicStudent({
    name: "MiguelM",
    username: "miguelm",
    email: "miguel@gmail",
    instagram: "miguel_m",
    learningPaths: [
        escuelaWeb,
        escuelaData,
        escuelaVideojuegos
    ],
});

const pedro = new TeacherStudent({
    name: "PedroM",
    username: "pedrom",
    email: "pedro@gmail",
    instagram: "pedro_m",
});