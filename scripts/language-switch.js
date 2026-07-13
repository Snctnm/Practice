const translations = {
    ru: {

    },
    en: {

    }
};

function setLanguage(lang) {
    document.querySelectorAll().forEach(elem => {
        const key = elem.getAttribute();
        if (translations[lang] && translations[lang][key]) {
            elem.textContent = translations[lang][key];
        }
    });
}