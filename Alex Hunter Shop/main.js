//** PRODUCTOS **//

const productos = [
    {
        id: "producto 1",
        titulo: "Stiker de Gatitos",
        imagen: "Img/Productos/stikers.png",
        descripcion: "Stiker de gatitos kawaii hecho en vinilo adhesivo resistente al agua.",
        precio: 5,
        categoría: {
            nombre: "Stikers",
            id: "stikers",
        },
    },
    {
        id: "producto 2",
        titulo: "LLavero de Gatitos",
        imagen: "Img/Productos/llavero.png",
        descripcion: "Llavero de gatito kawaii hecho en acrílico resistente y duradero.",
        precio: 6,
        categoría: {
            nombre: "Llaveros",
            id: "llaveros",
        },
    },
    {
        id: "producto 3",
        titulo: "Stiker de Comida",
        imagen: "Img/Productos/stiker comida.png",
        descripcion: "Stiker de comida kawaii hecho en vinilo adhesivo resistente al agua.",
        precio: 4,
        categoría: {
            nombre: "Stikers",
            id: "stikers",
        },
    },
    {
        id: "producto 4",
        titulo: "Pin de FanArt",
        imagen: "Img/Productos/pin.png",
        descripcion: "Pin de fanart hecho en metal con acabado esmaltado.",
        precio: 7,
        categoría: {
            nombre: "Pins",
            id: "pins",
        },
    },
    {
        id: "producto 5",
        titulo: "Tarjetas para Regalos",
        imagen: "Img/Productos/tarjetas.png",
        descripcion: "Tarjetas para regalos y espacio para escribir.",
        precio: 3,
        categoría: {
            nombre: "Tarjetas",
            id: "tarjetas",
        },
    },
    {
        id: "producto 6",
        titulo: "Marcalibros",
        imagen: "Img/Productos/marcalibros.png",
        descripcion: "Marcalibros con diseños de gatitos y frases motivacionales.",
        precio: 2,
        categoría: {
            nombre: "Marcalibros",
            id: "marcalibros",
        },
    },
    {
        id: "producto 7",
        titulo: "Imánes",
        imagen: "Img/Productos/imanes.png",
        descripcion: "Imánes de gatitos hechos en resina con imán fuerte en la parte posterior.",
        precio: 4,
        categoría: {
            nombre: "Imanes",
            id: "imanes",
        },
    },
];

const contenedorProductos = document.querySelector("#contenedor-productos");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const Numerito = document.querySelector("#numerito");

function cargarProductos() {
    productos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="productos-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                <h3 class="producto-precio">$${producto.precio}</h3>
                <button class="btn-secondary producto-agregar" id="${producto.id}"><img src="Img/añadir.svg">AÑADIR AL CARRITO</button>
            </div>
        `;

        contenedorProductos.append(div);
    })

    actualizarBotonesAgregar();
};

cargarProductos(productos);

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });

};

const productosEnCarrito = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];

actualizarNumerito()

function agregarAlCarrito(e) {

    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;

    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));

};

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;

    numerito.innerText = nuevoNumerito;
};