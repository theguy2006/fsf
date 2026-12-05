
    const elementos = document.querySelectorAll(
        '.transformacoes .card, .filosofia-imagem'
    );

    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observador.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    elementos.forEach((elemento) => {
        elemento.classList.add('reveal');
        observador.observe(elemento);
    });