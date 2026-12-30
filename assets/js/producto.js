// =====================================
// CARGAR PRODUCTO
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // Obtener ID del producto desde la URL
    const parametros = new URLSearchParams(window.location.search);
    const productoId = parametros.get("id");

    // Verificar que exista un ID
    if (!productoId) {
        mostrarError("No se especificó ningún producto.");
        return;
    }


    // =====================================
    // CARGAR PRODUCTOS JSON
    // =====================================

    fetch("assets/data/productos.json")
        .then(response => {

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            return response.json();

        })
        .then(productos => {

            // Verificar que el JSON sea un arreglo
            if (!Array.isArray(productos)) {
                throw new Error("El archivo JSON no contiene una lista válida.");
            }

            // Buscar producto por ID
            const producto = productos.find(
                item => String(item.id) === productoId
            );

            // Verificar si existe
            if (!producto) {
                mostrarError("Producto no encontrado.");
                return;
            }

            // Cargar información del producto
            cargarProducto(producto);

            // Configurar botón de WhatsApp
            configurarWhatsApp(producto);

            // Cargar productos relacionados
            cargarProductosRelacionados(productos, producto);

        })
        .catch(error => {

            console.error("Error al cargar los productos:", error);

            mostrarError(
                "No se pudo cargar la información del producto."
            );

        });


    // =====================================
    // CARGAR INFORMACIÓN DEL PRODUCTO
    // =====================================

    function cargarProducto(producto) {

        // TÍTULO DE LA PÁGINA
        document.title = producto.nombre + " | Fakulti";


        // =====================================
        // INFORMACIÓN GENERAL
        // =====================================

        document.getElementById("producto-nombre").textContent =
            producto.nombre || "Producto sin nombre";

        document.getElementById("producto-categoria").textContent =
            producto.categoria || "";

        document.getElementById("producto-ingredientes-principales").textContent =
            producto.ingredientesPrincipales || "";


       // =====================================
// PRECIO DEL PRODUCTO
// =====================================

const precioElemento = document.getElementById("producto-precio");

if (precioElemento) {

    const precio = Number(producto.precio);

    if (
        producto.precio !== null &&
        producto.precio !== undefined &&
        producto.precio !== "" &&
        Number.isFinite(precio)
    ) {

        precioElemento.innerHTML = `
            <span class="precio-etiqueta">P.V.P</span>
            <span class="precio-valor">$${precio.toFixed(2)}</span>
        `;

    } else {

        precioElemento.textContent = "Precio no disponible";

    }

}

// =====================================
// CONFIGURAR BOTÓN DE WHATSAPP
// =====================================

configurarWhatsApp(producto);

        // =====================================
        // DESCRIPCIÓN
        // =====================================

        document.getElementById("producto-descripcion").textContent =
            producto.descripcion || "No hay descripción disponible.";


        // =====================================
        // BENEFICIOS
        // =====================================

        const beneficiosContenedor =
            document.getElementById("producto-beneficios");

        beneficiosContenedor.innerHTML = "";

        if (
            Array.isArray(producto.beneficios) &&
            producto.beneficios.length > 0
        ) {

            const lista = document.createElement("ul");

            producto.beneficios.forEach(beneficio => {

                const item = document.createElement("li");

                item.textContent = beneficio;

                lista.appendChild(item);

            });

            beneficiosContenedor.appendChild(lista);

        } else {

            beneficiosContenedor.textContent =
                "No hay beneficios disponibles.";

        }


        // =====================================
        // INFORMACIÓN NUTRICIONAL
        // =====================================

        const nutricionContenedor =
            document.getElementById("producto-nutricion");

        nutricionContenedor.innerHTML = "";

        if (
            Array.isArray(producto.informacionNutricional) &&
            producto.informacionNutricional.length > 0
        ) {

            const tabla = document.createElement("table");

            producto.informacionNutricional.forEach(dato => {

                const fila = document.createElement("tr");

                const nombre = document.createElement("td");
                nombre.textContent = dato.nombre || "";

                const cantidad = document.createElement("td");
                cantidad.textContent = dato.cantidad || "";

                fila.appendChild(nombre);
                fila.appendChild(cantidad);

                tabla.appendChild(fila);

            });

            nutricionContenedor.appendChild(tabla);

        } else {

            nutricionContenedor.textContent =
                "Información nutricional no disponible.";

        }


        // =====================================
        // USO SUGERIDO
        // =====================================

        document.getElementById("producto-uso").textContent =
            producto.usoSugerido || "Información no disponible.";


        // =====================================
        // DETALLES DEL PRODUCTO
        // =====================================

        const detallesContenedor =
            document.getElementById("producto-detalles");

        detallesContenedor.innerHTML = "";

        if (
            producto.detalles &&
            Object.keys(producto.detalles).length > 0
        ) {

            Object.entries(producto.detalles).forEach(([clave, valor]) => {

                const detalle = document.createElement("div");
                detalle.classList.add("detalle-item");

                const titulo = document.createElement("strong");

                titulo.textContent =
                    clave.charAt(0).toUpperCase() + clave.slice(1);

                const contenido = document.createElement("span");
                contenido.textContent = valor;

                detalle.appendChild(titulo);
                detalle.appendChild(contenido);

                detallesContenedor.appendChild(detalle);

            });

        } else {

            detallesContenedor.textContent =
                "No hay detalles disponibles.";

        }


        // =====================================
        // GALERÍA DE IMÁGENES
        // =====================================

        const imagenPrincipal =
            document.getElementById("imagen-principal");

        const miniaturasContenedor =
            document.getElementById("producto-miniaturas");

        miniaturasContenedor.innerHTML = "";

        // Obtener imágenes del producto
        let imagenes = [];

        if (
            Array.isArray(producto.imagenes) &&
            producto.imagenes.length > 0
        ) {

            imagenes = producto.imagenes;

        } else if (producto.imagenPrincipal) {

            imagenes = [producto.imagenPrincipal];

        }

        // Verificar que existan imágenes
        if (imagenes.length > 0) {

            // Mostrar primera imagen
            imagenPrincipal.src = imagenes[0];
            imagenPrincipal.alt = producto.nombre;

            imagenes.forEach((imagen, indice) => {

                const miniatura = document.createElement("img");

                miniatura.src = imagen;
                miniatura.alt =
                    producto.nombre + " - Imagen " + (indice + 1);

                // Primera miniatura activa
                if (indice === 0) {
                    miniatura.classList.add("activa");
                }

                // Cambiar imagen principal al hacer clic
                miniatura.addEventListener("click", () => {

                    imagenPrincipal.src = imagen;

                    // Actualizar miniatura activa
                    miniaturasContenedor
                        .querySelectorAll("img")
                        .forEach(img => img.classList.remove("activa"));

                    miniatura.classList.add("activa");

                });

                miniaturasContenedor.appendChild(miniatura);

            });

        } else {

            imagenPrincipal.alt = "Imagen no disponible";

        }

    }


    // =====================================
