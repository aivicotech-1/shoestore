(() => {
  'use strict';
  const { store, products } = window.ATELIA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = amount => new Intl.NumberFormat(store.locale, { style: 'currency', currency: store.currency, maximumFractionDigits: 0 }).format(amount);
  const hasPrice = product => Number.isFinite(product.price);
  const priceLabel = product => hasPrice(product) ? money(product.price) : 'Call or message for price';
  const isDemo = product => product.demo ?? store.demo;
  const phone = String(store.whatsappNumber || '').replace(/[\s+()-]/g, '');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const maxPrice = Math.max(500, Math.ceil(Math.max(...products.map(p => p.price), 0) / 500) * 500);
  const categories = ['All shoes', ...new Set(products.map(p => p.category))];
  const allSizes = [...new Set(products.flatMap(p => p.sizes))].sort((a, b) => a - b);
  const params = new URLSearchParams(location.search);
  const state = { category: categories.includes(params.get('category')) ? params.get('category') : 'All shoes', query: params.get('q') || '', sizes: new Set((params.get('sizes') || '').split(',').map(Number).filter(n => allSizes.includes(n))), max: params.has('max') && Number.isFinite(Number(params.get('max'))) ? Math.max(0, Math.min(maxPrice, Number(params.get('max')))) : maxPrice, stock: params.get('stock') === '1', sort: ['featured', 'price-asc', 'price-desc', 'name'].includes(params.get('sort')) ? params.get('sort') : 'featured' };

  $$('#dialog-root').forEach(root => {
    root.innerHTML = '<dialog id="product-dialog" aria-labelledby="product-title"><button class="dialog-close" aria-label="Close product details" data-close>×</button><div id="product-content"></div></dialog><dialog id="contact-dialog" class="contact-dialog" aria-labelledby="contact-title"><button class="dialog-close" aria-label="Close contact information" data-close>×</button><span class="whatsapp-icon" aria-hidden="true"></span><h2 id="contact-title">A conversation, coming soon.</h2><p>Our WhatsApp contact will be added soon. In the meantime, explore the collection and find your favourite pair.</p><button class="button button-dark" data-close>Keep exploring</button></dialog>';
  });
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  const productDialog = $('#product-dialog');
  const contactDialog = $('#contact-dialog');
  $$('dialog').forEach(dialog => {
    $$('[data-close]', dialog).forEach(button => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  function contact(product, size) {
    const number = String(store.whatsappNumber || '').replace(/[\s+()-]/g, '');
    if (!/^[1-9]\d{7,14}$/.test(number)) { contactDialog.showModal(); return; }
    const productUrl = new URL('collection.html', location.href);
    if (product) productUrl.searchParams.set('product', product.id);
    const message = product ? `Hello ${store.name}! I'm interested in ${product.name} (${product.id}).\nSize: ${size ? 'EU ' + size : product.sizeLabel || 'Please confirm available sizes'}\nColour: ${product.color}\n${hasPrice(product) ? 'Listed price: ' + money(product.price) : 'Please share the price.'}\nPlease confirm availability and ordering details.${/^https?:$/.test(location.protocol) && !['localhost', '127.0.0.1'].includes(location.hostname) ? '\n' + productUrl.href : ''}` : `Hello ${store.name}! I'd like to know more about your shoe collection.`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
  $$('[data-contact]').forEach(button => button.addEventListener('click', () => contact()));
  $$('[data-call]').forEach(link => { link.href = `tel:+${phone}`; link.textContent = `Call ${store.phoneDisplay || '+' + phone}`; });

  function card(product) {
    return `<article class="product-card${product.imageFit === 'contain' ? ' product-contain' : ''}"><button class="product-image-button" data-product="${escape(product.id)}" aria-label="View ${escape(product.name)}"><img src="${escape(product.image)}" alt="${escape(product.name + ' in ' + product.color)}" loading="lazy" width="600" height="675"><span class="product-badge">${escape(isDemo(product) ? 'Sample · ' + product.badge : product.available ? product.badge : 'Currently unavailable')}</span><span class="view-product">Take a closer look</span></button><div class="product-meta"><span>${escape(product.category)}</span><span>${escape(product.color)}</span></div><h3><button data-product="${escape(product.id)}">${escape(product.name)}</button></h3><p class="product-price">${escape(priceLabel(product))}</p><p class="product-sizes">${product.available ? escape(product.sizes.length ? 'EU ' + product.sizes.join(' · ') : product.sizeLabel || 'Contact us for sizes') : 'Out of stock'}</p></article>`;
  }
  function bindProducts(root) {
    $$('[data-product]', root).forEach(button => button.addEventListener('click', () => openProduct(button.dataset.product)));
  }
  if ($('#featured-grid')) {
    $('#featured-grid').innerHTML = products.filter(p => p.featured).map(card).join('');
    bindProducts($('#featured-grid'));
  }

  function openProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    let selectedSize = null;
    const images = product.images?.length ? product.images : [product.image];
    $('#product-content').innerHTML = `<div class="product-dialog-layout${product.imageFit === 'contain' ? ' product-contain' : ''}"><div class="gallery"><button class="gallery-main" id="gallery-main" aria-label="Zoom product photo" aria-pressed="false"><img id="main-product-image" src="${escape(images[0])}" alt="${escape(product.imageAlts?.[0] || product.name + ' — photo 1')}"></button><p class="gallery-hint">Click photo to zoom · ${images.length} ${images.length === 1 ? 'photo' : 'photos'}</p><div class="gallery-thumbnails">${images.map((src, i) => `<button aria-label="View photo ${i + 1}" aria-pressed="${i === 0}" data-image="${i}"><img src="${escape(src)}" alt="${escape(product.imageAlts?.[i] || product.name + ' photo ' + (i + 1))}"></button>`).join('')}</div></div><div class="product-info"><p class="eyebrow">${escape(product.category)} / ${escape(product.badge)}</p><h2 id="product-title">${escape(product.name)}</h2><p class="detail-price">${escape(priceLabel(product))}</p>${isDemo(product) ? '<p class="dialog-demo-note">Sample product · Confirm all details before ordering.</p>' : ''}<p class="detail-description">${escape(product.description)}</p><p class="detail-color">Colour: <strong>${escape(product.color)}</strong></p><fieldset class="size-picker"><legend>${product.sizes.length ? (product.available ? 'Choose your size · EU' : 'Sizes for this style · EU') : 'Size on label'}</legend><div class="size-options">${product.sizes.map(size => `<button type="button" aria-pressed="false" aria-label="EU size ${size}" data-size="${size}" ${!product.available ? 'disabled' : ''}>${size}</button>`).join('')}</div>${!product.sizes.length ? '<p class="detail-color">' + escape(product.sizeLabel || 'Contact us for sizes') + '</p>' : ''}</fieldset><p class="size-error" id="size-error" role="status" aria-live="polite"></p><button class="button button-dark product-order" id="product-order" ${!product.available ? 'disabled' : ''}><span class="whatsapp-icon" aria-hidden="true"></span>${product.available ? 'Enquire on WhatsApp' : 'Currently unavailable'}</button><a class="button product-call" href="tel:+${escape(phone)}">Call ${escape(store.phoneDisplay || '+' + phone)}</a><p class="ordering-note">${store.whatsappNumber ? 'A conversation starts your order. Confirm price, stock, and delivery with us.' : 'WhatsApp ordering will be available once our contact number is added.'}</p><details><summary>The details</summary><ul>${product.details.map(detail => `<li>${escape(detail)}</li>`).join('')}</ul></details><details><summary>Looking after your pair</summary><p>${escape(product.care)}</p></details></div></div>`;
    const zoom = $('#gallery-main');
    zoom.addEventListener('click', () => { const active = zoom.classList.toggle('zoomed'); zoom.setAttribute('aria-pressed', String(active)); zoom.setAttribute('aria-label', active ? 'Zoom out product photo' : 'Zoom product photo'); });
    $$('[data-image]', productDialog).forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.image);
      $('#main-product-image').src = images[index];
      $('#main-product-image').alt = product.imageAlts?.[index] || `${product.name} — photo ${index + 1}`;
      $$('[data-image]', productDialog).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      zoom.classList.remove('zoomed'); zoom.setAttribute('aria-pressed', 'false'); zoom.setAttribute('aria-label', 'Zoom product photo');
    }));
    $$('[data-size]', productDialog).forEach(button => button.addEventListener('click', () => {
      selectedSize = Number(button.dataset.size);
      $$('[data-size]', productDialog).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      $('#size-error').textContent = '';
    }));
    $('#product-order').addEventListener('click', () => {
      if (!product.available) return;
      if (product.sizes.length && !selectedSize) { $('#size-error').textContent = 'Please choose your EU size first.'; $('[data-size]', productDialog)?.focus(); return; }
      contact(product, selectedSize);
    });
    productDialog.showModal();
    productDialog.scrollTop = 0;
  }

  function updateUrl() {
    const url = new URL(location.href);
    ['category', 'q', 'sizes', 'max', 'stock', 'sort'].forEach(key => url.searchParams.delete(key));
    if (state.category !== 'All shoes') url.searchParams.set('category', state.category);
    if (state.query) url.searchParams.set('q', state.query);
    if (state.sizes.size) url.searchParams.set('sizes', [...state.sizes].join(','));
    if (state.max < maxPrice) url.searchParams.set('max', state.max);
    if (state.stock) url.searchParams.set('stock', '1');
    if (state.sort !== 'featured') url.searchParams.set('sort', state.sort);
    try { history.replaceState(null, '', url); } catch { /* Direct file previews may restrict URL changes. */ }
  }
  function renderCatalog() {
    const query = state.query.trim().toLowerCase();
    const visible = products.filter(p => (state.category === 'All shoes' || p.category === state.category) && `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(query) && (!state.sizes.size || [...state.sizes].some(size => p.sizes.includes(size))) && (!hasPrice(p) || p.price <= state.max) && (!state.stock || p.available));
    visible.sort((a, b) => {
      if (state.sort.startsWith('price-')) {
        if (hasPrice(a) !== hasPrice(b)) return hasPrice(a) ? -1 : 1;
        if (!hasPrice(a)) return 0;
        return state.sort === 'price-asc' ? a.price - b.price : b.price - a.price;
      }
      return state.sort === 'name' ? a.name.localeCompare(b.name) : Number(b.featured) - Number(a.featured);
    });
    $('#catalog-grid').innerHTML = visible.map(card).join('');
    $('#empty-state').hidden = visible.length > 0;
    $('#result-count').textContent = `${visible.length} ${visible.length === 1 ? 'pair' : 'pairs'} in your edit`;
    $('#price-output').textContent = money(state.max);
    $$('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));
    $$('[data-filter-size]').forEach(button => button.setAttribute('aria-pressed', String(state.sizes.has(Number(button.dataset.filterSize)))));
    bindProducts($('#catalog-grid'));
    updateUrl();
  }
  function resetFilters() {
    Object.assign(state, { category: 'All shoes', query: '', sizes: new Set(), max: maxPrice, stock: false, sort: 'featured' });
    $('#search').value = ''; $('#max-price').value = maxPrice; $('#in-stock').checked = false; $('#sort').value = 'featured';
    renderCatalog();
  }
  if ($('#catalog-grid')) {
    if (!products.some(hasPrice)) {
      $('#max-price').closest('fieldset').hidden = true;
      $$('#sort option[value^="price-"]').forEach(option => option.remove());
      if (state.sort.startsWith('price-')) state.sort = 'featured';
      state.max = maxPrice;
    }
    $('#category-tabs').innerHTML = categories.map(category => `<button data-category="${escape(category)}" aria-pressed="${category === state.category}">${escape(category)}</button>`).join('');
    $('#size-filter').innerHTML = allSizes.map(size => `<button data-filter-size="${size}" aria-label="Filter EU size ${size}" aria-pressed="false">${size}</button>`).join('');
    $('#max-price').max = maxPrice; $('#max-price').value = state.max; $('#price-limit').textContent = money(maxPrice);
    $('#search').value = state.query; $('#in-stock').checked = state.stock; $('#sort').value = state.sort;
    $$('[data-category]').forEach(button => button.addEventListener('click', () => { state.category = button.dataset.category; renderCatalog(); }));
    $$('[data-filter-size]').forEach(button => button.addEventListener('click', () => { const size = Number(button.dataset.filterSize); state.sizes.has(size) ? state.sizes.delete(size) : state.sizes.add(size); renderCatalog(); }));
    $('#search').addEventListener('input', event => { state.query = event.target.value; renderCatalog(); });
    $('#max-price').addEventListener('input', event => { state.max = Number(event.target.value); renderCatalog(); });
    $('#in-stock').addEventListener('change', event => { state.stock = event.target.checked; renderCatalog(); });
    $('#sort').addEventListener('change', event => { state.sort = event.target.value; renderCatalog(); });
    $('#clear-filters').addEventListener('click', resetFilters); $('#reset-empty').addEventListener('click', resetFilters);
    renderCatalog();
  }

  if ($('.edit-tabs')) {
    const editImage = (id, fallback) => products.find(product => product.id === id)?.image || fallback;
    const edits = { everyday: { image: editImage('womens-athletic-running-shoes', $('#editorial-image').src), alt: 'Women’s charcoal and black running shoes with pink accents', kicker: 'The active edit', title: 'Made for<br>your everyday.', product: 'womens-athletic-running-shoes', fit: 'contain' }, classics: { image: editImage('nike-athletic-shoes', $('.tile-bottom img').src), alt: 'Nike black athletic shoes with grey Swoosh detailing', kicker: 'The training edit', title: 'Ready for<br>your next move.', product: 'nike-athletic-shoes', fit: 'contain' }, statement: { image: editImage('brooks-running-shoes', $('.tile-top img').src), alt: 'Brooks lavender-grey running shoes', kicker: 'The running edit', title: 'A fresh step.<br>All your own.', product: 'brooks-running-shoes', fit: 'contain' } };
    const tabs = $$('[data-edit]');
    function selectTab(button) {
      const edit = edits[button.dataset.edit];
      tabs.forEach(tab => { tab.setAttribute('aria-selected', String(tab === button)); tab.tabIndex = tab === button ? 0 : -1; });
      $('#edit-panel').classList.toggle('editorial-contain', edit.fit === 'contain'); $('#editorial-image').src = edit.image; $('#editorial-image').alt = edit.alt; $('#editorial-kicker').textContent = edit.kicker; $('#editorial-title').innerHTML = edit.title; $('#edit-panel').href = `collection.html?product=${encodeURIComponent(edit.product)}`; $('#edit-panel').setAttribute('aria-labelledby', button.id);
    }
    tabs.forEach((button, index) => {
      button.addEventListener('click', () => selectTab(button));
      button.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) { event.preventDefault(); tabs[next].focus(); selectTab(tabs[next]); }
      });
    });
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (matchMedia('(hover: hover) and (min-width: 851px)').matches && !reducedMotion.matches) {
      const hero = $('.hero'), room = $('.room'), display = $('.spatial-display');
      let target = 0, current = 0, frame = null;
      function animate() {
        if (reducedMotion.matches) { room.style.transform = ''; display.style.setProperty('--tilt', '0deg'); frame = null; return; }
        current += (target - current) * .07;
        room.style.transform = `translateX(${current * -12}px)`; display.style.setProperty('--tilt', `${current * 5}deg`);
        frame = Math.abs(target - current) > .001 ? requestAnimationFrame(animate) : null;
      }
      hero.addEventListener('pointermove', event => { target = event.clientX / window.innerWidth - .5; if (!frame) frame = requestAnimationFrame(animate); });
      hero.addEventListener('pointerleave', () => { target = 0; if (!frame) frame = requestAnimationFrame(animate); });
    }
  }
  if (params.has('product')) openProduct(params.get('product'));
  if (!store.demo) $$('.sample-note').forEach(note => { note.hidden = true; });
})();
