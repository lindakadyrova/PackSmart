document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");

  makeListBtn.addEventListener("click", function () {
    const cityInput = document.getElementById("city");
    const dateInput = document.getElementById("date");
    const daysInput = document.getElementById("days");

    const city = cityInput.value;
    const date = dateInput.value;
    const days = daysInput.value;

    let hasError = false;

    if (!city.trim()) {
      markFieldAsError(cityInput, "Please enter a city!");
      hasError = true;
    }

    if (!date) {
      markFieldAsError(dateInput, "Please select a date!");
      hasError = true;
    }

    if (!days || days <= 0 || isNaN(days)) {
      markFieldAsError(
        daysInput,
        "Please enter a valid duration (number of days)!",
      );
      hasError = true;
    }

    if (hasError) {
      return;
    }

    console.log("Generiere Packliste für:");
    console.log("Stadt:", city);
    console.log("Datum:", date);
    console.log("Tage:", days);

    alert(
      `Packliste wird generiert für:\nStadt: ${city}\nDatum: ${date}\nDauer: ${days} Tage`,
    );
  });

  function markFieldAsError(inputElement, errorMessage) {
    inputElement.style.border = "2px solid #dc3545";
    inputElement.style.backgroundColor = "#fff5f5";

    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.style.color = "#dc3545";
    errorDiv.style.fontSize = "0.875rem";
    errorDiv.style.marginTop = "5px";
    errorDiv.textContent = errorMessage;

    const existingError = inputElement.nextElementSibling;
    if (existingError && existingError.className === "error-message") {
      existingError.remove();
    }

    inputElement.insertAdjacentElement("afterend", errorDiv);

    if (!document.querySelector(".error-message:first-of-type")) {
      inputElement.focus();
    }
  }

  function removeErrorStyles() {
    const inputs = document.querySelectorAll("#city, #date, #days");
    inputs.forEach((input) => {
      input.style.border = "";
      input.style.backgroundColor = "";
    });

    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());
  }
});