import "./styles.css";

const ordersData = [
  {
    id: "M-10377",
    createdAt: "29.10.2025",
    client: "Физическое лицо",
    company: "Kirill Aleksandrov, Kirill Aleksandrov",
    manager: "Kirill Aleksandrov",
    amount: "123 456 ₽",
    volume: "1,7 кг",
    cubic: "0.001 м³",
    deliveryService: "Pony Express",
    track: "30-6555-1462",
    deliveryNote: "Доставка в пути",
    shippingPrice: "132 000 ₽",
    shippingDate: "29.10.2025",
    status: "delivered",
    statusLabel: "Доставлен",
    warehouse: "Москва",
    channel: "Экспресс",
    documents: ["ТН", "СФ", "ТТН"],
  },
  {
    id: "M-10376",
    createdAt: "28.10.2025",
    client: "Без торговой марки",
    company: 'ООО "СБО-СПЕЦСЕРВИС"',
    manager: "Ryazan Inside Sales",
    amount: "123 456 ₽",
    volume: "5 кг",
    cubic: "0.001 м³",
    deliveryService: "Pony Express",
    track: "30-6351-2111",
    deliveryNote: "Доставка в пути",
    shippingPrice: "132 000 ₽",
    shippingDate: "29.10.2025",
    status: "assembly",
    statusLabel: "На сборке",
    warehouse: "Казань",
    channel: "Стандарт",
    documents: ["ТН", "СФ", "ТТН"],
  },
  {
    id: "M-10375",
    createdAt: "28.10.2025",
    client: "Без торговой марки",
    company: 'ООО "СБО-СПЕЦСЕРВИС"',
    manager: "Ryazan Inside Sales",
    amount: "123 456 ₽",
    volume: "5 кг",
    cubic: "0.001 м³",
    deliveryService: "Pony Express",
    track: "30-6351-2112",
    deliveryNote: "Доставка в пути",
    shippingPrice: "132 000 ₽",
    shippingDate: "29.10.2025",
    status: "changed",
    statusLabel: "Изменён",
    warehouse: "Москва",
    channel: "Экспресс",
    documents: ["ТН", "СФ"],
  },
  {
    id: "M-10374",
    createdAt: "28.10.2025",
    client: "Без торговой марки",
    company: 'ООО "СБО-СПЕЦСЕРВИС"',
    manager: "Ryazan Inside Sales",
    amount: "123 456 ₽",
    volume: "5 кг",
    cubic: "0.001 м³",
    deliveryService: "Pony Express",
    track: "30-6351-2113",
    deliveryNote: "Доставка в пути",
    shippingPrice: "132 000 ₽",
    shippingDate: "29.10.2025",
    status: "processing",
    statusLabel: "Оформлен",
    warehouse: "Новосибирск",
    channel: "Экспресс",
    documents: ["ТН", "СФ", "ТТН"],
  },
  {
    id: "M-10373",
    createdAt: "27.10.2025",
    client: "Без торговой марки",
    company: 'ООО "СБО-СПЕЦСЕРВИС"',
    manager: "Ryazan Inside Sales",
    amount: "123 456 ₽",
    volume: "5 кг",
    cubic: "0.001 м³",
    deliveryService: "Pony Express",
    track: "30-6351-2114",
    deliveryNote: "Возврат на склад",
    shippingPrice: "132 000 ₽",
    shippingDate: "28.10.2025",
    status: "returned",
    statusLabel: "Возвращено",
    warehouse: "Казань",
    channel: "Самовывоз",
    documents: ["ТТН"],
  },
  {
    id: "M-10372",
    createdAt: "27.10.2025",
    client: "Клиентский аккаунт",
    company: 'АО "Ларта Медиа"',
    manager: "Anna Petrova",
    amount: "87 900 ₽",
    volume: "2,1 кг",
    cubic: "0.002 м³",
    deliveryService: "CDEK",
    track: "CDEK-293991",
    deliveryNote: "Готов к выдаче",
    shippingPrice: "18 500 ₽",
    shippingDate: "28.10.2025",
    status: "ready",
    statusLabel: "Готов к выдаче",
    warehouse: "Москва",
    channel: "ПВЗ",
    documents: ["ТН", "ТТН"],
  },
];

const state = {
  status: "all",
  manager: "all",
  channel: "all",
  warehouse: "all",
  search: "",
};

const tableBody = document.querySelector("#orders-table-body");
const cards = document.querySelector("#orders-cards");
const count = document.querySelector("#orders-count");
const empty = document.querySelector("#orders-empty");
const tabs = document.querySelectorAll("#status-tabs [data-status]");
const filterInputs = document.querySelectorAll("[data-filter]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.status = tab.dataset.status;
    const statusSelect = document.querySelector('[data-filter="status"]');
    if (statusSelect) {
      statusSelect.value = state.status;
    }

    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    render();
  });
});

