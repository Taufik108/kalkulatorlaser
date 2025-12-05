// INISIALISASI FIREBASE (opsional — bila __firebase_config disuntik, skrip akan inisialisasi)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, setLogLevel } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

setLogLevel('debug');

const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
let app, db, auth;
if (firebaseConfig) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    (async function authenticate() {
        try {
            if (initialAuthToken) {
                await signInWithCustomToken(auth, initialAuthToken);
            } else {
                await signInAnonymously(auth);
            }
        } catch (e) {
            console.error('Firebase auth failed', e);
        }
    })();
}

const CARBON_STEEL_DATA = [
    { thickness: 0.5, Low: 75000, Medium: 100000, Hard: 175000 },
    { thickness: 0.8, Low: 115000, Medium: 150000, Hard: 250000 },
    { thickness: 1, Low: 150000, Medium: 185000, Hard: 300000 },
    { thickness: 1.2, Low: 185000, Medium: 225000, Hard: 325000 },
    { thickness: 1.5, Low: 200000, Medium: 250000, Hard: 350000 },
    { thickness: 2, Low: 250000, Medium: 285000, Hard: 450000 },
    { thickness: 3, Low: 350000, Medium: 400000, Hard: 500000 },
    { thickness: 4, Low: 475000, Medium: 525000, Hard: 550000 },
    { thickness: 5, Low: 525000, Medium: 650000, Hard: 700000 },
    { thickness: 6, Low: 650000, Medium: 750000, Hard: 850000 }
];

const STAINLESS_STEEL_DATA = [
    { thickness: 0.5, Low: 125000, Medium: 150000, Hard: 300000 },
    { thickness: 0.8, Low: 150000, Medium: 200000, Hard: 350000 },
    { thickness: 1, Low: 200000, Medium: 225000, Hard: 400000 },
    { thickness: 1.2, Low: 250000, Medium: 275000, Hard: 450000 },
    { thickness: 1.5, Low: 275000, Medium: 325000, Hard: 500000 },
    { thickness: 2, Low: 325000, Medium: 350000, Hard: 550000 },
    { thickness: 3, Low: 360000, Medium: 425000, Hard: 600000 },
    { thickness: 4, Low: 525000, Medium: 600000, Hard: 750000 },
    { thickness: 5, Low: 650000, Medium: 780000, Hard: 950000 },
    { thickness: 6, Low: 825000, Medium: 950000, Hard: 1250000 }
];

const ACP_DATA = [
    { thickness: 3, Low: 125000, Medium: 150000, Hard: 175000 },
    { thickness: 4, Low: 150000, Medium: 175000, Hard: 200000 }
];

const HMRPVCMDF_DATA = [
    { thickness: 3, display: "3-6 mm", Low: 75000, Medium: 125000, Hard: 175000 },
    { thickness: 9, Low: 100000, Medium: 150000, Hard: 250000 },
    { thickness: 10, Low: 125000, Medium: 180000, Hard: 275000 },
    { thickness: 12, Low: 150000, Medium: 200000, Hard: 300000 },
    { thickness: 15, Low: 180000, Medium: 250000, Hard: 325000 },
    { thickness: 18, Low: 250000, Medium: 300000, Hard: 350000 }
];

const ALL_PRICE_DATA = {
    CarbonSteel: CARBON_STEEL_DATA,
    StainlessSteel: STAINLESS_STEEL_DATA,
    ACP: ACP_DATA,
    HMRPVCMDF: HMRPVCMDF_DATA
};

const materialTypeEl = document.getElementById('material-type');
const thicknessEl = document.getElementById('thickness');
const qualityEl = document.getElementById('quality');
const lengthEl = document.getElementById('length');
const widthEl = document.getElementById('width');

