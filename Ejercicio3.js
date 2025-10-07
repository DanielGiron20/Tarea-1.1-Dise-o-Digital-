// 3 sacar promedio ponderado de un array de objetos con valor y peso
const notas = [
  { valor: 90, peso: 0.5 },
  { valor: 80, peso: 0.3 },
  { valor: 70, peso: 0.2 }
];

const promedioPonderado = (notas) => {
  // reduce recorre todas las notas y acumula la suma de valor * peso
  const sumaPonderada = notas.reduce((acumulador, nota) => {
    return acumulador + nota.valor * nota.peso;
  }, 0);
  return Math.round(sumaPonderada);
};
const resultado = promedioPonderado(notas);
console.log(resultado); 
