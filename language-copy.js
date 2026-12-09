(function () {
  const materials = {
    "Titanio chapado en oro": ["Gold-plated titanium", "Titane plaqué or"],
    "Sin montura": ["Rimless", "Sans cercle"],
    "Montura completa": ["Full rim", "Cerclée"],
    "Media montura": ["Semi-rimless", "Demi-cerclée"],
    "Hombre": ["Men", "Homme"],
    "Mujer": ["Women", "Femme"],
    "Idioma": ["Language", "Langue"],
    "Inicio |": ["Home |", "Accueil |"],
    "Catálogo |": ["Catalogue |", "Catalogue |"],
    "Catálogo completo |": ["Complete catalogue |", "Catalogue complet |"],
    "Continúe explorando la colección.": ["Explore more of the collection.", "Poursuivez votre découverte de la collection."],
    "Catálogo Silhouette": ["Silhouette catalogue", "Catalogue Silhouette"],
    "Ver productos anteriores": ["Previous products", "Produits précédents"],
    "Ver productos siguientes": ["Next products", "Produits suivants"],
    "Abrir mi pedido": ["Open my selection", "Ouvrir ma sélection"],
    "null": ["Not specified", "Non renseigné"],
    "Titanio de alta tecnología": ["High-tech titanium", "Titane high-tech"],
    "Titanio chapado en oro de 23 quilates": ["23-carat gold-plated titanium", "Titane plaqué or 23 carats"],
    "Oro macizo de 18 quilates": ["18-carat solid gold", "Or massif 18 carats"],
    "Anillos impresos en 3D": ["3D-printed rings", "Cercles imprimés en 3D"],
    "Cuerno de búfalo": ["Buffalo horn", "Corne de buffle"],
    "Piel vegana": ["Vegan leather", "Cuir végan"],
    "Titanio": ["Titanium", "Titane"],
    "Acetato": ["Acetate", "Acétate"],
    "Metal": ["Metal", "Métal"],
    "Todos los derechos reservados.": ["All rights reserved.", "Tous droits réservés."],
    "Video explicativo Silhouette B2B": ["Silhouette presentation for optical professionals", "Présentation Silhouette pour les professionnels de l’optique"]
  };
  function finish(source, lang) {
    if (lang === "es") return source;
    let value = source;
    for (const [key, translations] of Object.entries(materials).sort((a,b)=>b[0].length-a[0].length)) value = value.split(key).join(translations[lang === "en" ? 0 : 1]);
    value = value.replace(/, forma ([^,]+), color (.+), vista (\d+) de (\d+)/gi, lang === "en" ? ", shape $1, colour $2, view $3 of $4" : ", forme $1, coloris $2, vue $3 sur $4");
    value = value.replace(/^(\d+) productos encontrados$/i, lang === "en" ? "$1 products found" : "$1 produits trouvés");
    value = value.replace(/^(\d+) modelos disponibles para recorrer\.$/i, lang === "en" ? "$1 models to explore." : "$1 modèles à découvrir.");
    value = value.replace(/^Abrir (Akoni|JISCO|Silhouette|Balmain Eyewear|Alfred Kerbs)$/, lang === "en" ? "Open $1" : "Ouvrir $1");
    return value;
  }
  function description(source, lang) {
    if (lang === "es") return null;
    const match = source.match(/^(.+?) es (una montura óptica|una montura solar|una gafa de sol|unas gafas de sol) Silhouette en (.+?), disponible en (\d+) acabados(?: y (\d+) formas)? verificados para la selección profesional de Innova Eyewear\.$/i);
    if (!match) return null;
    const [, name, kind, material, finishes, shapes] = match;
    const solar = kind !== "una montura óptica";
    const translatedMaterial = finish(material, lang);
    const missingMaterial = /^(?:null|undefined|—)$/i.test(material);
    if (lang === "en") return `${name} is a Silhouette ${solar ? "sunglass" : "optical"} frame${missingMaterial ? "" : ` made from ${translatedMaterial}`}, available in ${finishes} verified ${finishes === "1" ? "finish" : "finishes"}${shapes ? ` and ${shapes} lens shapes` : ""} in Innova Eyewear’s professional selection.`;
    return `${name} est une monture ${solar ? "solaire" : "optique"} Silhouette${missingMaterial ? "" : ` en ${translatedMaterial}`}, proposée en ${finishes} ${finishes === "1" ? "finition vérifiée" : "finitions vérifiées"}${shapes ? ` et ${shapes} formes de verres` : ""} dans la sélection professionnelle d’Innova Eyewear.`;
  }
  window.INNOVA_SILHOUETTE_TEXT = { description, finish };
})();
