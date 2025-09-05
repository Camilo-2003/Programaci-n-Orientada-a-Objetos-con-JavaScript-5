class Banda {
  constructor({ nombre, generos = [] }) {
    this.nombre = nombre;
    this.generos = generos;
    this.integrantes = [];
  }
  agregarIntegrante(integranteNuevo) {
    if (
      this.integrantes.find((element) => element.instrumento === 'Bateria')
    ) {
      console.log('La banda ya tiene un baterista');
    } else {
      this.integrantes.push(integranteNuevo);
    }
  }
}

class Integrante {
  constructor({ nombre, instrumento }) {
    this.nombre = nombre;
    this.instrumento = instrumento;
  }
}

const data = {
  nombre: 'Los Jacks',
  generos: ['rock', 'pop', 'post-punk'],
  integrantes: [],
};
const banda1 = new Banda(data);
banda1.agregarIntegrante(
  new Integrante({ nombre: 'Erik', instrumento: 'Guitarra' })
);
banda1.agregarIntegrante(
  new Integrante({ nombre: 'Paul', instrumento: 'Bateria' })
);

banda1.agregarIntegrante(
  new Integrante({ nombre: 'Paul', instrumento: 'Bateria' })
);


export {
  Banda,
  Integrante,
}