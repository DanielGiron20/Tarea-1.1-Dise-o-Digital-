// Agrupar elementos por propiedad

const datos = [
    {Categoria: 'fruta', Nombre: 'Manzana'},
    {Categoria: 'fruta', Nombre: 'Banana'},
    {Categoria: 'verdura', Nombre: 'Zanahoria'},
    {Categoria: 'fruta', Nombre: 'Naranja'},
    {Categoria: 'verdura', Nombre: 'Lechuga'}
];

//funcion flecha
const agruparPorPropiedad = (arreglo, propiedad) => 
  arreglo.reduce((acumulador, elemento) => {
    const clave = elemento[propiedad]; // Si propiedad es igual a 'categoria' entonces la clave seria 'fruta' o 'verdura'.
    acumulador[clave] = acumulador[clave] || [];
    acumulador[clave].push(elemento);
    return acumulador; // retornar el acumulador para que el reduce() continúe acumulando resultados.
  }, {});

const resultado = agruparPorPropiedad(datos, 'Categoria');
console.log(resultado);
