import"./styles-BktuFNQa.js";var e=[{id:`SKU-10451`,name:`Промо-стойка Larta Mini`,category:`POSM`,segment:`Трейд-маркетинг`,warehouse:`Москва`,status:`in-stock`,statusLabel:`В наличии`,price:18500,stock:42,unit:`шт`,minOrder:1,image:`LM`,description:`Компактная стойка для размещения образцов в аптечных и retail-точках.`,tags:[`Новинка`,`Хит`]},{id:`SKU-20413`,name:`Набор образцов Derma Pro`,category:`Образцы`,segment:`Дерматология`,warehouse:`Казань`,status:`low`,statusLabel:`Мало на складе`,price:4900,stock:7,unit:`компл`,minOrder:1,image:`DP`,description:`Набор образцов для отгрузки менеджерам и врачам по региональным заявкам.`,tags:[`Популярный`]},{id:`SKU-30994`,name:`Дисплей Shelf Visual 2026`,category:`POSM`,segment:`Retail`,warehouse:`Новосибирск`,status:`in-stock`,statusLabel:`В наличии`,price:12900,stock:28,unit:`шт`,minOrder:2,image:`SV`,description:`Напольный и shelf-ready дисплей для сезонных промо и запуска новых SKU.`,tags:[`Сезон`]},{id:`SKU-41200`,name:`Пробники Vita Serum Box`,category:`Образцы`,segment:`Косметология`,warehouse:`Москва`,status:`in-stock`,statusLabel:`В наличии`,price:3200,stock:126,unit:`упак`,minOrder:3,image:`VS`,description:`Коробка пробников для промо-наборов и отправки по заявкам на сборку.`,tags:[`Эконом`]},{id:`SKU-51832`,name:`Буклет Product Guide Pro`,category:`Печатная продукция`,segment:`Медпреды`,warehouse:`Казань`,status:`in-stock`,statusLabel:`В наличии`,price:850,stock:560,unit:`шт`,minOrder:10,image:`PG`,description:`Печатный материал для презентации линеек и сценариев применения продукции.`,tags:[`Тираж`]},{id:`SKU-61211`,name:`Подарочный набор Skin Launch`,category:`Наборы`,segment:`Запуск продукта`,warehouse:`Новосибирск`,status:`preorder`,statusLabel:`Под заказ`,price:21400,stock:0,unit:`шт`,minOrder:1,image:`SL`,description:`Набор для launch-кампаний с коробкой, образцами и брендированными вкладками.`,tags:[`Под заказ`]},{id:`SKU-70118`,name:`Стенд Training Kit`,category:`Оборудование`,segment:`Обучение`,warehouse:`Москва`,status:`in-stock`,statusLabel:`В наличии`,price:36600,stock:14,unit:`шт`,minOrder:1,image:`TK`,description:`Мобильный комплект стендов для обучения, конференций и внутренних презентаций.`,tags:[`Премиум`]},{id:`SKU-84403`,name:`Комплект Travel Samples`,category:`Наборы`,segment:`Полевые визиты`,warehouse:`Казань`,status:`low`,statusLabel:`Мало на складе`,price:7800,stock:5,unit:`компл`,minOrder:1,image:`TS`,description:`Готовый комплект дорожных образцов с упаковкой для отгрузки по регионам.`,tags:[`Лимит`]}],t={warehouse:new Set,availability:new Set,segment:new Set,view:`grid`,cart:new Map},n=document.querySelector(`#catalog-grid`),r=document.querySelector(`#catalog-list-shell`),i=document.querySelector(`#catalog-list-body`),a=document.querySelector(`#catalog-empty`),o=document.querySelector(`#catalog-count`),s=document.querySelector(`#catalog-cart-badge`),c=document.querySelector(`#catalog-cart-count`),l=document.querySelector(`#catalog-cart-total`),u=document.querySelector(`#catalog-summary`),d=document.querySelectorAll(`[data-filter-group]`),f=document.querySelector(`#catalog-reset-filters`),p=document.querySelectorAll(`[data-view]`);d.forEach(e=>{e.addEventListener(`change`,()=>{let n=e.dataset.filterGroup;!n||!(t[n]instanceof Set)||(e.checked?t[n].add(e.value):t[n].delete(e.value),m())})}),f?.addEventListener(`click`,()=>{Object.keys(t).forEach(e=>{t[e]instanceof Set&&t[e].clear()}),d.forEach(e=>{e.checked=!1}),m()}),p.forEach(e=>{e.addEventListener(`click`,()=>{t.view=e.dataset.view,p.forEach(t=>t.classList.toggle(`is-active`,t===e)),m()})}),document.addEventListener(`click`,n=>{let r=n.target.closest(`[data-add-to-cart]`);if(!r)return;let i=r.closest(`[data-product-id]`),a=i?.querySelector(`[data-qty-input]`),o=e.find(e=>e.id===i?.dataset.productId);if(!o||!a)return;let s=Math.max(o.minOrder,Number(a.value)||o.minOrder),c=t.cart.get(o.id)||0;t.cart.set(o.id,c+s),a.value=o.minOrder,h(),x()}),document.addEventListener(`click`,t=>{let n=t.target.closest(`[data-step]`);if(!n)return;let r=n.closest(`[data-product-id]`),i=r?.querySelector(`[data-qty-input]`),a=e.find(e=>e.id===r?.dataset.productId);if(!i||!a)return;let o=Number(i.value)||a.minOrder;i.value=n.dataset.step===`plus`?o+1:Math.max(a.minOrder,o-1)}),m(),h();function m(){let s=e.filter(e=>g(e));o.textContent=`Показано ${s.length} из ${e.length} позиций`,n.innerHTML=s.map(_).join(``),i.innerHTML=s.map(y).join(``),n.classList.toggle(`hidden`,t.view!==`grid`),r.classList.toggle(`hidden`,t.view!==`list`),a.classList.toggle(`hidden`,s.length>0)}function h(){let n=[...t.cart.values()].reduce((e,t)=>e+t,0),r=e.reduce((e,n)=>e+(t.cart.get(n.id)||0)*n.price,0);if(s.textContent=n,c.textContent=n,l.textContent=b(r),n===0){u.innerHTML=`<p class="text-sm leading-6 text-base-content/60">Добавьте товары в корзину, чтобы показать сценарий подбора и оформления заказа.</p>`;return}u.innerHTML=[...t.cart.entries()].map(([t,n])=>{let r=e.find(e=>e.id===t);return`<div class="catalog-summary-row"><span>${r.name}</span><span>${n} ${r.unit}</span></div>`}).join(``)}function g(e){let n=t.warehouse.size===0||t.warehouse.has(e.warehouse),r=t.segment.size===0||t.segment.has(e.segment),i=S(e),a=t.availability.size===0||i.some(e=>t.availability.has(e));return n&&a&&r}function _(e){return`
    <article class="catalog-card" data-product-id="${e.id}">
      <div class="catalog-card-media">
        <span>${e.image}</span>
      </div>
      <div class="catalog-card-body">
        <div class="catalog-card-top">
          <div>
            <p class="catalog-sku">${e.id}</p>
            <h3 class="catalog-card-title">${e.name}</h3>
          </div>
          ${v(e)}
        </div>

        <p class="catalog-card-text">${e.description}</p>

        <div class="catalog-card-meta">
          <span>${e.category}</span>
          <span>${e.segment}</span>
          <span>${e.warehouse}</span>
        </div>

        <div class="catalog-card-tags">
          ${e.tags.map(e=>`<span class="catalog-tag">${e}</span>`).join(``)}
        </div>

        <div class="catalog-card-footer">
          <div>
            <p class="catalog-price">${b(e.price)}</p>
            <p class="catalog-stock">Остаток: ${e.stock>0?`${e.stock} ${e.unit}`:`по запросу`}</p>
          </div>

          <div class="catalog-card-actions">
            <div class="catalog-qty">
              <button class="catalog-stepper" type="button" data-step="minus">−</button>
              <input class="catalog-qty-input" type="number" min="${e.minOrder}" value="${e.minOrder}" data-qty-input />
              <button class="catalog-stepper" type="button" data-step="plus">+</button>
            </div>
            <button class="btn btn-primary rounded-full px-5" type="button" data-add-to-cart>
              В корзину
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function v(e){return`<span class="status-pill status-${e.status}">${e.statusLabel}</span>`}function y(e){return`
    <tr data-product-id="${e.id}">
      <td class="catalog-list-sku">${e.id}</td>
      <td>
        <div class="space-y-1">
          <p class="font-medium">${e.name}</p>
          <p class="text-sm text-base-content/55">${e.description}</p>
        </div>
      </td>
      <td>${e.category}</td>
      <td>${e.warehouse}</td>
      <td>${v(e)}</td>
      <td class="nowrap-cell">${b(e.price)}</td>
      <td>
        <div class="catalog-qty catalog-qty-compact">
          <button class="catalog-stepper" type="button" data-step="minus">−</button>
          <input class="catalog-qty-input" type="number" min="${e.minOrder}" value="${e.minOrder}" data-qty-input />
          <button class="catalog-stepper" type="button" data-step="plus">+</button>
        </div>
      </td>
      <td class="nowrap-cell">
        <button class="btn btn-sm btn-primary whitespace-nowrap rounded-full px-4" type="button" data-add-to-cart>В корзину</button>
      </td>
    </tr>
  `}function b(e){return new Intl.NumberFormat(`ru-RU`).format(e)+` ₽`}function x(){s.classList.remove(`is-bumped`),requestAnimationFrame(()=>{s.classList.add(`is-bumped`)})}function S(e){return e.status===`preorder`?[`preorder`]:e.status===`low`?[`available`,`low`]:[`available`]}