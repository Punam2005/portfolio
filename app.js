(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const menu = $('.menu');
  const nav = $('#navigation');
  const header = $('.header');
  const mobile = matchMedia('(max-width: 740px)');
  header.classList.add('enhanced');
  all('.js').forEach(el => el.hidden = false);
  function setNavigation(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setNavigation(open);
    if (open) $('a',nav).focus({preventScroll:true});
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setNavigation(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setNavigation(false);
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setNavigation(false);
      menu.focus();
    }
  });
  mobile.addEventListener('change', () => setNavigation(false));

  // Without JavaScript, each project link goes directly to its case study.
  const tabs = all('.tab');
  const work = $('#work');
  const next = $('#next-project');
  const getPanel = tab => $(tab.hash);
  const idFromHash = () => tabs.findIndex(tab => tab.hash === location.hash);
  let current = 0;
  $('.tabs').setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = getPanel(tab);
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectProject(index, true);
    });
    tab.addEventListener('keydown', event => {
      const columns = getComputedStyle(tab.parentNode).gridTemplateColumns.split(' ').length;
      const keys = {
        ArrowLeft: index - 1, ArrowRight: index + 1,
        ArrowUp: index - columns, ArrowDown: index + columns,
        Home: 0, End: tabs.length - 1, ' ': index
      };
      if (Object.hasOwn(keys, event.key)) {
        event.preventDefault();
        selectProject(keys[event.key],true);
      }
    });
  });
  function selectProject(index, navigate = false) {
    current = (index + tabs.length) % tabs.length;
    const active = tabs[current];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === current));
      tab.tabIndex = i === current ? 0 : -1;
      getPanel(tab).hidden = i !== current;
    });
    $('.art').dataset.art = getPanel(active).id;
    $('span',next).textContent = $('.project-title',tabs[(current+1)%tabs.length]).textContent;
    if (navigate) {
      active.focus({preventScroll:true});
      if (location.hash !== active.hash) history.pushState(null, '', active.hash);
      work.scrollIntoView({block:'start'});
    }
  }
  next.addEventListener('click', () => selectProject(current + 1,true));
  selectProject(Math.max(0,idFromHash()));
  function positionProject() {
    const i = idFromHash();
    if (i >= 0) {
      selectProject(i);
      work.scrollIntoView({behavior:'instant',block:'start'});
    }
  }
  window.addEventListener('hashchange',positionProject);
  window.addEventListener('load',positionProject,{once:true});

  // Pre-fill only the selected service. The visitor sends the message themselves.
  const email = $('#email');
  const address = $('.value',email).textContent;
  const whatsapp = $('#whatsapp');
  const originalWhatsApp = whatsapp.href;
  const quote = $('.selection');
  function chooseService(service) {
    const subject = service ? 'Quote for ' + service : 'Project enquiry';
    const text = service ? 'Hi Punam, I’d like a quote for ' + service + '. ' : '';
    quote.hidden = !service;
    $('#brief').textContent = service ? 'Requesting a quote for ' + service : '';
    email.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) +
      (text ? '&body=' + encodeURIComponent(text) : '');
    whatsapp.href = originalWhatsApp + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  all('a[href="#contact"]').forEach(link =>
    link.addEventListener('click', () => chooseService(link.dataset.service)));
  $('#clear').addEventListener('click', () => {
    chooseService();
    email.focus({preventScroll:true});
  });
  chooseService();
  let noticeTimer;
  $('.copy').addEventListener('click', async () => {
    const notice = $('.toast');
    clearTimeout(noticeTimer);
    try {
      await navigator.clipboard.writeText(address);
      notice.textContent = 'Email copied';
    } catch {
      const selected = window.getSelection();
      selected.selectAllChildren($('.value', email));
      notice.textContent = 'Email selected. Use Copy on your device.';
    }
    noticeTimer = setTimeout(() => notice.textContent = '',3000);
  });

  // Load full-size screenshots only when a visitor asks to see them.
  all('button[aria-haspopup="dialog"]').forEach(button => {
    const shot = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      const picture = $('img', shot);
      if (!picture.hasAttribute('src')) picture.src = picture.dataset.src;
      shot.showModal();
    });
    shot.addEventListener('click', event => {
      if (event.target === shot) shot.close();
    });
  });

  // RoomSync's sample bills were each shared by four members.
  const rupees = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0
  });
  function splitBills() {
    const total = all('#bills input:checked').reduce((sum, bill) => sum + Number(bill.value), 0);
    $('#total').textContent = rupees.format(total);
    $('#share').textContent = rupees.format(total / 4);
  }
  $('#bills').addEventListener('change', splitBills);
  splitBills();

  // These readings come from the sample fields in KrishiSahyog's dashboard.
  const fields = all('.fields button');
  const plots = all('.farm .plot');
  function showField(field) {
    fields.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(button === field));
      plots[index].classList.toggle('active', button === field);
    });
    const {crop, status, score, alerts} = field.dataset;
    $('#crop').textContent = crop;
    $('#condition').textContent = status;
    $('#health').textContent = 'Health score ' + score + '%';
    $('#alerts').textContent = alerts + (alerts === '1' ? ' alert' : ' alerts');
  }
  fields.forEach(field => field.addEventListener('click', () => showField(field)));
  showField($('.fields [aria-pressed="true"]'));

  // Local example of QuickURL's QR feature. No request is made to a shortening service.
  const code = $('#qr-code');
  const field = $('#qr-url');
  const save = $('#save-qr');
  const message = $('#qr-status');
  function generateQR(initial = false) {
    let url;
    try {
      const input = field.value.trim();
      url = new URL(input && !input.includes(':') ? 'https://' + input : input);
      if (!['https:', 'http:'].includes(url.protocol) || !url.hostname.includes('.') ||
          url.username || url.password || !url.hostname.split('.').every(Boolean)) throw Error();
    } catch {
      field.setAttribute('aria-invalid','true');
      message.textContent = 'Enter a valid website link, such as https://example.com.';
      field.focus();
      return;
    }
    const qr = window.qrcode(0,'M');
    qr.addData(url.href);
    qr.make();
    const size = qr.getModuleCount();
    const cell = 12;
    const quiet = 4;
    code.width = code.height = (size + 2 * quiet) * cell;
    const ctx = code.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,code.width,code.height);
    ctx.fillStyle = '#101311';
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (qr.isDark(y,x)) ctx.fillRect((x+quiet)*cell,(y+quiet)*cell,cell,cell);
      }
    }
    code.setAttribute('aria-label','QR code for ' + url.href);
    save.href = code.toDataURL('image/png');
    save.removeAttribute('aria-disabled');
    code.style.removeProperty('opacity');
    field.removeAttribute('aria-invalid');
    if (!initial) message.textContent = 'Ready to scan or save.';
  }
  field.addEventListener('input', () => {
    save.removeAttribute('href');
    save.setAttribute('aria-disabled','true');
    code.style.opacity = '.18';
    field.removeAttribute('aria-invalid');
    message.textContent = 'Generate a new code to save it.';
  });
  $('#qr-form').addEventListener('submit', event => {
    event.preventDefault();
    generateQR();
  });
  if (typeof window.qrcode === 'function') generateQR(true);
  else $('.qr-demo').hidden = true;

  // Illustrative questions, not live AI responses or collected candidate information.
  const topics = [
    ['How would you handle a request for a short link that no longer exists?',
     'Think about whether the link never existed or was removed permanently. Which HTTP status would you return in each case?'],
    ['How would you keep a history of support requests for each device?',
     'Start with the relationship between a device and its tickets. How would you find a device’s latest request?'],
    ['How would you test that a disabled link stops redirecting visitors?',
     'First confirm that the link works. Disable it, repeat the original request and check the status and redirect header.']
  ];
  const hintButton = $('#hint-button');
  const hint = $('#hint');
  function showHint(show) {
    hint.hidden = !show;
    hintButton.setAttribute('aria-expanded',String(show));
    hintButton.textContent = show ? 'Hide hint' : 'Show a hint';
  }
  hint.textContent = topics[0][1];
  hintButton.addEventListener('click', () => showHint(hint.hidden));
  const topicButtons = all('.topic button');
  topicButtons.forEach((btn,i) => btn.addEventListener('click', () => {
    topicButtons.forEach(b => b.setAttribute('aria-pressed',String(b === btn)));
    showHint(false);
    $('#practice-question').textContent = topics[i][0];
    hint.textContent = topics[i][1];
  }));

  const activity = $('.timeline');
  const ticketAction = $('#ticket-action');
  const stages = [
    ['Open','Assign to IT support','Support request logged for the projector.'],
    ['Assigned','Mark resolved','IT support assigned to check the connection.'],
    ['Resolved','Reset example','Connection tested and ticket closed.']
  ];
  let stage = 0;
  ticketAction.addEventListener('click',() => {
    stage = (stage + 1) % stages.length;
    const [state, action, entry] = stages[stage];
    $('#ticket-state').textContent = state;
    ticketAction.textContent = action;
    if (!stage) activity.replaceChildren();
    const item = document.createElement('li');
    item.textContent = entry;
    activity.append(item);
  });
})();
