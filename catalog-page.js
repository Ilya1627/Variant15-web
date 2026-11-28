const catalog = [
  {
    position: 1,
    name: "Плюшевый мишка",
    specs: "Мягкая игрушка · 30 см",
    description: "Классический коричневый медведь с красным бантом. Гипоаллергенный материал.",
    image: "images/bear.png"
  },
  {
    position: 2,
    name: "Юла",
    specs: "Развивающая игрушка · 15 см",
    description: "Яркий разноцветный волчок. Развивает координацию движений.",
    image: "images/spinner.png"
  },
  {
    position: 3,
    name: "Неваляшка",
    specs: "Музыкальная игрушка · 20 см",
    description: "Веселая неваляшка, которая всегда возвращается в вертикальное положение.",
    image: "images/roly-poly.png"
  }
];

function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");

function renderCatalog(items) {
  catalogList.replaceChildren();

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = 280;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const specs = document.createElement("p");
    specs.className = "specs";
    specs.textContent = item.specs;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = item.description;

    card.append(img, title, specs, description);
    catalogList.append(card);
  }

  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}

renderCatalog(catalog);

searchInput.addEventListener("input", function () {
  const found = filterByText(catalog, searchInput.value);
  renderCatalog(found);
});