const totalPriceDisplay = document.getElementById('total-price-display');
const priceDetailsEl = document.getElementById('price-details');
const basePriceDisplay = document.getElementById('base-price-display');
const areaDisplay = document.getElementById('area-display');
const lengthWidthDisplay = document.getElementById('length-width-display');
const selectedQualityEl = document.getElementById('selected-quality');
const selectedThicknessEl = document.getElementById('selected-thickness');
const selectedMaterialEl = document.getElementById('selected-material');

const formatRupiah = (number) => {
    if (!Number.isFinite(number)) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(Math.round(number));
};

function populateThicknessOptions() {
    thicknessEl.innerHTML = '<option value="">-- Pilih Ketebalan --</option>';
    const selectedMaterial = materialTypeEl.value;
    const currentPriceData = ALL_PRICE_DATA[selectedMaterial];
    if (currentPriceData) {
        currentPriceData.forEach(data => {
            const option = document.createElement('option');
            option.value = data.thickness;
            option.textContent = data.display ? data.display : data.thickness + ' mm';
            thicknessEl.appendChild(option);
        });
    }
    qualityEl.value = "";
    lengthEl.value = "";
    widthEl.value = "";
    calculatePrice();
}

function calculatePrice() {
    const materialType = materialTypeEl.value;
    const thickness = parseFloat(thicknessEl.value);
    const quality = qualityEl.value;
    const length = parseFloat(lengthEl.value);
    const width = parseFloat(widthEl.value);

    const currentPriceData = ALL_PRICE_DATA[materialType];

    const isThicknessSelected = !isNaN(thickness);
    qualityEl.disabled = !isThicknessSelected;
    lengthEl.disabled = !(isThicknessSelected && quality);
    widthEl.disabled = !(isThicknessSelected && quality);

    if (!currentPriceData || !isThicknessSelected || !quality || isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
        totalPriceDisplay.textContent = formatRupiah(0);
        priceDetailsEl.classList.add('hidden');
        return;
    }

    const selectedData = currentPriceData.find(data => data.thickness === thickness);
    let basePrice = selectedData ? selectedData[quality] : 0;

    if (!basePrice) {
        console.error("Data harga tidak ditemukan untuk kombinasi ini.");
        totalPriceDisplay.textContent = formatRupiah(0);
        priceDetailsEl.classList.add('hidden');
        return;
    }

    const area = length * width;
    const calculatedPrice = area * basePrice;

    let materialName;
    if (materialType === 'CarbonSteel') {
        materialName = 'Besi / Carbon Steel';
    } else if (materialType === 'StainlessSteel') {
        materialName = 'Stainless Steel';
    } else if (materialType === 'ACP') {
        materialName = 'ACP';
    } else if (materialType === 'HMRPVCMDF') {
        materialName = 'HMR-PVC-MDF';
    }
    selectedMaterialEl.textContent = materialName;

    const selectedDataForDisplay = currentPriceData.find(data => data.thickness === thickness);
    const thicknessDisplay = selectedDataForDisplay.display ? selectedDataForDisplay.display : thickness + ' mm';

    selectedThicknessEl.textContent = thicknessDisplay;
    selectedQualityEl.textContent = quality;
    basePriceDisplay.textContent = formatRupiah(basePrice);
    lengthWidthDisplay.textContent = `${length.toFixed(2)} x ${width.toFixed(2)}`;
    areaDisplay.textContent = area.toFixed(2);
    priceDetailsEl.classList.remove('hidden');

    totalPriceDisplay.textContent = formatRupiah(calculatedPrice);
}

document.addEventListener('DOMContentLoaded', () => {
    populateThicknessOptions();
    materialTypeEl.addEventListener('change', populateThicknessOptions);

    const inputs = document.querySelectorAll('#calculator-form select, #calculator-form input[type="number"]');
    inputs.forEach(input => {
        if (input.id !== 'material-type') {
            input.addEventListener('change', calculatePrice);
            input.addEventListener('input', calculatePrice);
        }
    });

    calculatePrice();
});