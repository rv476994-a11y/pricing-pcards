const toggleButtons = document.querySelectorAll(".toggle-btn");
const amounts = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");

function setBillingPeriod(period) {
  toggleButtons.forEach((button) => {
    const active = button.dataset.period === period;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  amounts.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  periods.forEach((label) => {
    label.textContent = period === "yearly" ? " / month, billed yearly" : " / month";
  });
}

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => setBillingPeriod(button.dataset.period));
});
