//Verificar si todos los elementos cumplen una condicion
const edades = [19, 25, 32, 17];
const verificarMayoresDeEdad = (listaEdades) => {
  return listaEdades.every(edad => edad >= 18);
};

const resultado = verificarMayoresDeEdad(edades);
console.log(resultado);