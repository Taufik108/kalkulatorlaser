// This file contains functions related to price calculations for the metal plates.

export function calculateArea(length, width) {
    return length * width;
}

export function getBasePrice(material, thickness, quality) {
    const prices = {
        CarbonSteel: {
            Low: { 1: 100, 2: 200, 3: 300 },
            Medium: { 1: 150, 2: 250, 3: 350 },
            Hard: { 1: 200, 2: 300, 3: 400 },
        },
        StainlessSteel: {
            Low: { 1: 250, 2: 350, 3: 450 },
            Medium: { 1: 300, 2: 400, 3: 500 },
            Hard: { 1: 350, 2: 450, 3: 550 },
        },
        ACP: {
            Low: { 1: 80, 2: 120, 3: 160 },
            Medium: { 1: 100, 2: 140, 3: 180 },
            Hard: { 1: 120, 2: 160, 3: 200 },
        },
        HMRPVCMDF: {
            Low: { 1: 60, 2: 90, 3: 120 },
            Medium: { 1: 80, 2: 110, 3: 140 },
            Hard: { 1: 100, 2: 130, 3: 160 },
        },
    };

    return prices[material][quality][thickness] || 0;
}

export function calculateTotalPrice(area, basePrice) {
    return area * basePrice;
}