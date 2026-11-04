
// Get HTML Elements

const loanAmount = document.getElementById("loanAmount");
const interestRate = document.getElementById("interestRate");
const loanTenure = document.getElementById("loanTenure");

const amountRange = document.getElementById("amountRange");
const rateRange = document.getElementById("rateRange");
const tenureRange = document.getElementById("tenureRange");

const calculateBtn = document.getElementById("calculateBtn");


// Result Elements

const monthlyEMI = document.getElementById("monthlyEMI");
const principalAmount = document.getElementById("principalAmount");
const totalInterest = document.getElementById("totalInterest");
const totalPayment = document.getElementById("totalPayment");

const principalBar = document.getElementById("principalBar");
const interestBar = document.getElementById("interestBar");

const principalPercent = document.getElementById("principalPercent");
const interestPercent = document.getElementById("interestPercent");

const errorMessage = document.getElementById("errorMessage");


// Format Number into Indian Currency

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);

}


// EMI Calculation Function

function calculateEMI() {

    // Get Input Values

    const P = Number(loanAmount.value);
    const annualRate = Number(interestRate.value);
    const years = Number(loanTenure.value);

    // Validate Input

    if (
        !Number.isFinite(P) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(years) ||
        P < 1000 ||
        annualRate < 0 ||
        annualRate > 100 ||
        years < 1 ||
        years > 30
    ) {

        errorMessage.textContent =
            "Please enter valid loan details.";

        return;
    }

    errorMessage.textContent = "";


    // Convert Annual Rate into Monthly Rate

    const R = annualRate / 12 / 100;


    // Convert Years into Months

    const N = years * 12;


    // Calculate EMI

    let EMI;

    if (R === 0) {

        EMI = P / N;

    } else {

        const power = Math.pow(1 + R, N);

        EMI = (P * R * power) / (power - 1);

    }


    // Calculate Total Payment

    const total = EMI * N;


    // Calculate Total Interest

    const interest = total - P;


    // Calculate Percentages

    const principalPercentage = (P / total) * 100;

    const interestPercentage = (interest / total) * 100;


    // Display Results

    monthlyEMI.textContent = formatCurrency(EMI);

    principalAmount.textContent = formatCurrency(P);

    totalInterest.textContent = formatCurrency(interest);

    totalPayment.textContent = formatCurrency(total);


    // Update Progress Bar

    principalBar.style.width =
        principalPercentage + "%";

    interestBar.style.width =
        interestPercentage + "%";


    // Display Percentages

    principalPercent.textContent =
        principalPercentage.toFixed(1) + "%";

    interestPercent.textContent =
        interestPercentage.toFixed(1) + "%";

}


// Sync Input Fields and Range Sliders

function syncInputs(input, range) {

    input.addEventListener("input", function () {

        range.value = input.value;

        calculateEMI();

    });

    range.addEventListener("input", function () {

        input.value = range.value;

        calculateEMI();

    });

}


// Connect Inputs with Sliders

syncInputs(loanAmount, amountRange);

syncInputs(interestRate, rateRange);

syncInputs(loanTenure, tenureRange);


// Calculate Button

calculateBtn.addEventListener("click", calculateEMI);


// Initial Calculation

calculateEMI();
