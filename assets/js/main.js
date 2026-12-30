const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let current = 0;

function showSlide(index){

    slides.forEach(slide =>
        slide.classList.remove('active')
    );

    dots.forEach(dot =>
        dot.classList.remove('active')
    );

    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);
});

prevBtn.addEventListener('click', () => {

    current--;

    if(current < 0){
        current = slides.length - 1;
    }

    showSlide(current);
});

setInterval(() => {

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

}, 6000);

/* =====================================
   CARRUSEL AUTOMÁTICO DE UBICACIONES
===================================== */

(function () {

    function iniciarUbicaciones() {

        const slides = document.querySelectorAll(".ubicacion-slide");
        const anterior = document.getElementById("ubicacion-anterior");
        const siguiente = document.getElementById("ubicacion-siguiente");

        const indicadores = document.querySelectorAll(
            ".ubicaciones-indicadores .indicador"
        );

        if (!slides.length || !anterior || !siguiente) {
            return;
        }

        let posicionActual = 0;
        let intervalo;

        function mostrarUbicacion(index) {

            posicionActual = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("activo", i === posicionActual);
            });

            indicadores.forEach((indicador, i) => {
                indicador.classList.toggle("activo", i === posicionActual);
            });

        }

        function siguienteUbicacion() {
            mostrarUbicacion(posicionActual + 1);
        }

        function anteriorUbicacion() {
            mostrarUbicacion(posicionActual - 1);
        }

        function reiniciarTemporizador() {

            clearInterval(intervalo);

            intervalo = setInterval(function () {
                siguienteUbicacion();
            }, 5000);

        }

        siguiente.addEventListener("click", function () {
            siguienteUbicacion();
            reiniciarTemporizador();
        });

        anterior.addEventListener("click", function () {
            anteriorUbicacion();
            reiniciarTemporizador();
        });

        indicadores.forEach((indicador, index) => {

            indicador.addEventListener("click", function () {
                mostrarUbicacion(index);
                reiniciarTemporizador();
            });

        });

        mostrarUbicacion(0);
        reiniciarTemporizador();

        console.log("Carrusel de ubicaciones funcionando.");

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarUbicaciones);
    } else {
        iniciarUbicaciones();
    }

})();