function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") {
    return "Ошибка: укажите количество";
  }
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) {
    return "Ошибка: введите число";
  }
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество";
  }
  return "Итого: " + (unitAmount * quantity + extraAmount);
}

const unitValue = 500; // Цена одной игрушки
const extraValue = 200; // Фиксированная доставка

const form = document.querySelector("form");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const quantityText = document.querySelector("#visitors").value;
  const select = document.querySelector("#exhibition");
  const itemName = select.options[select.selectedIndex].text;
  const message = getResult(quantityText, unitValue, extraValue);

  result.textContent = itemName + ". " + message;
});

form.addEventListener("input", function () {
  result.textContent = "";
});