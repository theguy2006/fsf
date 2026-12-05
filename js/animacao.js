document.addEventListener("DOMContentLoaded", function () {

    const imagens = document.querySelectorAll(
        ".transformacoes .card img, .filosofia-imagem img"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visivel");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    imagens.forEach(imagem => {
        imagem.classList.add("reveal");
        observer.observe(imagem);
    });

    console.log("Imagens encontradas:", imagens.length);

});