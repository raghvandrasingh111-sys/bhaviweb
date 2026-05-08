const properties = [
  {
    title: "Skyline Residency",
    location: "dwarka",
    type: "apartment",
    mode: "buy",
    priceLakh: 92,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Green Valley Villas",
    location: "rohini",
    type: "villa",
    mode: "buy",
    priceLakh: 185,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Noida Smart Homes",
    location: "noida",
    type: "apartment",
    mode: "rent",
    priceLakh: 38,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Capital Business Hub",
    location: "gurgaon",
    type: "office",
    mode: "commercial",
    priceLakh: 210,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Royal Plot Enclave",
    location: "dwarka",
    type: "plot",
    mode: "buy",
    priceLakh: 70,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "City Edge Towers",
    location: "noida",
    type: "apartment",
    mode: "buy",
    priceLakh: 120,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
  }
];

const propertyGrid = document.getElementById("propertyGrid");
const locationSelect = document.getElementById("locationSelect");
const typeSelect = document.getElementById("typeSelect");
const budgetSelect = document.getElementById("budgetSelect");
const tabButtons = document.querySelectorAll(".tab-btn");
const form = document.getElementById("searchForm");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

let activeMode = "buy";

function formatPrice(lakh) {
  if (lakh >= 100) {
    return `Rs ${(lakh / 100).toFixed(2)} Cr`;
  }
  return `Rs ${lakh} Lakh`;
}

function renderCards(items) {
  if (!items.length) {
    propertyGrid.innerHTML = "<p>No properties match your filter. Try wider criteria.</p>";
    return;
  }

  propertyGrid.innerHTML = items
    .map(
      (item) => `
      <article class="property-card">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="property-body">
          <h3>${item.title}</h3>
          <div class="property-meta">
            <span>${item.location.toUpperCase()}</span>
            <span>${item.type}</span>
          </div>
          <p class="price">${formatPrice(item.priceLakh)}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function applyFilters() {
  const selectedLocation = locationSelect.value;
  const selectedType = typeSelect.value;
  const selectedBudgetValue = budgetSelect.value;
  const selectedBudget = Number(selectedBudgetValue);

  const filtered = properties.filter((item) => {
    const modeMatch = item.mode === activeMode;
    const locationMatch = selectedLocation === "all" || item.location === selectedLocation;
    const typeMatch = selectedType === "all" || item.type === selectedType;
    const budgetMatch = selectedBudgetValue === "all" || selectedBudget === 999
      ? true
      : item.priceLakh <= selectedBudget;

    return modeMatch && locationMatch && typeMatch && budgetMatch;
  });

  renderCards(filtered);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    activeMode = btn.dataset.tab;
    applyFilters();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});

navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

renderCards(properties.filter((item) => item.mode === activeMode));
