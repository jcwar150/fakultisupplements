/* =====================================
   CATÁLOGO FAKULTI
===================================== */

document.addEventListener("DOMContentLoaded", iniciarCatalogo);

let productos = [];
let objetivoActual = "todos";
let busquedaActual = "";


/* =====================================
   INICIALIZAR CATÁLOGO
===================================== */

async function iniciarCatalogo() {

    const parametros = new URLSearchParams(window.location.search);

    objetivoActual = parametros.get("objetivo") || "todos";
    busquedaActual = parametros.get("buscar") || "";

    const buscador = document.getElementById("buscar-producto");

    if (buscador) {
        buscador.value = busquedaActual;

        buscador.addEventListener("input", function () {
            busquedaActual = this.value.trim();
            mostrarProductos();
        });
    }

    configurarCategorias();

    await cargarProductos();
}


/* =====================================
   CARGAR PRODUCTOS
===================================== */

async function cargarProductos() {

    try {

        const respuesta = await fetch("assets/data/productos.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar productos.json");
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos)) {
            throw new Error("El JSON debe contener una lista de productos");
        }

        productos = datos;

        mostrarProductos();

    } catch (error) {

        console.error("Error al cargar productos:", error);

        const contenedor = document.getElementById("catalogo-productos");

        if (contenedor) {
            contenedor.textContent =
                "No se pudieron cargar los productos. Revisa el archivo JSON.";
        }

    }
}


/* =====================================
   CONFIGURAR CATEGORÍAS
===================================== */

function configurarCategorias() {

    const botones = document.querySelectorAll(".categoria-btn");

    botones.forEach(boton => {

        boton.addEventListener("click", function () {

            objetivoActual = this.dataset.objetivo.toLowerCase();

            const url = new URL(window.location.href);

            if (objetivoActual === "todos") {
                url.searchParams.delete("objetivo");
            } else {
                url.searchParams.set("objetivo", objetivoActual);
            }

            window.history.replaceState({}, "", url);

            // CAMBIAR BANNER INMEDIATAMENTE
            cambiarBannerCategoria(objetivoActual);

            // ACTUALIZAR PRODUCTOS
            mostrarProductos();

        });

    });

    actualizarBotones();

    // MOSTRAR EL BANNER CORRESPONDIENTE AL CARGAR
    cambiarBannerCategoria(objetivoActual);

}


/* =====================================
   ACTUALIZAR BOTONES
===================================== */

function actualizarBotones() {

    const botones = document.querySelectorAll(".categoria-btn");

    botones.forEach(boton => {

        const activo = boton.dataset.objetivo === objetivoActual;

        boton.classList.toggle("active", activo);

        boton.setAttribute("aria-pressed", String(activo));

    });
}


/* =====================================
   FILTRAR Y MOSTRAR PRODUCTOS
===================================== */

function mostrarProductos() {

    const contenedor = document.getElementById("catalogo-productos");

    const contador = document.getElementById("contador-productos");

    const titulo = document.getElementById("titulo-catalogo");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    actualizarBotones();

    const productosFiltrados = productos.filter(producto => {

        const coincideObjetivo =
            objetivoActual === "todos" ||
            producto.objetivo === objetivoActual;

        const textoBusqueda = [
            producto.nombre,
            producto.categoria,
            producto.descripcion
        ].join(" ").toLowerCase();

        const coincideBusqueda =
            textoBusqueda.includes(busquedaActual.toLowerCase());

        return coincideObjetivo && coincideBusqueda;

    });

    const botonActivo = document.querySelector(
        `.categoria-btn[data-objetivo="${objetivoActual}"]`
    );

    if (titulo) {

        titulo.textContent =
            objetivoActual === "todos"
                ? "Todos los productos"
                : botonActivo
                    ? botonActivo.textContent.trim()
                    : "Productos";

    }

    if (contador) {

        contador.textContent =
            `${productosFiltrados.length} productos encontrados`;

    }

    if (productosFiltrados.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.className = "catalogo-vacio";

        mensaje.textContent =
            "No se encontraron productos para esta búsqueda.";

        contenedor.appendChild(mensaje);

        return;
    }

    productosFiltrados.forEach(producto => {

        const tarjeta = crearTarjeta(producto);

        contenedor.appendChild(tarjeta);

    });

}


