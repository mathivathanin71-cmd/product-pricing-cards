const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const cards = document.querySelectorAll(".card");

function updatePrices(type) {
  cards.forEach(card => {
    const price = card.querySelector(".price");
    price.textContent = card.dataset[type];
  });

  monthlyBtn.classList.toggle("active", type === "month");
  yearlyBtn.classList.toggle("active", type === "year");
}

monthlyBtn.addEventListener("click", () => {
  updatePrices("month");
});

yearlyBtn.addEventListener("click", () => {
  updatePrices("year");
});