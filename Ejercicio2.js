//Promesas encadenadas

//️ Promesas encadenadasEscribe una función obtenerUsuario(id) que simule una llamada asíncrona con setTimeout y retorne una promesa que se resuelve con un objeto { id, nombre }. Encadena dos llamadaspara obtener los nombres de dos usuarios diferentes y mostrar el mensaje:
// Función que simula obtener un usuario de forma asíncrona
const obtenerUsuario = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Creamos un objeto de usuario con id y nombre según el id
      const usuario = { 
        id, 
        nombre: id === 1 ? 'Juan' : 'María' 
      };
      // la promesa se resuelvecon el usuario
      resolve(usuario);
    }, 1000);
  });
};


console.log("Cargando usuarios...")
// Encadenamos las promesas
obtenerUsuario(1)
  .then((usuario1) => {
    // al obtener el primer usuario, llamamos a obtenerUsuario para el segundo usuario
    return obtenerUsuario(2).then((usuario2) => {
      // Retornamos ambos usuarios
      return { usuario1, usuario2 };
    });
  })
  .then(({ usuario1, usuario2 }) => {
    // si ambas promesas se han resuelto correctamente, mostramos los nombres   
    console.log(`Usuarios cargados: ${usuario1.nombre} y ${usuario2.nombre}`);
  });