/* =====================================
   CREAR TARJETA DE PRODUCTO
===================================== */

function crearTarjeta(producto) {

    // Toda la tarjeta funciona como enlace.

    const tarjeta = document.createElement("a");

    tarjeta.className = "catalogo-card";

    tarjeta.href = `producto.html?id=${encodeURIComponent(producto.id)}`;


    // CONTENEDOR DE IMÁGENES

    const imagenContenedor = document.createElement("div");

    imagenContenedor.className = "catalogo-imagen";


    // IMAGEN PRINCIPAL

    const imagenPrincipal = document.createElement("img");

    imagenPrincipal.className = "catalogo-img-principal";

    imagenPrincipal.src = producto.imagenPrincipal;

    imagenPrincipal.alt = producto.nombre;

    imagenPrincipal.loading = "lazy";

    imagenContenedor.appendChild(imagenPrincipal);


    // IMAGEN DE BENEFICIOS

    if (producto.imagenHover) {

        const imagenHover = document.createElement("img");

        imagenHover.className = "catalogo-img-hover";

        imagenHover.src = producto.imagenHover;

        imagenHover.alt = `Beneficios de ${producto.nombre}`;

        imagenHover.loading = "lazy";

        imagenContenedor.appendChild(imagenHover);

        tarjeta.classList.add("tiene-hover");

    }


    // INFORMACIÓN DEL PRODUCTO

    const informacion = document.createElement("div");

    informacion.className = "catalogo-info";


    const categoria = document.createElement("span");

    categoria.className = "catalogo-categoria";

    categoria.textContent = producto.categoria || "";


    const nombre = document.createElement("h3");

    nombre.textContent = producto.nombre || "";


    const descripcion = document.createElement("p");

    descripcion.textContent = producto.descripcion || "";


    // PRECIO

    const precio = document.createElement("div");

    precio.className = "catalogo-precio";

    if (
        producto.precio !== null &&
        producto.precio !== undefined &&
        producto.precio !== ""
    ) {

        const valor = Number(producto.precio);

        precio.textContent =
            Number.isFinite(valor) && valor >= 0
                ? `$${valor.toFixed(2)}`
                : "Consultar precio";

    } else {

        precio.textContent = "Consultar precio";

    }


// BOTÓN COMPRAR POR WHATSAPP

const boton = document.createElement("a");

boton.className = "catalogo-boton";

const mensaje = `Buenas tardes, estoy interesado/a en este producto: ${producto.nombre}`;

boton.href = `https://wa.me/593998712321?text=${encodeURIComponent(mensaje)}`;

boton.target = "_blank";
boton.rel = "noopener noreferrer";

boton.innerHTML = `
    <i class="fa-brands fa-whatsapp"></i>
    <span>Comprar</span>
`;


    // ENSAMBLAR TARJETA

    informacion.appendChild(categoria);

    informacion.appendChild(nombre);

    informacion.appendChild(descripcion);

    informacion.appendChild(precio);

    informacion.appendChild(boton);

    tarjeta.appendChild(imagenContenedor);

    tarjeta.appendChild(informacion);

    return tarjeta;

}

/* =====================================
   BANNER DINÁMICO POR CATEGORÍA
===================================== */

function cambiarBannerCategoria(objetivo) {

    const banners = {
        todos: "banner-todos",
        performance: "banner-performance",
        relax: "banner-relax",
        digestive: "banner-digestive",
        beauty: "banner-beauty",
        longevity: "banner-longevity",
        immunity: "banner-immunity",
        pets: "banner-pets"
    };

    // Ocultar todos los banners
    document.querySelectorAll(".catalogo-banner").forEach(banner => {
        banner.classList.remove("activo");
    });

    // Seleccionar el banner
    const idBanner = banners[objetivo] || banners.todos;

    const seleccionado = document.getElementById(idBanner);

    if (seleccionado) {
        seleccionado.classList.add("activo");
    }

}

