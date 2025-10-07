// Objeto original
const persona = { nombre: "Luis", edad: 30 };

// Función flecha que recibe el objeto y un nuevo nombre
const modificarPersona = (persona, nuevoNombre) => {
  // Creamos una copia del objeto original usando el operador spread (...)
  const copiaModificada = {
    ...persona,            
    nombre: nuevoNombre,      // reemplazamos el nombre
    edad: persona.edad + 1    // aumentamos la edad en 1
  };

  return copiaModificada;
};
const nuevaPersona = modificarPersona(persona, "Carlos");
console.log(nuevaPersona);  
console.log(persona);      
