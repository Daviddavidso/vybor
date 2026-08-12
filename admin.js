/* =========================================================================
   ВЫБОР — админка.

   Работает без сервера: правки лежат в localStorage этого браузера, а на
   сайт попадают файлом data.js, который админка собирает и отдаёт кнопкой
   «Скачать data.js».

   Почему так, а не «настоящая» админка с базой: сайт статический, ему не
   нужен ни хостинг с PHP, ни пароли, ни бэкапы. Файл — это и есть база.
   ========================================================================= */

(function () {
  'use strict';

  var DRAFT_KEY = 'vybor:draft';

  /* Что лежит в папке logos. Список руками: браузер не умеет читать папку
     на статическом хостинге. Добавили файл — допишите строку сюда. */
  var LOGOS = [
    ['akbars', '.png', 'Ак Барс'], ['alfa', '.png', 'Альфа-Банк'],
    ['bistrodengi', '.png', 'Быстроденьги'], ['denginadom', '.png', 'Деньги на дом'],
    ['dozarplaty', '.png', 'До зарплаты'], ['ekapusta', '.png', 'Екапуста'],
    ['finmoll', '.png', 'Финмолл'], ['forabank', '.png', 'Фора-Банк'],
    ['gpb', '.png', 'Газпромбанк'], ['ligamfo', '.png', 'ЛигаМФО'],
    ['limezaim', '.png', 'Лайм-Займ'], ['maxcredit', '.png', 'Max Credit'],
    ['migcredit', '.png', 'МигКредит'], ['moneyman', '.png', 'MoneyMan'],
    ['mts', '.png', 'МТС Банк'], ['nebus', '.png', 'Небус'],
    ['otp', '.png', 'ОТП Банк'], ['ozon', '.png', 'Озон Банк'],
    ['platiza', '.png', 'Платиза'], ['prostoyvopros', '.png', 'Простой вопрос'],
    ['psb', '.png', 'ПСБ'], ['renessans', '.png', 'Ренессанс'],
    ['sber', '.svg', 'Сбербанк'], ['smsfinance', '.png', 'СМС Финанс'],
    ['sovcom', '.png', 'Совкомбанк'], ['tbank', '.png', 'Т-Банк'],
    ['turbozaim', '.png', 'Турбозайм'], ['ubrr', '.png', 'УБРиР'],
    ['vtb', '.png', 'ВТБ'], ['webbankir', '.png', 'Webbankir'],
    ['zaymer', '.png', 'Займер'], ['zenit', '.png', 'Зенит']
  ];

  /* ------------------------------------------------------------ СОСТОЯНИЕ */

  var state = { content: null, offers: null };
  var editing = -1;   /* индекс редактируемого оффера, -1 — новый */

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function load() {
    var draft = null;
    try {
      var raw = localStorage.getItem(DRAFT_KEY);
      if (raw) draft = JSON.parse(raw);
    } catch (e) { draft = null; }

    if (draft && Array.isArray(draft.offers) && draft.content) {
      state.content = draft.content;
      state.offers = draft.offers;
    } else {
      state.content = clone(CONTENT);
      state.offers = clone(OFFERS);
    }
  }

  function persist(message) {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch (e) {
      showError(['Браузер не дал сохранить правки. Обычно это режим инкогнито ' +
                 'или переполненное хранилище. Скачайте data.js прямо сейчас, ' +
                 'иначе правки потеряются при перезагрузке.']);
      return;
    }
    clearError();
    say(message);
    renderExport();
  }

  function say(message) {
    var box = $('status');
    if (!box || !message) return;
    /* Одинаковый текст подряд не объявится — сначала чистим */
    box.textContent = '';
    setTimeout(function () { box.textContent = message; }, 0);
  }

  function showError(list) {
    var box = $('error-box');
    box.textContent = '';
    box.appendChild(el('strong', null, list.length === 1
      ? 'Не получилось сохранить — одна ошибка:'
      : 'Не получилось сохранить — ошибок: ' + list.length));
    var ul = el('ul');
    list.forEach(function (t) { ul.appendChild(el('li', null, t)); });
    box.appendChild(ul);
    box.hidden = false;
    box.focus();
  }

  function clearError() {
    var box = $('error-box');
    box.hidden = true;
    box.textContent = '';
  }

  function catById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return null;
  }

  /* ------------------------------------------------------- ФОРМА ОФФЕРА */

  function fillSelects() {
    var cat = $('f-cat');
    CATEGORIES.forEach(function (c) {
      if (c.id === 'all') return;   /* «Все офферы» — не категория товара */
      var o = el('option', null, c.label);
      o.value = c.id;
      cat.appendChild(o);
    });

    var logo = $('f-logo');
    LOGOS.forEach(function (l) {
      var o = el('option', null, l[2] + ' (' + l[0] + l[1] + ')');
      o.value = l[0];
      logo.appendChild(o);
    });
  }

  function extOf(file) {
    for (var i = 0; i < LOGOS.length; i++) if (LOGOS[i][0] === file) return LOGOS[i][1];
    return '.png';
  }

  /* Поля условий зависят от категории: у займа ставка, у РКО — открытие
     счёта. Держать все поля сразу — форма превращается в анкету на 15 строк. */
  function renderSpecFields(catId, values) {
    var box = $('spec-fields');
    box.textContent = '';

    var keys = SPEC_ORDER[catId];
    if (!keys) {
      box.appendChild(el('p', 'admin-hint', 'Сначала выберите категорию — поля условий зависят от неё.'));
      return;
    }

    keys.forEach(function (key) {
      var p = el('p', 'field');
      var id = 'f-spec-' + key;
      var label = el('label', null, SPEC_LABELS[key] || key);
      label.htmlFor = id;
      var input = el('input');
      input.type = 'text';
      input.id = id;
      input.dataset.spec = key;
      input.value = (values && values[key]) || '';
      p.appendChild(label);
      p.appendChild(input);
      box.appendChild(p);
    });

    var hint = el('p', 'admin-hint',
      'Пустое поле просто не покажется на карточке. Цифру, в которой не уверены, ' +
      'лучше не писать вовсе: неточные условия в рекламе — это претензии к вам, а не к банку.');
    box.appendChild(hint);
  }

  function fieldError(input, text) {
    var wrap = input.closest('.field');
    var box = wrap.querySelector('.field-error');
    if (!box) {
      box = el('span', 'field-error');
      box.id = input.id + '-error';
      wrap.appendChild(box);
    }
    box.textContent = text || '';
    if (text) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby',
        [input.dataset.hint || '', box.id].filter(Boolean).join(' '));
    } else {
      input.removeAttribute('aria-invalid');
      if (input.dataset.hint) input.setAttribute('aria-describedby', input.dataset.hint);
      else input.removeAttribute('aria-describedby');
    }
  }

  function resetForm() {
    editing = -1;
    $('offer-form').reset();
    $('f-tone').value = '#2A2A32';
    renderSpecFields('', null);
    $('form-title').textContent = 'Новый оффер';
    ['f-cat', 'f-partner', 'f-title', 'f-url'].forEach(function (id) { fieldError($(id), ''); });
    clearError();
    renderList();
  }

  function editOffer(i) {
    var o = state.offers[i];
    if (!o) return;
    editing = i;

    $('f-cat').value = o.cat || '';
    $('f-partner').value = o.partner || '';
    $('f-title').value = o.title || '';
    $('f-tag').value = o.tag || '';
    $('f-hot').checked = !!o.hot;
    $('f-logo').value = o.logo || '';
    $('f-tone').value = o.tone || '#2A2A32';
    $('f-url').value = o.url || '';
    renderSpecFields(o.cat, o);

    $('form-title').textContent = 'Оффер: ' + (o.partner || '') + ' — ' + (o.title || '');
    renderList();
    $('f-partner').focus();
    $('offers-admin').scrollIntoView({ block: 'start' });
  }

  function readForm() {
    var offer = {
      cat: $('f-cat').value,
      partner: $('f-partner').value.trim(),
      title: $('f-title').value.trim(),
      url: $('f-url').value.trim()
    };
    var tag = $('f-tag').value.trim();
    if (tag) offer.tag = tag;
    if ($('f-hot').checked) offer.hot = true;

    var logo = $('f-logo').value;
    if (logo) {
      offer.logo = logo;
      var ext = extOf(logo);
      if (ext !== '.png') offer.logoExt = ext;
    }
    var tone = $('f-tone').value;
    if (tone && tone.toLowerCase() !== '#2a2a32') offer.tone = tone.toUpperCase();

    document.querySelectorAll('#spec-fields input[data-spec]').forEach(function (input) {
      var v = input.value.trim();
      if (v) offer[input.dataset.spec] = v;
    });

    return offer;
  }

  function validate(offer) {
    var errors = [];

    function bad(id, text) {
      fieldError($(id), text);
      errors.push(text);
    }
    ['f-cat', 'f-partner', 'f-title', 'f-url'].forEach(function (id) { fieldError($(id), ''); });

    if (!offer.cat) bad('f-cat', 'Не выбрана категория оффера.');
    if (!offer.partner) bad('f-partner', 'Не заполнено название банка или МФО.');
    if (!offer.title) bad('f-title', 'Не заполнено название продукта.');

    if (!offer.url) {
      bad('f-url', 'Не заполнена ссылка. Без неё кнопке некуда вести.');
    } else if (!/^https?:\/\/.+/i.test(offer.url)) {
      bad('f-url', 'Ссылка должна начинаться с https:// и вести на страницу партнёра.');
    }
    return errors;
  }

  /* ------------------------------------------------------------- СПИСОК */

  function renderList() {
    var box = $('offer-list');
    box.textContent = '';

    $('offers-counter').textContent = state.offers.length
      ? 'В каталоге ' + state.offers.length + ' шт. Порядок в списке — порядок на сайте.'
      : 'Каталог пуст. Добавьте первый оффер через форму слева.';

    state.offers.forEach(function (o, i) {
      var li = el('li', 'admin-item' + (i === editing ? ' admin-item--editing' : ''));

      if (o.logo) {
        var tile = el('div', 'admin-item__logo');
        var img = el('img');
        img.src = 'logos/' + o.logo + (o.logoExt || '.png');
        img.alt = '';
        tile.appendChild(img);
        li.appendChild(tile);
      } else {
        var mono = el('div', 'admin-item__mono', (o.partner || '?').charAt(0).toUpperCase());
        mono.style.background = o.tone || '#2A2A32';
        mono.setAttribute('aria-hidden', 'true');
        li.appendChild(mono);
      }

      var text = el('div');
      text.appendChild(el('p', 'admin-item__partner', o.partner));
      text.appendChild(el('p', 'admin-item__title', o.title));
      var cat = catById(o.cat);
      text.appendChild(el('span', 'admin-item__cat', cat ? cat.label : o.cat));
      if (!o.url) text.appendChild(el('span', 'admin-item__no-url', 'нет ссылки'));
      li.appendChild(text);

      var tools = el('div', 'admin-item__tools');
      tools.appendChild(toolBtn('Редактировать', o, i, 'edit'));
      tools.appendChild(toolBtn('Поднять выше', o, i, 'up', i === 0));
      tools.appendChild(toolBtn('Опустить ниже', o, i, 'down', i === state.offers.length - 1));
      tools.appendChild(toolBtn('Удалить', o, i, 'del'));
      li.appendChild(tools);

      box.appendChild(li);
    });
  }

  var ICONS = {
    edit: '<path d="M2 14h12M3 11.2 11.1 3.1a1.4 1.4 0 0 1 2 0l.8.8a1.4 1.4 0 0 1 0 2L5.8 14H3v-2.8z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
    up:   '<path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    down: '<path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    del:  '<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5 5 13.5h6l.5-9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  function toolBtn(label, offer, index, kind, disabled) {
    var b = el('button', 'icon-btn' + (kind === 'del' ? ' icon-btn--danger' : ''));
    b.type = 'button';
    /* Имя кнопки называет конкретный оффер: двадцать кнопок «Удалить»
       подряд в списке — это ребус, а не интерфейс. */
    b.setAttribute('aria-label', label + ': ' + offer.partner + ' — ' + offer.title);
    b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">' + ICONS[kind] + '</svg>';
    if (disabled) b.disabled = true;

    b.addEventListener('click', function () {
      if (kind === 'edit') return editOffer(index);
      if (kind === 'del') return askDelete(index);
      move(index, kind === 'up' ? -1 : 1);
    });
    return b;
  }

  function move(index, delta) {
    var to = index + delta;
    if (to < 0 || to >= state.offers.length) return;
    var item = state.offers.splice(index, 1)[0];
    state.offers.splice(to, 0, item);
    if (editing === index) editing = to;
    persist('«' + item.partner + ' — ' + item.title + '» теперь на позиции ' + (to + 1) + '.');
    renderList();
    /* Фокус возвращаем на ту же кнопку у переехавшего оффера, иначе после
       нажатия он улетает на body и продолжать с клавиатуры невозможно. */
    var items = $('offer-list').children;
    if (items[to]) {
      var btn = items[to].querySelector(delta < 0 ? '[aria-label^="Поднять"]' : '[aria-label^="Опустить"]');
      if (btn && !btn.disabled) btn.focus();
      else items[to].querySelector('.icon-btn').focus();
    }
  }

  function askDelete(index) {
    var o = state.offers[index];
    var dlg = $('confirm');
    $('confirm-text').textContent =
      'Оффер «' + o.partner + ' — ' + o.title + '» пропадёт из каталога. ' +
      'На сайте он исчезнет после того, как вы зальёте новый data.js.';

    dlg.showModal();
    $('confirm-cancel').focus();

    function close() {
      dlg.close();
      $('confirm-ok').removeEventListener('click', ok);
      $('confirm-cancel').removeEventListener('click', close);
    }
    function ok() {
      state.offers.splice(index, 1);
      if (editing === index) resetForm();
      else if (editing > index) editing--;
      persist('Оффер «' + o.partner + ' — ' + o.title + '» удалён.');
      renderList();
      close();
      /* Фокус — на следующий оффер, а если список кончился, на заголовок */
      var items = $('offer-list').children;
      var next = items[index] || items[items.length - 1];
      if (next) next.querySelector('.icon-btn').focus();
      else $('list-title').focus();
    }
    $('confirm-ok').addEventListener('click', ok);
    $('confirm-cancel').addEventListener('click', close);
  }

  /* -------------------------------------------------------------- ТЕКСТЫ */

  function textInput(id, label, value, rows) {
    var p = el('p', 'field');
    var l = el('label', null, label);
    l.htmlFor = id;
    var input = rows ? el('textarea') : el('input');
    if (!rows) input.type = 'text'; else input.rows = rows;
    input.id = id;
    input.value = value || '';
    p.appendChild(l);
    p.appendChild(input);
    return p;
  }

  function renderTextsForm() {
    var c = state.content;

    $('t-badge').value = c.badge || '';
    $('t-title').value = c.title || '';
    $('t-leadtitle').value = c.leadTitle || '';
    $('t-lead').value = c.lead || '';
    $('t-how-title').value = (c.how && c.how.title) || '';
    $('t-how-lead').value = (c.how && c.how.lead) || '';
    $('t-why-title').value = (c.why && c.why.title) || '';
    $('t-why-lead').value = (c.why && c.why.lead) || '';
    $('t-faq-title').value = (c.faq && c.faq.title) || '';
    $('t-faq-lead').value = (c.faq && c.faq.lead) || '';
    $('t-disclaimer').value = (c.footer && c.footer.disclaimer) || '';
    $('t-legal').value = (c.footer && c.footer.legal) || '';

    var stats = $('stats-fields');
    stats.textContent = '';
    (c.stats || []).forEach(function (s, i) {
      var g = el('div', 'group');
      g.appendChild(el('h4', null, 'Цифра ' + (i + 1)));
      g.appendChild(textInput('t-stat-v-' + i, 'Значение', s.value));
      g.appendChild(textInput('t-stat-l-' + i, 'Подпись', s.label));
      stats.appendChild(g);
    });

    var steps = $('steps-fields');
    steps.textContent = '';
    ((c.how && c.how.steps) || []).forEach(function (s, i) {
      var g = el('div', 'group');
      g.appendChild(el('h4', null, 'Шаг ' + (i + 1)));
      g.appendChild(textInput('t-step-t-' + i, 'Заголовок шага', s.title));
      g.appendChild(textInput('t-step-x-' + i, 'Текст шага', s.text, 3));
      steps.appendChild(g);
    });

    var reasons = $('reasons-fields');
    reasons.textContent = '';
    ((c.why && c.why.items) || []).forEach(function (r, i) {
      var g = el('div', 'group');
      g.appendChild(el('h4', null, 'Причина ' + (i + 1)));
      g.appendChild(textInput('t-why-t-' + i, 'Заголовок', r.title));
      g.appendChild(textInput('t-why-x-' + i, 'Текст', r.text, 3));
      reasons.appendChild(g);
    });

    renderFaqFields();
  }

  function renderFaqFields() {
    var box = $('faq-fields');
    box.textContent = '';
    ((state.content.faq && state.content.faq.items) || []).forEach(function (item, i) {
      var g = el('div', 'group');
      g.appendChild(el('h4', null, 'Вопрос ' + (i + 1)));
      g.appendChild(textInput('t-faq-q-' + i, 'Вопрос', item.q));
      g.appendChild(textInput('t-faq-a-' + i, 'Ответ', item.a, 3));

      var actions = el('p', 'admin-actions');
      var del = el('button', 'glass glass--sm');
      del.type = 'button';
      del.setAttribute('aria-label', 'Удалить вопрос: ' + item.q);
      del.appendChild(el('span', 'glass__label', 'Удалить вопрос'));
      del.addEventListener('click', function () {
        collectTexts();
        state.content.faq.items.splice(i, 1);
        persist('Вопрос удалён. Не забудьте скачать data.js.');
        renderTextsForm();
        $('faq-add').focus();
      });
      actions.appendChild(del);
      g.appendChild(actions);

      box.appendChild(g);
    });
  }

  /* Собирает всё, что напечатано в форме текстов, обратно в состояние. */
  function collectTexts() {
    var c = state.content;

    c.badge = $('t-badge').value.trim();
    c.title = $('t-title').value.trim();
    c.leadTitle = $('t-leadtitle').value.trim();
    c.lead = $('t-lead').value.trim();

    (c.stats || []).forEach(function (s, i) {
      var v = $('t-stat-v-' + i), l = $('t-stat-l-' + i);
      if (v) s.value = v.value.trim();
      if (l) s.label = l.value.trim();
    });

    c.how = c.how || {};
    c.how.title = $('t-how-title').value.trim();
    c.how.lead = $('t-how-lead').value.trim();
    (c.how.steps || []).forEach(function (s, i) {
      var t = $('t-step-t-' + i), x = $('t-step-x-' + i);
      if (t) s.title = t.value.trim();
      if (x) s.text = x.value.trim();
    });

    c.why = c.why || {};
    c.why.title = $('t-why-title').value.trim();
    c.why.lead = $('t-why-lead').value.trim();
    (c.why.items || []).forEach(function (r, i) {
      var t = $('t-why-t-' + i), x = $('t-why-x-' + i);
      if (t) r.title = t.value.trim();
      if (x) r.text = x.value.trim();
    });

    c.faq = c.faq || {};
    c.faq.title = $('t-faq-title').value.trim();
    c.faq.lead = $('t-faq-lead').value.trim();
    (c.faq.items || []).forEach(function (item, i) {
      var q = $('t-faq-q-' + i), a = $('t-faq-a-' + i);
      if (q) item.q = q.value.trim();
      if (a) item.a = a.value.trim();
    });

    c.footer = c.footer || {};
    c.footer.disclaimer = $('t-disclaimer').value.trim();
    c.footer.legal = $('t-legal').value.trim();
  }

  /* ----------------------------------------------------------- ЭКСПОРТ */

  function q(value) {
    return "'" + String(value == null ? '' : value)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r?\n/g, '\\n') + "'";
  }

  /* Открываем наружу для модуля публикации (publish.js): он собирает тот же
     файл, что уходит в «Скачать data.js», и отправляет его на сайт. */
  window.VYBOR_ADMIN = { buildDataFile: function () { return buildDataFile(); } };

  function buildDataFile() {
    var c = state.content;
    var out = [];

    out.push('/* =========================================================================');
    out.push('   ВЫБОР — каталог и тексты сайта.');
    out.push('   Файл собран админкой (admin.html). Можно править и руками.');
    out.push('   ========================================================================= */');
    out.push('');
    out.push('const BRAND = ' + JSON.stringify(typeof BRAND === 'object' ? BRAND : {}, null, 2).replace(/"([^"]+)":/g, '$1:') + ';');
    out.push('');
    out.push('const WORK_SINCE = ' + (typeof WORK_SINCE === 'number' ? WORK_SINCE : 2025) + ';');
    out.push('');
    out.push('const CONTACT_TELEGRAM = ' + q(typeof CONTACT_TELEGRAM === 'string' ? CONTACT_TELEGRAM : '') + ';');
    out.push('');

    out.push('const CATEGORIES = [');
    CATEGORIES.forEach(function (cat, i) {
      out.push('  { id: ' + q(cat.id) + ', label: ' + q(cat.label) +
               ', short: ' + q(cat.short || cat.label) + ', cta: ' + q(cat.cta) + ' }' +
               (i === CATEGORIES.length - 1 ? '' : ','));
    });
    out.push('];');
    out.push('');

    out.push('const SPEC_LABELS = {');
    var lk = Object.keys(SPEC_LABELS);
    lk.forEach(function (k, i) {
      out.push('  ' + k + ': ' + q(SPEC_LABELS[k]) + (i === lk.length - 1 ? '' : ','));
    });
    out.push('};');
    out.push('');

    out.push('const SPEC_ORDER = {');
    var ok = Object.keys(SPEC_ORDER);
    ok.forEach(function (k, i) {
      out.push('  ' + k + ': [' + SPEC_ORDER[k].map(q).join(', ') + ']' + (i === ok.length - 1 ? '' : ','));
    });
    out.push('};');
    out.push('');

    /* Тексты: обычный JSON, только кавычки у ключей убраны — так файл
       читается человеком, а не только движком. */
    out.push('const CONTENT = ' + JSON.stringify(c, null, 2).replace(/^(\s*)"([A-Za-z_]\w*)":/gm, '$1$2:') + ';');
    out.push('');

    out.push('const OFFERS = [');
    state.offers.forEach(function (o, i) {
      var parts = [];
      ['cat', 'partner', 'title', 'logo', 'logoExt', 'tone', 'tag'].forEach(function (k) {
        if (o[k]) parts.push(k + ': ' + q(o[k]));
      });
      if (o.hot) parts.push('hot: true');
      parts.push('url: ' + q(o.url));
      (SPEC_ORDER[o.cat] || []).forEach(function (k) {
        if (o[k]) parts.push(k + ': ' + q(o[k]));
      });
      out.push('  { ' + parts.join(', ') + ' }' + (i === state.offers.length - 1 ? '' : ','));
    });
    out.push('];');
    out.push('');

    return out.join('\n');
  }

  function renderExport() {
    $('export-text').value = buildDataFile();
  }

  function download() {
    var blob = new Blob([buildDataFile()], { type: 'text/javascript;charset=utf-8' });
    var a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    say('Файл data.js скачан. Положите его на хостинг рядом с index.html — и правки увидят все.');
  }

  /* --------------------------------------------------------------- СТАРТ */

  load();
  fillSelects();

  /* Запоминаем «родные» подсказки полей: когда рядом появится текст ошибки,
     aria-describedby придётся собрать заново, и подсказку терять нельзя. */
  document.querySelectorAll('#offer-form [aria-describedby]').forEach(function (input) {
    input.dataset.hint = input.getAttribute('aria-describedby');
  });

  renderSpecFields('', null);
  renderList();
  renderTextsForm();
  renderExport();

  $('f-cat').addEventListener('change', function () {
    /* Уже введённые условия не теряем: если ключ есть и в новой категории,
       значение переедет вместе с полем. */
    var current = {};
    document.querySelectorAll('#spec-fields input[data-spec]').forEach(function (input) {
      current[input.dataset.spec] = input.value;
    });
    renderSpecFields(this.value, current);
  });

  /* Ссылку проверяем по уходу из поля, а не на каждое нажатие: иначе
     человек получает «ошибку» на первой же букве. */
  $('f-url').addEventListener('blur', function () {
    var v = this.value.trim();
    if (v && !/^https?:\/\/.+/i.test(v)) {
      fieldError(this, 'Ссылка должна начинаться с https:// и вести на страницу партнёра.');
    } else {
      fieldError(this, '');
    }
  });

  $('offer-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var offer = readForm();
    var errors = validate(offer);

    /* Одна ошибка — ведём прямо в поле, сводка тут только мешает.
       Несколько — показываем список, иначе человек чинит их по одной. */
    if (errors.length === 1) {
      clearError();
      var firstBad = document.querySelector('#offer-form [aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }
    if (errors.length) { showError(errors); return; }

    var isNew = editing < 0;
    if (isNew) state.offers.push(offer);
    else state.offers[editing] = offer;

    persist(isNew
      ? 'Оффер «' + offer.partner + ' — ' + offer.title + '» добавлен в каталог.'
      : 'Оффер «' + offer.partner + ' — ' + offer.title + '» сохранён.');

    resetForm();
  });

  $('form-clear').addEventListener('click', function () {
    var dirty = ['f-partner', 'f-title', 'f-url', 'f-tag'].some(function (id) { return $(id).value.trim(); });
    if (dirty && !confirm('Очистить форму? Несохранённые данные оффера пропадут.')) return;
    resetForm();
    $('f-cat').focus();
  });

  $('texts-form').addEventListener('submit', function (e) {
    e.preventDefault();
    collectTexts();
    persist('Тексты сохранены. Чтобы их увидели посетители, скачайте data.js.');
  });

  $('faq-add').addEventListener('click', function () {
    collectTexts();
    state.content.faq = state.content.faq || {};
    state.content.faq.items = state.content.faq.items || [];
    state.content.faq.items.push({ q: 'Новый вопрос', a: 'Ответ на новый вопрос.' });
    persist('Вопрос добавлен — впишите текст и сохраните.');
    renderTextsForm();
    var last = state.content.faq.items.length - 1;
    var field = $('t-faq-q-' + last);
    if (field) { field.focus(); field.select(); }
  });

  $('export-download').addEventListener('click', download);

  $('export-copy').addEventListener('click', function () {
    var area = $('export-text');
    area.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(area.value).then(function () {
        say('Содержимое data.js скопировано в буфер обмена.');
      }, function () {
        say('Скопировать не вышло — текст выделен, нажмите Ctrl+C (⌘+C).');
      });
    } else {
      say('Текст выделен — нажмите Ctrl+C (⌘+C), чтобы скопировать.');
    }
  });

  $('export-reset').addEventListener('click', function () {
    if (!confirm('Отменить все правки и вернуться к тому, что сейчас опубликовано на сайте?')) return;
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
    load();
    resetForm();
    renderTextsForm();
    renderExport();
    say('Правки отменены — показано то, что лежит в data.js на сайте.');
  });
})();
