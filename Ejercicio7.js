//Contar cuantas veces aparece cada elemento
//crea una funcion que reciba un arreglo de palabras y retorne un objeto donde las claves sean las palabras y el valor el numero de veces que se repite


const palabras = [
  "Dinero", "Mantra", "Perro",
  "Motosierra", "Motosierra", "Dinero", "Perro", "Motosierra",
  "Perro", "Motosierra"
];

const contarPalabras = (arreglo) => {
  return arreglo.reduce((contador, palabra) => {
    // Si la palabra ya existe en el objeto, sumamos 1, si no, la inicializamos en 1
    contador[palabra] = (contador[palabra] || 0) + 1;
    return contador;
  }, {}); 
};

const objetoFinal = contarPalabras(palabras);
console.log(objetoFinal);