filterInputs.forEach((input) => {
  input.addEventListener("input", () => {
    state[input.dataset.filter] = input.value.trim();

    if (input.dataset.filter === "status") {
      tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.status === state.status));
    }

    render();
  });
});

render();

function render() {
  const visibleOrders = ordersData.filter((item) => matchOrder(item, state));

  tableBody.innerHTML = visibleOrders.map(renderOrderRow).join("");
  cards.innerHTML = visibleOrders.map(renderOrderCard).join("");
  count.textContent = `Найдено ${visibleOrders.length} из ${ordersData.length} заказов`;
  empty.classList.toggle("hidden", visibleOrders.length > 0);
}

function matchOrder(item, currentState) {
  const haystack = [item.id, item.client, item.company, item.track, item.manager, item.deliveryService]
    .join(" ")
    .toLowerCase();

  const searchMatch = !currentState.search || haystack.includes(currentState.search.toLowerCase());
  const statusMatch = currentState.status === "all" || item.status === currentState.status;
  const managerMatch = currentState.manager === "all" || item.manager === currentState.manager;
  const channelMatch = currentState.channel === "all" || item.channel === currentState.channel;
  const warehouseMatch = currentState.warehouse === "all" || item.warehouse === currentState.warehouse;

  return searchMatch && statusMatch && managerMatch && channelMatch && warehouseMatch;
}

function renderOrderRow(item) {
  return `
    <tr>
      <td>
        <div class="order-id-cell">
          <span class="order-link">${item.id}</span>
          <span class="text-xs text-base-content/45">${item.channel}</span>
        </div>
      </td>
      <td>${item.createdAt}</td>
      <td>
        <div class="space-y-1">
          <p class="text-xs text-base-content/45">${item.client}</p>
          <p class="font-medium text-base-content">${item.company}</p>
        </div>
      </td>
      <td>${item.manager}</td>
      <td>
        <div class="space-y-1 nowrap-cell">
          <p class="font-medium">${item.amount}</p>
          <p class="text-xs text-base-content/45">С НДС</p>
        </div>
      </td>
      <td>
        <div class="space-y-1">
          <p>${item.volume}</p>
          <p class="text-xs text-base-content/45">${item.cubic}</p>
        </div>
      </td>
      <td>
        <div class="space-y-2 delivery-cell">
          <div>
            <p class="font-medium">${item.deliveryService}</p>
            <p class="text-xs text-base-content/45">${item.track}</p>
          </div>
          <p class="text-xs text-base-content/55">${item.deliveryNote}</p>
          <button class="btn btn-xs whitespace-nowrap rounded-full border-none bg-primary/12 text-primary hover:bg-primary hover:text-white">
            Регистрация доставки
          </button>
        </div>
      </td>
      <td class="nowrap-cell">${item.shippingPrice}</td>
      <td>
        <div class="space-y-1">
          <p>${item.shippingDate}</p>
          <button type="button" class="link-button text-xs text-primary">изменить</button>
        </div>
      </td>
      <td>${renderStatus(item)}</td>
      <td>${renderActions(item)}</td>
    </tr>
  `;
}

function renderOrderCard(item) {
  return `
    <article class="order-card-mobile">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="order-link">${item.id}</span>
          <p class="mt-1 text-sm text-base-content/55">${item.createdAt}</p>
        </div>
        ${renderStatus(item)}
      </div>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p class="order-card-label">Контрагент</p>
          <p class="mt-1 font-medium">${item.company}</p>
          <p class="text-sm text-base-content/55">${item.client}</p>
        </div>
        <div>
          <p class="order-card-label">Менеджер</p>
          <p class="mt-1 font-medium">${item.manager}</p>
          <p class="text-sm text-base-content/55">${item.warehouse}</p>
        </div>
        <div>
          <p class="order-card-label">Доставка</p>
          <p class="mt-1 font-medium">${item.deliveryService}</p>
          <p class="text-sm text-base-content/55">${item.track}</p>
        </div>
        <div>
          <p class="order-card-label">Сумма</p>
          <p class="mt-1 font-medium">${item.amount}</p>
          <p class="text-sm text-base-content/55">${item.volume} · ${item.cubic}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2">
        ${item.documents.map((doc) => `<button class="doc-pill" type="button">${doc}</button>`).join("")}
      </div>
    </article>
  `;
}

function renderStatus(item) {
  return `<span class="status-pill status-${item.status}">${item.statusLabel}</span>`;
}

function renderActions(item) {
  return `
    <div class="flex flex-wrap gap-2">
      ${item.documents.map((doc) => `<button class="doc-pill" type="button">${doc}</button>`).join("")}
    </div>
  `;
}
