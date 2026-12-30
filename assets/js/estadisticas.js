// =====================================
// ANIMACIÓN DE ESTADÍSTICAS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const seccion = document.querySelector(".estadisticas-section");

    const numeros = document.querySelectorAll(".estadistica-numero");

    if (!seccion || numeros.length === 0) return;

    function animarNumero(elemento) {

        const objetivo = Number(elemento.dataset.target);
        const prefijo = elemento.dataset.prefix || "";
        const duracion = 2500;

        const inicio = performance.now();

        function actualizarNumero(tiempoActual) {

            const progreso = Math.min(
                (tiempoActual - inicio) / duracion,
                1
            );

            // Suavizar el movimiento
            const progresoSuave = 1 - Math.pow(1 - progreso, 3);

            const valorActual = Math.floor(
                progresoSuave * objetivo
            );

            elemento.textContent =
                prefijo + valorActual.toLocaleString("en-US");

            if (progreso < 1) {
                requestAnimationFrame(actualizarNumero);
            } else {
                elemento.textContent =
                    prefijo + objetivo.toLocaleString("en-US");
            }

        }

        requestAnimationFrame(actualizarNumero);
    }

    // Detectar cuando la sección aparece en pantalla

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                numeros.forEach(numero => {
                    animarNumero(numero);
                });

                // Ejecutar solamente una vez
                observador.unobserve(seccion);

            }

        });

    }, {
        threshold: 0.35
    });

    observador.observe(seccion);

});