import { TablaProducto } from "../models/producto.model.js"

TablaProducto.create({
    producto: "Libreta",
    stock: 10,
    precio: 20
})

TablaProducto.create({
    producto: "Lapiz",
    stock: 20,
    precio: 10
})

TablaProducto.create({
    producto: "MarcaTexto",
    stock: 10,
    precio: 25
})

export const test = () => console.log("Si se esta llamando correctamente al controlador")