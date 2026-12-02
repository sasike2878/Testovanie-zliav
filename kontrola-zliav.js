
(() => {
    // Získanie označeného textu na webovej stránke
    const text = (window.getSelection()?.toString() || "")
        .replace(/\u00a0/g, " ")
        .trim();

    // Kontrola, či používateľ označil nejaký text
    if (!text) {
        alert(
            "Najprv oznac text, ktory obsahuje zlavu, " +
            "povodnu a zlacnenu cenu."
        );
        return;
    }

    // Vyhľadanie percentuálnej výšky zľavy
    const percentMatch = text.match(
        /(\d+(?:[.,]\d+)?)\s*%/
    );

    // Vyhľadanie čísel predstavujúcich ceny
    const numberRegex =
        /\d{1,3}(?:[ ,.\u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?/g;

    const numbers = [...text.matchAll(numberRegex)]
        .filter(match =>
            !/^\s*%/.test(
                text.slice(match.index + match[0].length)
            )
        );

    // Prevod čísla s čiarkou alebo bodkou na číselnú hodnotu
    const parsePrice = (value) => {
        value = value.replace(/\s/g, "");

        const comma = value.lastIndexOf(",");
        const dot = value.lastIndexOf(".");

        if (comma >= 0 && dot >= 0) {
            const separator = Math.max(comma, dot);

            value =
                value.slice(0, separator).replace(/[.,]/g, "") +
                "." +
                value.slice(separator + 1);

        } else if (comma >= 0 || dot >= 0) {
            const separator = Math.max(comma, dot);

            if (value.length - separator - 1 === 3) {
                value = value.replace(/[.,]/g, "");
            } else {
                value =
                    value.slice(0, separator) +
                    "." +
                    value.slice(separator + 1);
            }
        }

        return Number(value);
    };

    // Získanie percentuálnej hodnoty zľavy
    const discount = percentMatch
        ? Number(percentMatch[1].replace(",", "."))
        : NaN;

    // Hľadanie správnej dvojice cien
    let bestPair = null;
    let bestDifference = 1e9;

    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {

            const firstPrice = parsePrice(numbers[i][0]);
            const secondPrice = parsePrice(numbers[j][0]);

            // Ignorovanie neplatných alebo rovnakých cien
            if (
                !(firstPrice > 0 && secondPrice > 0) ||
                firstPrice === secondPrice
            ) {
                continue;
            }

            // Určenie pôvodnej a zľavnenej ceny
            const originalPrice = Math.max(
                firstPrice,
                secondPrice
            );

            const discountedPrice = Math.min(
                firstPrice,
                secondPrice
            );

            // Výpočet skutočnej percentuálnej zľavy
            const actualDiscount =
                ((originalPrice - discountedPrice) /
                    originalPrice) * 100;

            // Porovnanie vypočítanej a uvedenej zľavy
            const difference = Math.abs(
                actualDiscount - discount
            );

            // Uloženie najlepšej dvojice cien
            if (difference < bestDifference) {
                bestDifference = difference;

                bestPair = {
                    originalPrice,
                    discountedPrice,
                    actualDiscount
                };
            }
        }
    }

    // Kontrola, či sa podarilo nájsť potrebné údaje
    if (!percentMatch || !bestPair) {
        alert(
            "Nepodarilo sa najst dve ceny a percento zlavy. " +
            "Oznac naraz zlacnenu cenu, povodnu cenu " +
            "a udaj napr. -20 %."
        );
        return;
    }

    // Výpočet tolerancie zaokrúhľovania
    const decimalPlaces = (
        percentMatch[1].split(/[.,]/)[1] || ""
    ).length;

    const tolerance =
        0.5 * Math.pow(10, -decimalPlaces) + 0.02;

    // Vyhodnotenie správnosti zľavy
    const isCorrect =
        bestDifference <= tolerance;

    // Výpočet očakávanej zľavnenej ceny
    const expectedPrice = Math.round(
        bestPair.originalPrice *
        (1 - discount / 100) * 100
    ) / 100;

    // Formátovanie cien na dve desatinné miesta
    const formatPrice = (price) => {
        return price.toLocaleString("sk-SK", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Zobrazenie výsledku kontroly
    alert(
        (isCorrect
            ? "VYSLEDOK: ZLAVA SUHLASI"
            : "VYSLEDOK: NESULAD"
        ) +

        "\n\nPovodna cena: " +
        formatPrice(bestPair.originalPrice) +

        "\nZlavnena cena: " +
        formatPrice(bestPair.discountedPrice) +

        "\nUvedena zlava: " +
        discount + " %" +

        "\nVypocitana zlava: " +
        bestPair.actualDiscount.toFixed(2) + " %" +

        "\nCena pri presne uvedenej zlave: " +
        formatPrice(expectedPrice) +

        "\nRozdiel: " +
        (bestPair.discountedPrice - expectedPrice).toFixed(2) +

        "\n\nPercento je porovnane s toleranciou zaokruhlovania."
    );

})();
