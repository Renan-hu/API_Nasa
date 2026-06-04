async function buscar() {

    const astro =
        document.getElementById("astro").value;

    const resposta =
        await fetch(`/buscar?astro=${astro}`);

    const imagens =
        await resposta.json();

    mostrarImagens(imagens);

}

function mostrarImagens(imagens) {

    const carousel =
        document.getElementById("carouselNASA");

    const carouselInner =
        document.getElementById("carousel-inner");

    const mensagem =
        document.getElementById("mensagem");

    carouselInner.innerHTML = "";

    if (imagens.length === 0) {

        mensagem.textContent =
            "Nenhuma imagem encontrada.";

        carousel.classList.add("d-none");

        return;
    }

    mensagem.textContent = "";

    carousel.classList.remove("d-none");

    imagens.forEach((img, indice) => {

        const slide =
            document.createElement("div");

        slide.classList.add("carousel-item");

        if (indice === 0) {
            slide.classList.add("active");
        }

        const imagem =
            document.createElement("img");

        imagem.src = img.url;
        imagem.classList.add("d-block");
        imagem.classList.add("w-100");

        const legenda =
            document.createElement("div");

        legenda.classList.add("carousel-caption");

        const titulo =
            document.createElement("h5");

        titulo.textContent = img.title;

        legenda.appendChild(titulo);

        slide.appendChild(imagem);
        slide.appendChild(legenda);

        carouselInner.appendChild(slide);

    });

}