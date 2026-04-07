import "./styles.css";

const products = [
  {
    id: "SKU-10451",
    name: "Промо-стойка Larta Mini",
    category: "POSM",
    segment: "Трейд-маркетинг",
    warehouse: "Москва",
    status: "in-stock",
    statusLabel: "В наличии",
    price: 18500,
    stock: 42,
    unit: "шт",
    minOrder: 1,
    image: "LM",
    description: "Компактная стойка для размещения образцов в аптечных и retail-точках.",
    tags: ["Новинка", "Хит"],
  },
  {
    id: "SKU-20413",
    name: "Набор образцов Derma Pro",
    category: "Образцы",
    segment: "Дерматология",
    warehouse: "Казань",
    status: "low",
    statusLabel: "Мало на складе",
    price: 4900,
    stock: 7,
    unit: "компл",
    minOrder: 1,
    image: "DP",
    description: "Набор образцов для отгрузки менеджерам и врачам по региональным заявкам.",
    tags: ["Популярный"],
  },
  {
    id: "SKU-30994",
    name: "Дисплей Shelf Visual 2026",
    category: "POSM",
    segment: "Retail",
    warehouse: "Новосибирск",
    status: "in-stock",
    statusLabel: "В наличии",
    price: 12900,
    stock: 28,
    unit: "шт",
    minOrder: 2,
    image: "SV",
    description: "Напольный и shelf-ready дисплей для сезонных промо и запуска новых SKU.",
    tags: ["Сезон"],
  },
  {
    id: "SKU-41200",
    name: "Пробники Vita Serum Box",
    category: "Образцы",
    segment: "Косметология",
    warehouse: "Москва",
    status: "in-stock",
    statusLabel: "В наличии",
    price: 3200,
    stock: 126,
    unit: "упак",
    minOrder: 3,
    image: "VS",
    description: "Коробка пробников для промо-наборов и отправки по заявкам на сборку.",
    tags: ["Эконом"],
  },
  {
    id: "SKU-51832",
    name: "Буклет Product Guide Pro",
    category: "Печатная продукция",
    segment: "Медпреды",
    warehouse: "Казань",
    status: "in-stock",
    statusLabel: "В наличии",
    price: 850,
    stock: 560,
    unit: "шт",
    minOrder: 10,
    image: "PG",
    description: "Печатный материал для презентации линеек и сценариев применения продукции.",
    tags: ["Тираж"],
  },
  {
    id: "SKU-61211",
    name: "Подарочный набор Skin Launch",
    category: "Наборы",
    segment: "Запуск продукта",
    warehouse: "Новосибирск",
    status: "preorder",
    statusLabel: "Под заказ",
    price: 21400,
    stock: 0,
    unit: "шт",
    minOrder: 1,
    image: "SL",
    description: "Набор для launch-кампаний с коробкой, образцами и брендированными вкладками.",
    tags: ["Под заказ"],
  },
  {
    id: "SKU-70118",
    name: "Стенд Training Kit",
    category: "Оборудование",
    segment: "Обучение",
    warehouse: "Москва",
    status: "in-stock",
    statusLabel: "В наличии",
    price: 36600,
    stock: 14,
    unit: "шт",
    minOrder: 1,
    image: "TK",
    description: "Мобильный комплект стендов для обучения, конференций и внутренних презентаций.",
    tags: ["Премиум"],
  },
  {
    id: "SKU-84403",
    name: "Комплект Travel Samples",
    category: "Наборы",
    segment: "Полевые визиты",
    warehouse: "Казань",
    status: "low",
    statusLabel: "Мало на складе",
    price: 7800,
    stock: 5,
    unit: "компл",
    minOrder: 1,
    image: "TS",
    description: "Готовый комплект дорожных образцов с упаковкой для отгрузки по регионам.",
    tags: ["Лимит"],
  },
];

const state = {
  warehouse: new Set(),
  availability: new Set(),
  segment: new Set(),
  view: "grid",
  cart: new Map(),
};

const grid = document.querySelector("#catalog-grid");
const listShell = document.querySelector("#catalog-list-shell");
const listBody = document.querySelector("#catalog-list-body");
const empty = document.querySelector("#catalog-empty");
const count = document.querySelector("#catalog-count");
const cartBadge = document.querySelector("#catalog-cart-badge");
const cartCount = document.querySelector("#catalog-cart-count");
const cartTotal = document.querySelector("#catalog-cart-total");
const summary = document.querySelector("#catalog-summary");
const groupFilters = document.querySelectorAll("[data-filter-group]");
const resetButton = document.querySelector("#catalog-reset-filters");
const viewButtons = document.querySelectorAll("[data-view]");

groupFilters.forEach((input) => {
  input.addEventListener("change", () => {
    const group = input.dataset.filterGroup;
    if (!group || !(state[group] instanceof Set)) {
      return;
    }

    if (input.checked) {
      state[group].add(input.value);
    } else {
      state[group].delete(input.value);
    }

    render();
  });
});

resetButton?.addEventListener("click", () => {
  Object.keys(state).forEach((key) => {
    if (state[key] instanceof Set) {
      state[key].clear();
    }
  });

  groupFilters.forEach((input) => {
    input.checked = false;
  });

  render();
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    viewButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-to-cart]");
  if (!button) {
    return;
  }

  const card = button.closest("[data-product-id]");
  const qtyInput = card?.querySelector("[data-qty-input]");
  const product = products.find((item) => item.id === card?.dataset.productId);

  if (!product || !qtyInput) {
    return;
  }

  const qty = Math.max(product.minOrder, Number(qtyInput.value) || product.minOrder);
  const currentQty = state.cart.get(product.id) || 0;
  state.cart.set(product.id, currentQty + qty);
  qtyInput.value = product.minOrder;
  renderCartSummary();
  pulseCart();
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) {
    return;
  }

  const card = button.closest("[data-product-id]");
  const qtyInput = card?.querySelector("[data-qty-input]");
  const product = products.find((item) => item.id === card?.dataset.productId);

  if (!qtyInput || !product) {
    return;
  }

  const current = Number(qtyInput.value) || product.minOrder;
  const nextValue = button.dataset.step === "plus" ? current + 1 : Math.max(product.minOrder, current - 1);
  qtyInput.value = nextValue;
});

