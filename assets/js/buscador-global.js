/* =====================================
   BUSCADOR GLOBAL FAKULTI
   Funciona desde cualquier página
===================================== */

document.addEventListener("DOMContentLoaded", iniciarBuscadorGlobal);

function iniciarBuscadorGlobal() {

    const buscador = document.getElementById("buscar-producto");

    if (!buscador) return;

    // Detectar cuando el usuario presiona ENTER
    buscador.addEventListener("keydown", function (evento) {

        if (evento.key === "Enter") {

            evento.preventDefault();

            ejecutarBusqueda(this.value);

        }

    });

}


/* =====================================
   EJECUTAR BÚSQUEDA
===================================== */

function ejecutarBusqueda(texto) {

    const busqueda = texto.trim();

    // No realizar búsquedas vacías
    if (!busqueda) return;

    // Crear URL del catálogo
    const url = new URL("catalogo.html", window.location.href);

    // Enviar término de búsqueda
    url.searchParams.set("buscar", busqueda);

    // Si ya estamos en catálogo, conservar el objetivo seleccionado
    if (window.location.pathname.toLowerCase().endsWith("/catalogo.html")) {

        const parametrosActuales = new URLSearchParams(window.location.search);

        const objetivo = parametrosActuales.get("objetivo");

        if (objetivo) {
            url.searchParams.set("objetivo", objetivo);
        }

    }

    // Redireccionar al catálogo
    window.location.href = url.toString();

}