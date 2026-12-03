console.log("theme.js carregado");

// =====================
// ELEMENTOS
// =====================

const lightButton =
    document.getElementById("light-mode");

const darkButton =
    document.getElementById("dark-mode");


// =====================
// ATUALIZA BOTÕES
// =====================

function updateThemeButtons() {

    lightButton.classList.remove("active-theme");
    darkButton.classList.remove("active-theme");

    if (document.body.classList.contains("dark-mode")) {

        darkButton.classList.add("active-theme");

    } else {

        lightButton.classList.add("active-theme");

    }

}


// =====================
// CARREGA TEMA SALVO
// =====================

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

updateThemeButtons();


// =====================
// MODO CLARO
// =====================

lightButton.addEventListener("click", () => {

    document.body.classList.remove("dark-mode");

    localStorage.setItem("theme", "light");

    updateThemeButtons();

});


// =====================
// MODO ESCURO
// =====================

darkButton.addEventListener("click", () => {

    document.body.classList.add("dark-mode");

    localStorage.setItem("theme", "dark");

    updateThemeButtons();

});