render();
renderCartSummary();

function render() {
  const visibleProducts = products.filter((product) => matchProduct(product));
  count.textContent = `Показано ${visibleProducts.length} из ${products.length} позиций`;
  grid.innerHTML = visibleProducts.map(renderCard).join("");
  listBody.innerHTML = visibleProducts.map(renderListRow).join("");
  grid.classList.toggle("hidden", state.view !== "grid");
  listShell.classList.toggle("hidden", state.view !== "list");
  empty.classList.toggle("hidden", visibleProducts.length > 0);
}

function renderCartSummary() {
  const totalItems = [...state.cart.values()].reduce((sum, value) => sum + value, 0);
  const totalAmount = products.reduce((sum, product) => {
    const qty = state.cart.get(product.id) || 0;
    return sum + qty * product.price;
  }, 0);

  cartBadge.textContent = totalItems;
  cartCount.textContent = totalItems;
  cartTotal.textContent = formatPrice(totalAmount);

  if (totalItems === 0) {
    summary.innerHTML = `<p class="text-sm leading-6 text-base-content/60">Добавьте товары в корзину, чтобы показать сценарий подбора и оформления заказа.</p>`;
    return;
  }

  const lines = [...state.cart.entries()]
    .map(([id, qty]) => {
      const product = products.find((item) => item.id === id);
      return `<div class="catalog-summary-row"><span>${product.name}</span><span>${qty} ${product.unit}</span></div>`;
    })
    .join("");

  summary.innerHTML = lines;
}

function matchProduct(product) {
  const warehouseMatch = state.warehouse.size === 0 || state.warehouse.has(product.warehouse);
  const segmentMatch = state.segment.size === 0 || state.segment.has(product.segment);
  const availabilityTokens = getAvailabilityTokens(product);
  const availabilityMatch =
    state.availability.size === 0 || availabilityTokens.some((token) => state.availability.has(token));

  return warehouseMatch && availabilityMatch && segmentMatch;
}

function renderCard(product) {
  return `
    <article class="catalog-card" data-product-id="${product.id}">
      <div class="catalog-card-media">
        <span>${product.image}</span>
      </div>
      <div class="catalog-card-body">
        <div class="catalog-card-top">
          <div>
            <p class="catalog-sku">${product.id}</p>
            <h3 class="catalog-card-title">${product.name}</h3>
          </div>
          ${renderCatalogStatus(product)}
        </div>

        <p class="catalog-card-text">${product.description}</p>

        <div class="catalog-card-meta">
          <span>${product.category}</span>
          <span>${product.segment}</span>
          <span>${product.warehouse}</span>
        </div>

        <div class="catalog-card-tags">
          ${product.tags.map((tag) => `<span class="catalog-tag">${tag}</span>`).join("")}
        </div>

        <div class="catalog-card-footer">
          <div>
            <p class="catalog-price">${formatPrice(product.price)}</p>
            <p class="catalog-stock">Остаток: ${product.stock > 0 ? `${product.stock} ${product.unit}` : "по запросу"}</p>
          </div>

          <div class="catalog-card-actions">
            <div class="catalog-qty">
              <button class="catalog-stepper" type="button" data-step="minus">−</button>
              <input class="catalog-qty-input" type="number" min="${product.minOrder}" value="${product.minOrder}" data-qty-input />
              <button class="catalog-stepper" type="button" data-step="plus">+</button>
            </div>
            <button class="btn btn-primary rounded-full px-5" type="button" data-add-to-cart>
              В корзину
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogStatus(product) {
  return `<span class="status-pill status-${product.status}">${product.statusLabel}</span>`;
}

function renderListRow(product) {
  return `
    <tr data-product-id="${product.id}">
      <td class="catalog-list-sku">${product.id}</td>
      <td>
        <div class="space-y-1">
          <p class="font-medium">${product.name}</p>
          <p class="text-sm text-base-content/55">${product.description}</p>
        </div>
      </td>
      <td>${product.category}</td>
      <td>${product.warehouse}</td>
      <td>${renderCatalogStatus(product)}</td>
      <td class="nowrap-cell">${formatPrice(product.price)}</td>
      <td>
        <div class="catalog-qty catalog-qty-compact">
          <button class="catalog-stepper" type="button" data-step="minus">−</button>
          <input class="catalog-qty-input" type="number" min="${product.minOrder}" value="${product.minOrder}" data-qty-input />
          <button class="catalog-stepper" type="button" data-step="plus">+</button>
        </div>
      </td>
      <td class="nowrap-cell">
        <button class="btn btn-sm btn-primary whitespace-nowrap rounded-full px-4" type="button" data-add-to-cart>В корзину</button>
      </td>
    </tr>
  `;
}

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

function pulseCart() {
  cartBadge.classList.remove("is-bumped");
  requestAnimationFrame(() => {
    cartBadge.classList.add("is-bumped");
  });
}

function getAvailabilityTokens(product) {
  if (product.status === "preorder") {
    return ["preorder"];
  }

  if (product.status === "low") {
    return ["available", "low"];
  }

  return ["available"];
}