// CONFIGURAR BOTONES DE WHATSAPP
// =====================================

function configurarWhatsApp(producto) {

    const botones = [
        document.getElementById("btn-whatsapp-precio"),
        document.getElementById("btn-consultar-whatsapp")
    ];

    const mensaje =
        `¡Hola! Me interesa conocer más información sobre el producto ${producto.nombre}. ¿Podrían ayudarme?`;

    const enlace =
        `https://wa.me/593998712321?text=${encodeURIComponent(mensaje)}`;

    botones.forEach(boton => {

        if (boton) {
            boton.href = enlace;
            boton.target = "_blank";
            boton.rel = "noopener noreferrer";
        }

    });

}

    // =====================================
    // CARGAR PRODUCTOS RELACIONADOS
    // =====================================

    function cargarProductosRelacionados(productos, productoActual) {

        const contenedor =
            document.getElementById("relacionados-grid");

        const seccion =
            document.getElementById("productos-relacionados");

        if (!contenedor || !seccion) {

            console.warn(
                "No se encontró la sección de productos relacionados."
            );

            return;
        }

        // Obtener objetivo del producto actual
        const objetivoActual = String(
            productoActual.objetivo || ""
        ).trim().toLowerCase();

        // Buscar productos con el mismo objetivo
        const relacionados = productos.filter(producto => {

            const mismoObjetivo = String(
                producto.objetivo || ""
            ).trim().toLowerCase();

            return (
                String(producto.id) !== String(productoActual.id) &&
                objetivoActual !== "" &&
                mismoObjetivo === objetivoActual
            );

        });

        // Limpiar contenedor
        contenedor.innerHTML = "";

        // Si no existen productos relacionados
        if (relacionados.length === 0) {

            seccion.style.display = "none";
            return;

        }

        seccion.style.display = "";

        // Crear tarjetas de productos relacionados
        relacionados.forEach(producto => {

            const tarjeta = document.createElement("a");

            tarjeta.classList.add("relacionado-card");

            tarjeta.href =
                `producto.html?id=${encodeURIComponent(producto.id)}`;


            // =====================================
            // IMAGEN DEL PRODUCTO
            // =====================================

            const imagen = document.createElement("img");

            // Obtener imagen principal o primera secundaria
            const rutaImagen =
                producto.imagenPrincipal ||
                (
                    Array.isArray(producto.imagenes) &&
                    producto.imagenes.length > 0
                        ? producto.imagenes[0]
                        : ""
                );

            if (rutaImagen) {

                imagen.src = new URL(
                    rutaImagen,
                    document.baseURI
                ).href;

            }

            imagen.alt = producto.nombre || "Producto";

            imagen.loading = "lazy";

            imagen.style.display = "block";
            imagen.style.width = "100%";
            imagen.style.height = "230px";
            imagen.style.objectFit = "contain";
            imagen.style.padding = "15px";
            imagen.style.boxSizing = "border-box";

            // Si falla la imagen, ocultar solamente la imagen
            imagen.onerror = function () {

                console.error(
                    "No se pudo cargar la imagen de:",
                    producto.nombre,
                    rutaImagen
                );

                this.style.display = "none";

            };


            // =====================================
            // NOMBRE
            // =====================================

            const nombre = document.createElement("h3");

            nombre.textContent =
                producto.nombre || "Producto sin nombre";


            // =====================================
            // DESCRIPCIÓN
            // =====================================

            const descripcion = document.createElement("p");

            descripcion.textContent =
                producto.descripcion || "Descripción no disponible.";


            // =====================================
            // PRECIO
            // =====================================

            const precio = document.createElement("span");

            precio.classList.add("relacionado-precio");

            const valorPrecio = Number(producto.precio);

            if (
                producto.precio !== null &&
                producto.precio !== undefined &&
                producto.precio !== "" &&
                Number.isFinite(valorPrecio)
            ) {

                precio.textContent = valorPrecio.toLocaleString("es-EC", {
                    style: "currency",
                    currency: "USD"
                });

            } else {

                precio.textContent = "Precio no disponible";

            }


            // =====================================
            // AGREGAR ELEMENTOS A LA TARJETA
            // =====================================

            tarjeta.appendChild(imagen);
            tarjeta.appendChild(nombre);
            tarjeta.appendChild(descripcion);
            tarjeta.appendChild(precio);

            contenedor.appendChild(tarjeta);

        });

    }


    // =====================================
    // MOSTRAR ERROR
    // =====================================

    function mostrarError(mensaje) {

        const layout = document.querySelector(".producto-layout");

        if (layout) {

            layout.innerHTML = `
                <div style="
                    width: 100%;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 30px;
                    box-sizing: border-box;
                    background: #F5F5F0;
                ">

                    <h2 style="color: #203D30; margin-bottom: 15px;">
                        ¡Ups! Algo salió mal
                    </h2>

                    <p style="color: #666; margin-bottom: 25px;">
                        ${mensaje}
                    </p>

                    <a href="catalogo.html" style="
                        background: #203D30;
                        color: white;
                        padding: 12px 25px;
                        border-radius: 30px;
                        text-decoration: none;
                        font-weight: bold;
                    ">
                        Volver al catálogo
                    </a>

                </div>
            `;

        }

    }

});