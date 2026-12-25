(() => {
  'use strict';
  const id = (name) => document.getElementById(name);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const dateFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  function tick() {
    const now = new Date();
    id('localclock').textContent = dateFormat.format(now);
    id('localclock').dateTime = now.toISOString();
  }
  tick();
  window.setInterval(tick, 1000);

  const menu = id('menu');
  function menuState(open) {
    id('nav').classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }
  menu.addEventListener('click', () => menuState(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menuState(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (menu.getAttribute('aria-expanded') === 'true') {
        menuState(false);
        menu.focus();
      }
      hideNote();
    }
  });

  const dog = id('seventeen'),
    cat = id('wuyi'),
    note = id('dog-note');
  let dogTimer;
  function hideNote() {
    clearTimeout(dogTimer);
    note.hidden = true;
    dog.setAttribute('aria-expanded', 'false');
    cat.setAttribute('aria-expanded', 'false');
  }
  note.addEventListener('click', hideNote);
  for (const [key, button] of [
    ['dog', dog],
    ['cat', cat],
  ]) {
    let idx = 0;
    const lines = all('[data-pet="' + key + '"]').map((el) => el.textContent);
    button.addEventListener('click', () => {
      hideNote();
      note.textContent = lines[idx++ % lines.length];
      note.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      if (button === dog) {
        dog.classList.remove('jiggle');
        void dog.offsetWidth;
        dog.classList.add('jiggle');
      }
      dogTimer = setTimeout(hideNote, 3900);
    });
  }

  // Both switchers use real buttons and retain the active controls' state.
  function switcher(selector) {
    const buttons = all(selector);
    function show(active) {
      for (const button of buttons) {
        const selected = active === button;
        button.setAttribute('aria-pressed', String(selected));
        id(button.getAttribute('aria-controls')).hidden = !selected;
      }
    }
    buttons.forEach((btn) => btn.addEventListener('click', () => show(btn)));
    show(buttons[0]);
    return show;
  }
  switcher('[data-life]');
  const chooseDemo = switcher('[data-case]');
  function deepLink() {
    const current = all('[data-case]').find(
      (b) => '#' + b.getAttribute('aria-controls') === window.location?.hash,
    );
    if (current) {
      chooseDemo(current);
      id('work').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  if (window.location) {
    deepLink();
    window.addEventListener('hashchange', deepLink);
  }
  const rules = all('#quote-options input');
  function quote() {
    const has = (val) => rules.some((el) => el.checked && el.value === val);
    let heading, reason;
    if (has('missing')) {
      heading = '先问客户要尺寸';
      reason = '数量有了，规格还没齐。销售先补问，技术不用接一次再退回。';
    } else if (has('custom')) {
      heading = '转技术核价';
      reason = '这是非标件，不能套用标准件的单价。把图纸和数量一起交给技术，等技术确认后再报。';
    } else if (has('expired')) {
      heading = '等新版价目表';
      reason = '尺寸补齐了，但价格已过期。先找负责人确认有效版本，旧订单只能作参考。';
    } else {
      heading = '生成草稿，交销售核对';
      reason = '规格齐全，标准件也有有效价格。可以按表起草，发给客户前还要由销售确认单价、税费和交期。';
    }
    id('next-step').textContent = heading;
    id('why').textContent = reason;
  }
  rules.forEach((r) => r.addEventListener('change', quote));
  id('quote-reset').addEventListener('click', () => {
    rules.forEach((r) => (r.checked = r.defaultChecked));
    quote();
  });
  quote();

  const fields = ['price', 'cost', 'shipping', 'count'].map(id);
  const money = (n) => (n < 0 ? '−' : '') + '¥' + Math.abs(n).toFixed(2);
  function calculate() {
    const [price, cost, shipping, quantity] = fields.map((input) => input.valueAsNumber);
    const valid = fields.every((input) => Number.isFinite(input.valueAsNumber) && input.validity.valid);
    id('error').hidden = valid;
    if (!valid) {
      id('error').textContent = '金额需为非负数，最多两位小数，件数需为正整数。各项上限为 9,999,999。';
      ['each', 'margin', 'rate'].forEach((key) => (id(key).textContent = '—'));
      return;
    }
    const each = shipping / quantity,
      margin = price - cost - each;
    id('each').textContent = money(each);
    id('margin').textContent = money(Math.abs(margin) < 0.005 ? 0 : margin);
    id('rate').textContent = price === 0 ? '—' : ((100 * margin) / price).toFixed(1) + '%';
  }
  fields.forEach((input) => input.addEventListener('input', calculate));
  id('calc-reset').addEventListener('click', () => {
    fields.forEach((input) => (input.value = input.defaultValue));
    calculate();
  });
  calculate();

  document.querySelector('.product-mark').style.backgroundImage =
    'url("' + document.querySelector('.dog img').getAttribute('src') + '")';
  const prefix = id('prefix');
  const options = all('#sku-demo input[type="checkbox"]');
  const selectDemo = (sku) => {
    id('calc-demo').hidden = sku;
    id('sku-demo').hidden = !sku;
    id('sku-tab').setAttribute('aria-pressed', String(sku));
    id('calc-tab').setAttribute('aria-pressed', String(!sku));
  };
  id('sku-tab').addEventListener('click', () => selectDemo(true));
  id('calc-tab').addEventListener('click', () => selectDemo(false));
  function skus() {
    const base = prefix.value.trim().toUpperCase();
    const colors = options.filter((o) => o.name === 'shade' && o.checked);
    const sizes = options.filter((o) => o.name === 'size' && o.checked);
    const rows = [];
    const valid = /^[A-Z0-9][A-Z0-9_-]{0,13}$/.test(base);
    if (valid) {
      for (const color of colors) {
        for (const size of sizes) {
          rows.push([
            base + '-' + color.value + '-' + size.value,
            color.parentElement.textContent.trim(),
            size.parentElement.textContent.trim(),
          ]);
        }
      }
    }
    id('export').disabled = !rows.length;
    id('amount').textContent = rows.length ? '共 ' + rows.length + ' 个 SKU' : '暂无可用组合';
    id('codes').replaceChildren();
    if (!rows.length) {
      id('codes').textContent = valid
        ? '颜色和尺码各至少选一项。'
        : '款号以字母或数字开头，可包含短横线或下划线。';
    } else {
      rows.forEach((row) => {
        const cell = document.createElement('code');
        cell.textContent = row[0];
        id('codes').append(cell);
      });
    }
    return rows;
  }
  [prefix, ...options].forEach((el) => el.addEventListener('input', skus));
  id('export').addEventListener('click', () => {
    const rows = skus();
    if (!rows.length) return;
    const csv = '\uFEFF货号,颜色,尺码\r\n' + rows.map((row) => row.join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = '骑行眼镜-SKU.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  id('calc-reset').addEventListener('click', () => {
    prefix.value = 'HW17';
    options.forEach((el) => (el.checked = el.hasAttribute('checked')));
    skus();
  });
  skus();

  const editor = id('feedback');
  function annotate(on) {
    document.querySelector('.teacher').classList.toggle('plain', !on);
    id('original').setAttribute('aria-pressed', String(!on));
    id('redpen').setAttribute('aria-pressed', String(on));
  }
  id('original').addEventListener('click', () => annotate(false));
  id('redpen').addEventListener('click', () => annotate(true));
  function syncFeedback() {
    id('written').textContent = editor.value;
    annotate(true);
  }
  editor.addEventListener('input', syncFeedback);
  id('pen-reset').addEventListener('click', () => {
    editor.value = editor.defaultValue;
    syncFeedback();
  });
  syncFeedback();

  const dialog = id('message'),
    toast = id('notice');
  let timer;
  all('[data-contact]').forEach((button) =>
    button.addEventListener('click', () => {
      menuState(false);
      dialog.showModal();
    }),
  );
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    toast.classList.remove('on');
    document.body.append(toast);
  });
  const addr = dialog.querySelector('a[href^="mailto:"]').textContent.trim();
  function fallbackCopy() {
    const box = document.createElement('textarea');
    box.value = addr;
    box.style.cssText = 'position:fixed;left:0;top:0;opacity:0;height:2px;width:2px;';
    box.setAttribute('readonly', '');
    (dialog.open ? dialog : document.body).append(box);
    box.select();
    box.setSelectionRange(0, addr.length);
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {}
    box.remove();
    return copied;
  }
  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(addr);
      ok = true;
    } catch {
      ok = fallbackCopy();
    }
    (dialog.open ? dialog : document.body).append(toast);
    toast.textContent = ok ? '邮箱已复制' : '请选中邮箱地址，手动复制';
    toast.classList.add('on');
    all('[data-copy]').forEach((button) => button.classList.toggle('done', ok));
    clearTimeout(timer);
    timer = setTimeout(() => {
      toast.classList.remove('on');
      all('[data-copy]').forEach((button) => button.classList.remove('done'));
    }, 2300);
  }
  all('[data-copy]').forEach((button) => button.addEventListener('click', copy));
})();
