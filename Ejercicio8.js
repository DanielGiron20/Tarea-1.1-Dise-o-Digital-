//filtrar objetos por multiples condiciones
//Funcion que recibe una lista de productos y devuelve solo los productos que sean de cierta categoria y que tengan stock disponible

const productos = [
    {Nombre: "Blusa", Categoria: "Ropa", Stock: 68},
    {Nombre: "Pantalon", Categoria: "Ropa", Stock: 11},
    {Nombre: "Calzon", Categoria: "Ropa", Stock: 0},
    {Nombre: "Boxer", Categoria: "Ropa", Stock: 102},
    {Nombre: "Faja", Categoria: "Accesorio", Stock: 88},
    {Nombre: "Cuchillo", Categoria: "Cocina", Stock: 90},
    {Nombre: "Baston", Categoria: "Accesorio", Stock: 0},
    {Nombre: "Vaso", Categoria: "Cocina", Stock: 100},
    {Nombre: "Camisa", Categoria: "Ropa", Stock: 440},
    {Nombre: "Queso", Categoria: "Lacteo", Stock: 0},
    {Nombre: "Teclado", Categoria: "InstrumentoMusical", Stock: 20},
    {Nombre: "Escoba", Categoria: "Limpieza", Stock: 100},
    {Nombre: "Lavadora", Categoria: "Electrodomestico", Stock: 12},
];
const filtrarDisponibles = (lista, categoria) => {
  return lista.filter(producto => 
    producto.Categoria === categoria && producto.Stock > 0
  );
};
const resultado = filtrarDisponibles(productos, "Ropa");
console.log(resultado);
