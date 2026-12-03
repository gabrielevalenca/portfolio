
console.log("contact.js carregado");

const contactInfo = {
    email: "gabriele@email.com",
    linkedin: "https://www.linkedin.com/in/gabriele",
    whatsapp: "https://wa.me/5581996556633"
};

const contactContainer =
    document.getElementById("contact-container");

if (contactContainer) {

    contactContainer.innerHTML = `

        <a href="mailto:${contactInfo.email}">
            E-mail
        </a>

        <a href="${contactInfo.linkedin}"
           target="_blank">
            LinkedIn
        </a>

        <a href="${contactInfo.whatsapp}"
           target="_blank">
            WhatsApp
        </a>

    `;
}