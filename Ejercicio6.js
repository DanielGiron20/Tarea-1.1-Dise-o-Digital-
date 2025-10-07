//Combinar dos listas sin repetir elementos
//Funcion que recibe dos arreglos y devuelve un arreglo con elementos sin repetir

const lista1 = ['manzana', 'pera', 'banana'];
const lista2 = ['pera', 'uva', 'manzana', 'sandía'];

const combinarListasSinRepetir = (a, b) => {
  // Usamos spread para unir ambos arreglos y Set para eliminar duplicados
  return [...new Set([...a, ...b])];
};

const resultado = combinarListasSinRepetir(lista1, lista2);
console.log(resultado); 

