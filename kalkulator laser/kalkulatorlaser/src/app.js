// File: /kalkulatorlaser/kalkulatorlaser/src/app.js

import { calculatePrice, calculateArea } from './utils/priceCalculator.js';

document.addEventListener('DOMContentLoaded', () => {
    const materialTypeSelect = document.getElementById('material-type');
    const thicknessSelect = document.getElementById('thickness');
    const qualitySelect = document.getElementById('quality');
    const lengthInput = document.getElementById('length');
    const widthInput = document.getElementById('width');
    const priceDetails = document.getElementById('price-details');
    const totalPriceDisplay = document.getElementById('total-price-display');
    const basePriceDisplay = document.getElementById('base-price-display');
    const areaDisplay = document.getElementById('area-display');
    const selectedMaterial = document.getElementById('selected-material');
    const selectedQuality = document.getElementById('selected-quality');
    const selectedThickness = document.getElementById('selected-thickness');
    const lengthWidthDisplay = document.getElementById('length-width-display');

    materialTypeSelect.addEventListener('change', updateThicknessOptions);
    thicknessSelect.addEventListener('change', updateQualityOptions);
    qualitySelect.addEventListener('change', updatePrice);
    lengthInput.addEventListener('input', updatePrice);
    widthInput.addEventListener('input', updatePrice);

    function updateThicknessOptions() {
        // Logic to update thickness options based on selected material
        // Example: Populate thicknessSelect based on materialTypeSelect value
    }

    function updateQualityOptions() {
        // Logic to enable quality selection based on thickness
        qualitySelect.disabled = !thicknessSelect.value;
    }

    function updatePrice() {
        const material = materialTypeSelect.value;
        const thickness = thicknessSelect.value;
        const quality = qualitySelect.value;
        const length = parseFloat(lengthInput.value) || 0;
        const width = parseFloat(widthInput.value) || 0;

        if (material && thickness && quality && length > 0 && width > 0) {
            const area = calculateArea(length, width);
            const basePrice = calculatePrice(material, thickness, quality);
            const totalPrice = basePrice * area;

            selectedMaterial.textContent = material;
            selectedQuality.textContent = quality;
            selectedThickness.textContent = thickness;
            areaDisplay.textContent = area.toFixed(2);
            lengthWidthDisplay.textContent = `${length.toFixed(2)} x ${width.toFixed(2)}`;
            basePriceDisplay.textContent = `Rp${basePrice.toFixed(2)}`;
            totalPriceDisplay.textContent = `Rp${totalPrice.toFixed(2)}`;
            priceDetails.classList.remove('hidden');
        } else {
            priceDetails.classList.add('hidden');
        }
    }
});