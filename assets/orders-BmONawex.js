import"./styles-BktuFNQa.js";var e=[{id:`M-10377`,createdAt:`29.10.2025`,client:`Физическое лицо`,company:`Kirill Aleksandrov, Kirill Aleksandrov`,manager:`Kirill Aleksandrov`,amount:`123 456 ₽`,volume:`1,7 кг`,cubic:`0.001 м³`,deliveryService:`Pony Express`,track:`30-6555-1462`,deliveryNote:`Доставка в пути`,shippingPrice:`132 000 ₽`,shippingDate:`29.10.2025`,status:`delivered`,statusLabel:`Доставлен`,warehouse:`Москва`,channel:`Экспресс`,documents:[`ТН`,`СФ`,`ТТН`]},{id:`M-10376`,createdAt:`28.10.2025`,client:`Без торговой марки`,company:`ООО "СБО-СПЕЦСЕРВИС"`,manager:`Ryazan Inside Sales`,amount:`123 456 ₽`,volume:`5 кг`,cubic:`0.001 м³`,deliveryService:`Pony Express`,track:`30-6351-2111`,deliveryNote:`Доставка в пути`,shippingPrice:`132 000 ₽`,shippingDate:`29.10.2025`,status:`assembly`,statusLabel:`На сборке`,warehouse:`Казань`,channel:`Стандарт`,documents:[`ТН`,`СФ`,`ТТН`]},{id:`M-10375`,createdAt:`28.10.2025`,client:`Без торговой марки`,company:`ООО "СБО-СПЕЦСЕРВИС"`,manager:`Ryazan Inside Sales`,amount:`123 456 ₽`,volume:`5 кг`,cubic:`0.001 м³`,deliveryService:`Pony Express`,track:`30-6351-2112`,deliveryNote:`Доставка в пути`,shippingPrice:`132 000 ₽`,shippingDate:`29.10.2025`,status:`changed`,statusLabel:`Изменён`,warehouse:`Москва`,channel:`Экспресс`,documents:[`ТН`,`СФ`]},{id:`M-10374`,createdAt:`28.10.2025`,client:`Без торговой марки`,company:`ООО "СБО-СПЕЦСЕРВИС"`,manager:`Ryazan Inside Sales`,amount:`123 456 ₽`,volume:`5 кг`,cubic:`0.001 м³`,deliveryService:`Pony Express`,track:`30-6351-2113`,deliveryNote:`Доставка в пути`,shippingPrice:`132 000 ₽`,shippingDate:`29.10.2025`,status:`processing`,statusLabel:`Оформлен`,warehouse:`Новосибирск`,channel:`Экспресс`,documents:[`ТН`,`СФ`,`ТТН`]},{id:`M-10373`,createdAt:`27.10.2025`,client:`Без торговой марки`,company:`ООО "СБО-СПЕЦСЕРВИС"`,manager:`Ryazan Inside Sales`,amount:`123 456 ₽`,volume:`5 кг`,cubic:`0.001 м³`,deliveryService:`Pony Express`,track:`30-6351-2114`,deliveryNote:`Возврат на склад`,shippingPrice:`132 000 ₽`,shippingDate:`28.10.2025`,status:`returned`,statusLabel:`Возвращено`,warehouse:`Казань`,channel:`Самовывоз`,documents:[`ТТН`]},{id:`M-10372`,createdAt:`27.10.2025`,client:`Клиентский аккаунт`,company:`АО "Ларта Медиа"`,manager:`Anna Petrova`,amount:`87 900 ₽`,volume:`2,1 кг`,cubic:`0.002 м³`,deliveryService:`CDEK`,track:`CDEK-293991`,deliveryNote:`Готов к выдаче`,shippingPrice:`18 500 ₽`,shippingDate:`28.10.2025`,status:`ready`,statusLabel:`Готов к выдаче`,warehouse:`Москва`,channel:`ПВЗ`,documents:[`ТН`,`ТТН`]}],t={status:`all`,manager:`all`,channel:`all`,warehouse:`all`,search:``},n=document.querySelector(`#orders-table-body`),r=document.querySelector(`#orders-cards`),i=document.querySelector(`#orders-count`),a=document.querySelector(`#orders-empty`),o=document.querySelectorAll(`#status-tabs [data-status]`),s=document.querySelectorAll(`[data-filter]`);o.forEach(e=>{e.addEventListener(`click`,()=>{t.status=e.dataset.status;let n=document.querySelector(`[data-filter="status"]`);n&&(n.value=t.status),o.forEach(t=>t.classList.toggle(`is-active`,t===e)),c()})}),s.forEach(e=>{e.addEventListener(`input`,()=>{t[e.dataset.filter]=e.value.trim(),e.dataset.filter===`status`&&o.forEach(e=>e.classList.toggle(`is-active`,e.dataset.status===t.status)),c()})}),c();function c(){let o=e.filter(e=>l(e,t));n.innerHTML=o.map(u).join(``),r.innerHTML=o.map(d).join(``),i.textContent=`Найдено ${o.length} из ${e.length} заказов`,a.classList.toggle(`hidden`,o.length>0)}function l(e,t){let n=[e.id,e.client,e.company,e.track,e.manager,e.deliveryService].join(` `).toLowerCase(),r=!t.search||n.includes(t.search.toLowerCase()),i=t.status===`all`||e.status===t.status,a=t.manager===`all`||e.manager===t.manager,o=t.channel===`all`||e.channel===t.channel,s=t.warehouse===`all`||e.warehouse===t.warehouse;return r&&i&&a&&o&&s}function u(e){return`
    <tr>
      <td>
        <div class="order-id-cell">
          <span class="order-link">${e.id}</span>
          <span class="text-xs text-base-content/45">${e.channel}</span>
        </div>
      </td>
      <td>${e.createdAt}</td>
      <td>
        <div class="space-y-1">
          <p class="text-xs text-base-content/45">${e.client}</p>
          <p class="font-medium text-base-content">${e.company}</p>
        </div>
      </td>
      <td>${e.manager}</td>
      <td>
        <div class="space-y-1 nowrap-cell">
          <p class="font-medium">${e.amount}</p>
          <p class="text-xs text-base-content/45">С НДС</p>
        </div>
      </td>
      <td>
        <div class="space-y-1">
          <p>${e.volume}</p>
          <p class="text-xs text-base-content/45">${e.cubic}</p>
        </div>
      </td>
      <td>
        <div class="space-y-2 delivery-cell">
          <div>
            <p class="font-medium">${e.deliveryService}</p>
            <p class="text-xs text-base-content/45">${e.track}</p>
          </div>
          <p class="text-xs text-base-content/55">${e.deliveryNote}</p>
          <button class="btn btn-xs whitespace-nowrap rounded-full border-none bg-primary/12 text-primary hover:bg-primary hover:text-white">
            Регистрация доставки
          </button>
        </div>
      </td>
      <td class="nowrap-cell">${e.shippingPrice}</td>
      <td>
        <div class="space-y-1">
          <p>${e.shippingDate}</p>
          <button type="button" class="link-button text-xs text-primary">изменить</button>
        </div>
      </td>
      <td>${f(e)}</td>
      <td>${p(e)}</td>
    </tr>
  `}function d(e){return`
    <article class="order-card-mobile">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="order-link">${e.id}</span>
          <p class="mt-1 text-sm text-base-content/55">${e.createdAt}</p>
        </div>
        ${f(e)}
      </div>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p class="order-card-label">Контрагент</p>
          <p class="mt-1 font-medium">${e.company}</p>
          <p class="text-sm text-base-content/55">${e.client}</p>
        </div>
        <div>
          <p class="order-card-label">Менеджер</p>
          <p class="mt-1 font-medium">${e.manager}</p>
          <p class="text-sm text-base-content/55">${e.warehouse}</p>
        </div>
        <div>
          <p class="order-card-label">Доставка</p>
          <p class="mt-1 font-medium">${e.deliveryService}</p>
          <p class="text-sm text-base-content/55">${e.track}</p>
        </div>
        <div>
          <p class="order-card-label">Сумма</p>
          <p class="mt-1 font-medium">${e.amount}</p>
          <p class="text-sm text-base-content/55">${e.volume} · ${e.cubic}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2">
        ${e.documents.map(e=>`<button class="doc-pill" type="button">${e}</button>`).join(``)}
      </div>
    </article>
  `}function f(e){return`<span class="status-pill status-${e.status}">${e.statusLabel}</span>`}function p(e){return`
    <div class="flex flex-wrap gap-2">
      ${e.documents.map(e=>`<button class="doc-pill" type="button">${e}</button>`).join(``)}
    </div>
  `}