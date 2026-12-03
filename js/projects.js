// =====================
// DADOS DOS PROJETOS
// =====================

console.log("VERSAO NOVA DO PROJECTS.JS");

const projects = [
    {
    title: "O Enigma do Livro Perdido - Bitsy",
    image: "assets/images/oenigmadolivroperdido.png",
    description: "Jogo No-Code criado como Projeto de faculdade.",
    link: "pages/projects/enigma-livro-perdido.html"
    },

    {
        title: "Programa Cofre Seguro - Python",
        image: "assets/images/cofreseguro.png",
        description: "Sistema de gerenciamento de senhas desenvolvido em Python.",
        link: "pages/projects/cofre-seguro.html"
    },

    /*{
    title: "Portfólio Pessoal",
    image: "assets/images/portfolio.png",
    description: "Site para apresentação dos meus projetos e habilidades.",
    link: "pages/projects/portfolio-pessoal.html"
    },*/

    {
        title: "App para Loja de Móveis - AppSheet",
        image: "assets/images/appsheet-home.jpg",
        description: "Aplicação desenvolvida utilizando AppSheet.",
        link: "pages/projects/app-loja-moveis.html"
    },

    /*{
        title: "Projeto Arduino",
        image: "assets/images/arduino.png",
        description: "Protótipo utilizando sensores e Arduino.",
        link: "pages/projects/projeto-arduino.html"
    }*/
];


// =====================
// GERAR CARDS
// =====================

const projectsContainer =
    document.getElementById("projects-container");

if (projectsContainer) {

    projects.forEach(project => {

        const card = document.createElement("div");

        card.classList.add("home-project-card");

        card.innerHTML = `
            <a href="${project.link}">

                <img
                    src="${project.image}"
                    alt="${project.title}"
                    class="home-project-image"
                >

                <h3>${project.title}</h3>

            </a>
        `;

        projectsContainer.appendChild(card);

    });

}

// =====================
// CARROSSEL
// =====================

const container =
    document.getElementById("projects-container");

const nextButton =
    document.getElementById("next-project");

const prevButton =
    document.getElementById("prev-project");

if (
    container &&
    nextButton &&
    prevButton
) {

    nextButton.addEventListener("click", () => {

        container.scrollBy({
            left: 300,
            behavior: "smooth"
        });

    });

    prevButton.addEventListener("click", () => {

        container.scrollBy({
            left: -300,
            behavior: "smooth"
        });

    });

}
