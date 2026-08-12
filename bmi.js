const form = document.getElementById("bmiForm");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    calculateBMI();

});


function calculateBMI() {

    const weight = parseFloat(
        document.getElementById("weight").value
    );

    const height = parseFloat(
        document.getElementById("height").value
    );


    // Validate input
    if (
        isNaN(weight) ||
        isNaN(height) ||
        weight <= 0 ||
        height <= 0
    ) {

        alert("Please enter valid weight and height.");

        return;
    }


    // Calculate BMI
    const bmi = weight / (height * height);

    let category = "";
    let suggestion = "";


    // Determine BMI category
    if (bmi < 18.5) {

        category = "Underweight";

        suggestion =
            "Consider maintaining a balanced, nutritious diet and consult a healthcare professional if you have concerns.";

    }

    else if (bmi >= 18.5 && bmi < 25) {

        category = "Normal Weight";

        suggestion =
            "Great! Maintain your healthy lifestyle with a balanced diet, regular exercise and adequate sleep.";

    }

    else if (bmi >= 25 && bmi < 30) {

        category = "Overweight";

        suggestion =
            "Focus on balanced nutrition and regular physical activity. Consider speaking with a healthcare professional for personalized guidance.";

    }

    else {

        category = "Obese";

        suggestion =
            "Consider discussing your health and lifestyle with a qualified healthcare professional for personalized guidance.";

    }


    // Display result
    document.getElementById("bmiValue").textContent =
        bmi.toFixed(1);

    document.getElementById("bmiCategory").textContent =
        category;

    document.getElementById("healthSuggestion").textContent =
        suggestion;


    // Update badge
    const badge = document.getElementById("bmiBadge");

    badge.textContent = category;


    // Change badge appearance
    badge.style.background = "#e8f2ff";
    badge.style.color = "#2563eb";
}


// Reset calculator
resetBtn.addEventListener("click", function () {

    form.reset();

    document.getElementById("bmiValue").textContent = "--";

    document.getElementById("bmiCategory").textContent = "--";

    document.getElementById("healthSuggestion").textContent =
        "Enter your weight and height to receive a personalized BMI-based suggestion.";

    document.getElementById("bmiBadge").textContent =
        "Waiting";

    document.getElementById("bmiBadge").style.background =
        "#e5e7eb";

    document.getElementById("bmiBadge").style.color =
        "#6b7280";

});