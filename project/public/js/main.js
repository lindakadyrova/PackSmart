document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");
  const dateInput = document.getElementById("date");

  const today = new Date();
  const yyyy = today.getFullYear();
  let mm = today.getMonth() + 1;
  let dd = today.getDate();

  if (dd < 10) dd = "0" + dd;
  if (mm < 10) mm = "0" + mm;

  const minDate = `${yyyy}-${mm}-${dd}`;

  if (dateInput) {
    dateInput.setAttribute("min", minDate);
  }

  // Haupt-Button Event
  if (makeListBtn) {
    makeListBtn.addEventListener("click", async function () {
      const originalText = makeListBtn.innerHTML;
      const cityInput = document.getElementById("city");
      // const dateInput = document.getElementById("date");
      const daysInput = document.getElementById("days");

      const city = cityInput.value;
      const date = dateInput.value;
      const days = parseInt(daysInput.value);

      removeErrors();

      // Validierung
      let hasError = false;
      if (!city.trim()) {
        markFieldAsError(cityInput, "Please enter a city!");
        hasError = true;
      }
      if (!date) {
        markFieldAsError(dateInput, "Please select a date!");
        hasError = true;
      }
      if (new Date(date) < new Date(minDate)) {
        markFieldAsError(dateInput, "Travel date cannot be in the past!");
        hasError = true;
      }
      if (!days || days <= 0 || isNaN(days)) {
        markFieldAsError(daysInput, "Please enter a valid duration!");
        hasError = true;
      }

      if (hasError) return;

      try {
        makeListBtn.disabled = true;
        makeListBtn.innerHTML = "<span>Loading...</span>";

        // API Calls
        const weatherRes = await fetch(
          `/api/weather?city=${city}&date=${date}`);
        if (!weatherRes.ok) throw new Error("Could not connect to weather service.");
        
        const weatherJson = await weatherRes.json();
        if (weatherJson.error) throw new Error(weatherJson.error);

        const itemsRes = await fetch("/api/items");
        if (!itemsRes.ok) throw new Error("Packing items file not found on server.");

        const itemsData = await itemsRes.json();

        if (!itemsData || !Array.isArray(itemsData.basics)) {
          throw new Error("The packing list format is invalid.");
        }

        // Logik für Items
        let finalItems = [...itemsData.basics];
        const temp = weatherJson.weather.temperature.afternoon;
        const isRainy =
          weatherJson.weather.precipitation &&
          weatherJson.weather.precipitation > 0;

        const ws = itemsData.weather_specific || {};
        if (temp < 12 && ws.cold) finalItems.push(...ws.cold);
        if (temp > 22 && ws.sun) finalItems.push(...ws.sun);
        if (isRainy && ws.rain) finalItems.push(...ws.rain);

        renderList(weatherJson.cityName, finalItems, days);

      } catch (error) {
        console.error("Detailed Log:", error);
        alert("Items couldn't be loaded"); 
      } finally {
        makeListBtn.disabled = false;
        makeListBtn.innerHTML = originalText;
      }
    });
  }
});

function renderList(cityName, items, days) {
  const container = document.getElementById("result-container");
  const dayText = days === 1 ? "Day" : "Days";

  container.classList.remove("fade-in");

  container.innerHTML = `
    <div class="list-card">
        <h2>Packing list for ${cityName} <span class="days-label">(${days} ${dayText})</span></h2>
        
        <div style="display: flex; gap: 10px; margin-bottom: 20px;">
            <input type="text" id="customItemInput" placeholder="Add item..." style="margin: 0; flex-grow: 1;">
            <button id="addItemBtn" style="margin: 0; padding: 10px 20px;">Add</button>
        </div>

        <ul class="packing-list" id="main-packing-list">
            ${items
              .map(
                (item) => `
                <li class="list-item">
                    <span>${item}</span>
                    <input type="checkbox" class="item-checkbox" checked>
                </li>
            `,
              )
              .join("")}
        </ul>
        <button id="saveListBtn" class="save-btn" style="width: 100%;">Save List</button>
    </div>`;

  void container.offsetWidth;
  container.classList.add("fade-in");

  const inputField = document.getElementById("customItemInput");
  const addBtn = document.getElementById("addItemBtn");
  const list = document.getElementById("main-packing-list");

  const addNewItem = () => {
    const text = inputField.value.trim();
    removeErrors();
    if (text === "") {
      markFieldAsError(inputField, "Please enter an item name!");
      return;
    }
    const li = document.createElement("li");
    li.className = "list-item item-added-blink";
    li.innerHTML = `
        <span>${text}</span>
        <input type="checkbox" class="item-checkbox" checked>
      `;
    list.prepend(li);
    inputField.value = "";
    inputField.focus();
  };

  addBtn.addEventListener("click", addNewItem);
  inputField.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addNewItem();
  });

  document.getElementById("saveListBtn").addEventListener("click", () => {
    const currentItems = Array.from(document.querySelectorAll(".list-item"))
      .filter((li) => li.querySelector(".item-checkbox").checked)
      .map((li) => li.querySelector("span").textContent);

    const departureDateValue = document.getElementById("date").value;
    saveToLocalStorage(cityName, currentItems, days, departureDateValue);
  });
}

// Hilfsfunktionen für LocalStorage
function saveToLocalStorage(city, items, days, date) {
  const existingLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];
  existingLists.push({
    id: Date.now(),
    city,
    items,
    days,
    departureDate: date,
  });
  localStorage.setItem("mySavedLists", JSON.stringify(existingLists));
  alert(`List for ${city} saved!`);
}

function markFieldAsError(inputElement, message) {
  inputElement.classList.add("input-error");
  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.textContent = message;

  if (inputElement.id === "customItemInput") {
    inputElement.parentElement.insertAdjacentElement("afterend", errorDiv);
  } else {
    inputElement.insertAdjacentElement("afterend", errorDiv);
  }
}

function removeErrors() {
  document.querySelectorAll(".error-message").forEach((el) => el.remove());
  document.querySelectorAll(".input-error").forEach((el) => {
    el.classList.remove("input-error");
  });
}
