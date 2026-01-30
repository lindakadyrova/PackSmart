import { apiClient } from "./apiClient.js";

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

  if (makeListBtn) {
    makeListBtn.addEventListener("click", async function () {
      const originalText = makeListBtn.innerHTML;
      const cityInput = document.getElementById("city");
      const daysInput = document.getElementById("days");

      const city = cityInput.value;
      const date = dateInput.value;
      const days = parseInt(daysInput.value);

      removeErrors();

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
        // Prüfung, falls Datum manuell eingetippt wird
        markFieldAsError(daysInput, "Please enter a valid duration!");
        hasError = true;
      }

      if (hasError) return;

      try {
        makeListBtn.disabled = true;
        makeListBtn.innerHTML = "<span>Loading...</span>";

        const weatherJson = await apiClient.getWeather(city, date);
        console.log(
          "Weather API response:",
          JSON.stringify(weatherJson, null, 2),
        );

        const itemsData = await apiClient.getItems();

        let finalItems = [...itemsData.basics];

        if (weatherJson.weather && itemsData.weather_specific) {
          const tempMax = weatherJson.weather.temperature?.max;
          const precipitation = weatherJson.weather.precipitation?.total || 0;

          if (precipitation > 0 && itemsData.weather_specific.rain) {
            finalItems.push(...itemsData.weather_specific.rain);
          }

          if (tempMax !== undefined) {
            if (tempMax <= 10) {
              if (itemsData.weather_specific.cold) {
                finalItems.push(...itemsData.weather_specific.cold);
              }
              if (tempMax <= 0 && itemsData.weather_specific.snow) {
                finalItems.push(...itemsData.weather_specific.snow);
              }
            }

            if (tempMax > 15 || days > 3) {
              if (itemsData.weather_specific.sun) {
                finalItems.push(...itemsData.weather_specific.sun);
              }
            }
          }
        }

        renderList(weatherJson.cityName, finalItems, days);
      } catch (error) {
        alert("Oops! " + error.message);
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

    if (currentItems.length === 0) {
      alert("Can't save empty list!!");
      return;
    }

    const departureDateValue = document.getElementById("date").value;
    saveToLocalStorage(cityName, currentItems, days, departureDateValue);
  });
}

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
