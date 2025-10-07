//Eliminar duplicados por propiedad
//Escriba una funcion que reciba un arreglo de objetos y elimine duplicados basandose en una propiedad especifica

const elementos = [
  { id: 1, nombre: "A" },
  { id: 2, nombre: "B" },
  { id: 1, nombre: "A" },
  { id: 1, nombre: "A" },
];

// Función que elimina duplicados según una propiedad
const eliminarDuplicados = (arreglo, propiedad) => {
  const vistos = new Set(); 
  return arreglo.filter(item => {
    const valor = item[propiedad];
    if (vistos.has(valor)) return false; // Si ya se vio, se descarta
    vistos.add(valor); // Si no se vio, lo agregamos al Set
    return true; 
  });
};

const resultado = eliminarDuplicados(elementos, 'id');
console.log(resultado);
