const translations = {
    fr: {
        "title": "Étudiante en BUT Réseaux & Télécoms",
        "subtitle": "IUT de Béziers - Lina Rhoulam, actuellement en 1ère année de BUT Réseaux et Télécommunications à l'IUT. Passionnée par l'informatique et plus particulièrement par les enjeux de la cybersécurité, je développe mes compétences dans la conception d'infrastructures réseaux fiables et la protection des systèmes..",
        "skills-header": "Compétences 2025",
        "skill-python": "Bases de l'algorithmique et scripts d'automatisation.",
        "skill-linux": "Administration système, terminal Bash et gestion des droits.",
        "skill-networks": "Configuration d'équipements Cisco et protocoles de base.",
        "contact-btn": "Me contacter",
        "contact-title": "Contact"
    },
    en: {
        "title": "Networks & Telecoms Student",
        "subtitle": "Béziers Institute of Technology - Lina Rhoulam, a first-year Networks and Telecommunications student. Driven by a passion for computer science and cybersecurity, I focus on building resilient network architectures and protecting critical systems.",
        "skills-header": "2025 Skills",
        "skill-python": "Algorithm fundamentals and automation scripts.",
        "skill-linux": "System administration, Bash terminal, and permissions.",
        "skill-networks": "Cisco device configuration and core protocols.",
        "contact-btn": "Get in touch",
        "contact-title": "Contact Me"
    }
};

function setLanguage(lang) {
    Object.keys(translations[lang]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.innerText = translations[lang][key];
        }
    });
    localStorage.setItem('lina_lang', lang);
}

window.onload = () => {
    const savedLang = localStorage.getItem('lina_lang') || 'fr';
    setLanguage(savedLang);
};