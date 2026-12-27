(function (global) {
    const GRUPOS_CATEGORIA = [
        ['collar', ['collar', 'collares', 'cadena', 'cadenas']],
        ['cadena', ['cadena', 'cadenas']],
        ['arete', ['arete', 'aretes']],
        ['pulsera', ['pulsera', 'pulseras']],
        ['anillo', ['anillo', 'anillos']],
        ['juego', ['juego', 'juegos']],
        ['reloj', ['reloj', 'relojes']],
        ['segunda mano', ['segunda mano', 'segundamano']],
        ['nuevo', ['nuevo', 'nuevos']],
        ['infantil', ['infantil', 'infantiles']]
    ];

    function escaparRegex(txt) {
        return String(txt || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function normalizarTituloProducto(nombre = '', categoria = '') {
        let limpio = String(nombre || '').replace(/\s+/g, ' ').trim();
        if (!limpio) return '';

        const cat = String(categoria || '').replace(/\s+/g, ' ').trim();

        let anterior = '';
        while (limpio !== anterior) {
            anterior = limpio;

            // 1) Si empieza por categoría repetida (ej: "Gafas Gafas UV" o "Collar Collar X")
            if (cat) {
                const catEsc = escaparRegex(cat);
                limpio = limpio.replace(new RegExp(`^(${catEsc}\\s+)+(?=${catEsc}\\b)`, 'i'), '');
            }

            // 2) Grupos conocidos (singular/plural y cruces como "Cadenas Collar...")
            for (const [canon, variantes] of GRUPOS_CATEGORIA) {
                const patron = variantes.map(escaparRegex).join('|');
                const regex = new RegExp(`^((?:${patron})\\s+)+(?:${patron})\\b\\s*`, 'i');
                if (regex.test(limpio)) {
                    const etiqueta = canon.charAt(0).toUpperCase() + canon.slice(1);
                    limpio = limpio.replace(regex, `${etiqueta} `);
                }
            }

            // 3) Cualquier palabra inicial repetida idéntica
            limpio = limpio.replace(/^([a-záéíóúñ]+)\s+\1\b\s*/i, '$1 ');
        }

        return limpio.replace(/\s+/g, ' ').trim();
    }

    global.normalizarTituloProducto = normalizarTituloProducto;

        if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            GRUPOS_CATEGORIA,
            normalizarTituloProducto
        };
    }

    
})(typeof window !== 'undefined' ? window : globalThis);
