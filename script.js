(() => {
  "use strict";

  /* ===================== ТЕМА ===================== */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('themeIconSun');
  const moonIcon = document.getElementById('themeIconMoon');

  function applyTheme(theme){
    html.setAttribute('data-theme', theme);
    sunIcon.style.display = theme === 'dark' ? 'none' : 'block';
    moonIcon.style.display = theme === 'dark' ? 'block' : 'none';
  }
  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
  // початкова тема — за системними налаштуваннями користувача
  applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  /* ===================== I18N: МОВА UA / EN ===================== */
  const STRINGS = {
    uk: {
      brandSub:'РОЗУМНИЙ ДІМ',
      profileName:'Олексій Петренко',
      profileStatus:'Вдома',
      closeMenu:'Закрити меню',
      openMenu:'Відкрити меню',
      toggleTheme:'Перемкнути тему',
      changeLanguage:'Змінити мову',
      notifications:'Сповіщення',
      pingUnit:'мс',
      navRooms:'Кімнати · клімат',
      devicesOnline:(n)=>`<b>${n} пристроїв</b> онлайн · останнє оновлення щойно`,
      climateTitle:'Клімат-контроль',
      dialLabel:'Задана температура',
      modeGroupLabel:'Режим',
      modeEco:'Eco', modeComfort:'Comfort', modeNight:'Night',
      rangeLabel:'Діапазон',
      lightingTitle:'Освітлення',
      lightsSummary:(on,total)=>`${on} з ${total} увімкнено`,
      brightnessLabel:'Яскравість',
      lightOn:'Увімкнено', lightOff:'Вимкнено',
      toggleAria:(name)=>`Увімкнути світло у кімнаті ${name}`,
      colorAria:(c)=>`Колір ${c}`,
      customColorAria:(name)=>`Свій колір для ${name}`,
      weatherTitle:'Погода сьогодні',
      weatherUpdated:'Оновлено щойно',
      weatherDesc:'Мінлива хмарність, легкий вітер',
      weatherRange:'Макс 23° · Мін 15° · Вологість 58%',
      greeting:(h)=> h<6?'Доброї ночі, Олексію': h<12?'Доброго ранку, Олексію': h<18?'Доброго дня, Олексію':'Доброго вечора, Олексію',
      weekdays:['неділя','понеділок','вівторок','середа','четвер',"п'ятниця",'субота'],
      months:['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],
      clockFormat:(hh,mm,weekday,day,month)=>`${hh}:${mm} · ${weekday}, ${day} ${month}`,
      time:{morning:'Ранок', day:'День', evening:'Вечір', night:'Ніч'}
    },
    en: {
      brandSub:'SMART HOME',
      profileName:'Oleksiy Petrenko',
      profileStatus:'Home',
      closeMenu:'Close menu',
      openMenu:'Open menu',
      toggleTheme:'Toggle theme',
      changeLanguage:'Change language',
      notifications:'Notifications',
      pingUnit:'ms',
      navRooms:'Rooms · climate',
      devicesOnline:(n)=>`<b>${n} devices</b> online · last updated just now`,
      climateTitle:'Climate control',
      dialLabel:'Target temperature',
      modeGroupLabel:'Mode',
      modeEco:'Eco', modeComfort:'Comfort', modeNight:'Night',
      rangeLabel:'Range',
      lightingTitle:'Lighting',
      lightsSummary:(on,total)=>`${on} of ${total} on`,
      brightnessLabel:'Brightness',
      lightOn:'On', lightOff:'Off',
      toggleAria:(name)=>`Turn on the lights in ${name}`,
      colorAria:(c)=>`Color ${c}`,
      customColorAria:(name)=>`Custom color for ${name}`,
      weatherTitle:'Weather today',
      weatherUpdated:'Updated just now',
      weatherDesc:'Partly cloudy, light breeze',
      weatherRange:'Max 23° · Min 15° · Humidity 58%',
      greeting:(h)=> h<6?'Good night, Oleksiy': h<12?'Good morning, Oleksiy': h<18?'Good afternoon, Oleksiy':'Good evening, Oleksiy',
      weekdays:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      months:['January','February','March','April','May','June','July','August','September','October','November','December'],
      clockFormat:(hh,mm,weekday,day,month)=>`${hh}:${mm} · ${weekday}, ${month} ${day}`,
      time:{morning:'Morning', day:'Day', evening:'Evening', night:'Night'}
    }
  };
  const ROOM_NAMES = {
    living:  {uk:'Вітальня',      en:'Living Room'},
    kitchen: {uk:'Кухня',         en:'Kitchen'},
    bedroom: {uk:'Спальня',       en:'Bedroom'},
    bathroom:{uk:'Ванна кімната', en:'Bathroom'},
    hallway: {uk:'Коридор',       en:'Hallway'},
    office:  {uk:'Кабінет',       en:'Office'},
  };
  let LANG = 'uk';
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  langToggle.addEventListener('click', () => setLanguage(LANG === 'uk' ? 'en' : 'uk'));

  /* ===================== ГОДИННИК ===================== */
  const clockEl = document.getElementById('clock');
  function tickClock(){
    const s = STRINGS[LANG];
    const now = new Date();
    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(now.getMinutes()).padStart(2,'0');
    clockEl.textContent = s.clockFormat(hh, mm, s.weekdays[now.getDay()], now.getDate(), s.months[now.getMonth()]);
    document.getElementById('greetingTitle').textContent = s.greeting(now.getHours());
  }
  setInterval(tickClock, 15000);

  /* ===================== САЙДБАР (мобільний) ===================== */
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  document.getElementById('openSidebar').addEventListener('click', () => {
    sidebar.classList.add('open'); backdrop.classList.add('show');
  });
  document.getElementById('closeSidebar').addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);
  function closeSidebar(){ sidebar.classList.remove('open'); backdrop.classList.remove('show'); }

  /* ===================== ІКОНКИ КІМНАТ ===================== */
  const ICONS = {
    sofa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12V8a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2"/><path d="M15 10V8a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4"/><path d="M3 12h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Z"/><path d="M5 18v2M19 18v2"/></svg>',
    stove: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><circle cx="15.5" cy="10" r="1.6"/><path d="M8 20v-3M16 20v-3"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M3 13V9a2 2 0 0 1 2-2h5v5"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7C9 7 6.5 10.4 6.5 13.8a5.5 5.5 0 0 0 11 0C17.5 10.4 15 7 12 2.7Z"/></svg>',
    door: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1.5"/><circle cx="14.5" cy="12" r="1" fill="currentColor" stroke="none"/></svg>',
    case: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  /* ===================== ДАНІ КІМНАТ (клімат) ===================== */
  const ROOMS = {
    living:  { icon:'sofa',  temp:22, mode:'comfort', humidity:47, co2:612 },
    kitchen: { icon:'stove', temp:20, mode:'eco',     humidity:52, co2:540 },
    bedroom: { icon:'bed',   temp:24, mode:'night',   humidity:44, co2:480 },
  };
  let currentRoom = 'living';

  const roomTabsEl = document.getElementById('roomTabs');
  function renderRoomTabs(){
    roomTabsEl.innerHTML = '';
    Object.entries(ROOMS).forEach(([key, r]) => {
      const btn = document.createElement('button');
      btn.className = 'room-tab neu-raised-sm tap' + (key === currentRoom ? ' active' : '');
      btn.dataset.room = key;
      btn.innerHTML = `${ICONS[r.icon]}<span>${ROOM_NAMES[key][LANG]}</span><span class="rt-count">${r.temp}°</span>`;
      btn.addEventListener('click', () => selectRoom(key));
      roomTabsEl.appendChild(btn);
    });
  }

  function selectRoom(key){
    currentRoom = key;
    document.querySelectorAll('.room-tab').forEach(t => t.classList.toggle('active', t.dataset.room === key));
    document.getElementById('climateRoomLabel').textContent = ROOM_NAMES[key][LANG];
    renderClimate();
    closeSidebar();
  }

  /* ===================== КРУГОВИЙ СЛАЙДЕР ТЕМПЕРАТУРИ ===================== */
  const svg = document.getElementById('dialSvg');
  const trackPath = document.getElementById('dialTrack');
  const progressPath = document.getElementById('dialProgress');
  const handle = document.getElementById('dialHandle');
  const dialWrap = document.getElementById('dialWrap');
  const dialTempEl = document.getElementById('dialTemp');

  const CX = 140, CY = 140, R = 116;
  const START_ANGLE = 225; // градуси, 0 = верх, за годинниковою стрілкою
  const SWEEP = 270;
  const TEMP_MIN = 18, TEMP_MAX = 28;

  function pointOnCircle(deg){
    const rad = deg * Math.PI / 180;
    return { x: CX + R * Math.sin(rad), y: CY - R * Math.cos(rad) };
  }
  function describeArc(fromDeg, toDeg){
    const p1 = pointOnCircle(fromDeg);
    const p2 = pointOnCircle(toDeg);
    const largeArc = (toDeg - fromDeg) > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${R} ${R} 0 ${largeArc} 1 ${p2.x} ${p2.y}`;
  }
  // фонова доріжка малюється один раз
  const fullArcD = describeArc(START_ANGLE, START_ANGLE + SWEEP);
  trackPath.setAttribute('d', fullArcD);
  progressPath.setAttribute('d', fullArcD);

  function tempToT(temp){ return (temp - TEMP_MIN) / (TEMP_MAX - TEMP_MIN); }
  function tToTemp(t){ return TEMP_MIN + t * (TEMP_MAX - TEMP_MIN); }

  function renderDial(temp, animate){
    const t = Math.max(0, Math.min(1, tempToT(temp)));
    progressPath.style.transition = animate ? 'stroke-dasharray .3s ease' : 'none';
    progressPath.setAttribute('stroke-dasharray', `${t*100} 100`);
    const angle = START_ANGLE + t * SWEEP;
    const p = pointOnCircle(angle);
    handle.style.transition = animate ? 'left .3s ease, top .3s ease' : 'none';
    handle.style.left = (p.x / 280 * 100) + '%';
    handle.style.top = (p.y / 280 * 100) + '%';
    dialTempEl.innerHTML = `${Math.round(temp*2)/2}<span>°C</span>`;
  }

  function angleFromPointer(clientX, clientY){
    const pt = svg.createSVGPoint();
    pt.x = clientX; pt.y = clientY;
    const inverse = svg.getScreenCTM().inverse();
    const loc = pt.matrixTransform(inverse);
    const dx = loc.x - CX, dy = loc.y - CY;
    let a = Math.atan2(dx, -dy) * 180 / Math.PI;
    if (a < 0) a += 360;
    return a;
  }
  function angleToT(a){
    const gapStart = 135, gapEnd = 225;
    if (a > gapStart && a < gapEnd){
      return a <= 180 ? 1 : 0;
    }
    let aa = a < gapEnd ? a + 360 : a;
    let t = (aa - START_ANGLE) / SWEEP;
    return Math.max(0, Math.min(1, t));
  }

  let dragging = false;
  function startDrag(e){
    dragging = true;
    handle.style.cursor = 'grabbing';
    moveDrag(e);
    e.preventDefault();
  }
  function moveDrag(e){
    if (!dragging) return;
    const point = e.touches ? e.touches[0] : e;
    const a = angleFromPointer(point.clientX, point.clientY);
    const t = angleToT(a);
    const temp = Math.round(tToTemp(t) * 2) / 2;
    ROOMS[currentRoom].temp = temp;
    clearModeIfCustom(temp);
    renderDial(temp, false);
    updateRoomTabCount();
  }
  function endDrag(){ dragging = false; handle.style.cursor = 'grab'; }

  dialWrap.addEventListener('pointerdown', startDrag);
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', endDrag);
  dialWrap.addEventListener('touchstart', startDrag, {passive:false});
  window.addEventListener('touchmove', moveDrag, {passive:false});
  window.addEventListener('touchend', endDrag);

  /* ---- режими Eco / Comfort / Night ---- */
  const modeButtons = document.querySelectorAll('.mode-btn');
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      const temp = parseFloat(btn.dataset.temp);
      ROOMS[currentRoom].mode = mode;
      ROOMS[currentRoom].temp = temp;
      renderClimate();
    });
  });
  function clearModeIfCustom(temp){
    const activeBtn = document.querySelector(`.mode-btn[data-mode="${ROOMS[currentRoom].mode}"]`);
    if (activeBtn && parseFloat(activeBtn.dataset.temp) !== temp){
      ROOMS[currentRoom].mode = null;
      modeButtons.forEach(b => b.classList.remove('active'));
    }
  }
  function updateRoomTabCount(){
    const tab = document.querySelector(`.room-tab[data-room="${currentRoom}"] .rt-count`);
    if (tab) tab.textContent = ROOMS[currentRoom].temp + '°';
  }

  function renderClimate(){
    const r = ROOMS[currentRoom];
    renderDial(r.temp, true);
    document.getElementById('humidityVal').textContent = r.humidity + '%';
    document.getElementById('co2Val').textContent = r.co2 + ' ppm';
    modeButtons.forEach(b => b.classList.toggle('active', b.dataset.mode === r.mode));
    updateRoomTabCount();
  }

  /* ===================== ОСВІТЛЕННЯ ===================== */
  const LIGHTS = [
    { id:'living',  icon:'sofa',  on:true,  brightness:72, color:'#ff9457' },
    { id:'kitchen', icon:'stove', on:true,  brightness:55, color:'#4db8ff' },
    { id:'bedroom', icon:'bed',   on:false, brightness:30, color:'#8b7dff' },
    { id:'bathroom',icon:'drop',  on:true,  brightness:64, color:'#5bffe0' },
    { id:'hallway', icon:'door',  on:false, brightness:40, color:'#ff9457' },
    { id:'office',  icon:'case',  on:false, brightness:80, color:'#4db8ff' },
  ];
  const PALETTE = ['#ff9457','#ffd15b','#5bffb0','#4db8ff','#8b7dff','#ff6b9d'];

  const grid = document.getElementById('lightingGrid');

  function buildLightCard(light){
    const s = STRINGS[LANG];
    const roomName = ROOM_NAMES[light.id][LANG];
    const card = document.createElement('div');
    card.className = 'light-card neu-raised-sm' + (light.on ? ' is-on' : '');
    card.style.setProperty('--current-glow', light.color);

    const swatches = PALETTE.map(c => `<button class="swatch" style="background:${c}; --swatch-color:${c}" data-color="${c}" aria-label="${s.colorAria(c)}"></button>`).join('');

    card.innerHTML = `
      <div class="light-card-top">
        <div class="light-room-icon neu-pressed">${ICONS[light.icon]}</div>
        <label class="switch">
          <input type="checkbox" ${light.on ? 'checked' : ''} aria-label="${s.toggleAria(roomName)}">
          <span class="switch-track"></span>
          <span class="switch-thumb"></span>
        </label>
      </div>
      <div>
        <div class="light-room-name">${roomName}</div>
        <div class="light-room-sub">${light.on ? s.lightOn : s.lightOff}</div>
      </div>
      <div class="brightness-row">
        <div class="brightness-label"><span>${s.brightnessLabel}</span><b class="bLabel">${light.brightness}%</b></div>
        <input type="range" min="1" max="100" value="${light.brightness}" class="brightnessSlider">
      </div>
      <div class="color-row">
        ${swatches}
        <input type="color" class="color-picker-native" value="${light.color}" aria-label="${s.customColorAria(roomName)}">
      </div>
    `;

    // toggle
    const checkbox = card.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
      light.on = checkbox.checked;
      card.classList.toggle('is-on', light.on);
      card.querySelector('.light-room-sub').textContent = light.on ? STRINGS[LANG].lightOn : STRINGS[LANG].lightOff;
      updateLightsSummary();
    });

    // brightness
    const slider = card.querySelector('.brightnessSlider');
    const bLabel = card.querySelector('.bLabel');
    slider.addEventListener('input', () => {
      light.brightness = parseInt(slider.value, 10);
      bLabel.textContent = light.brightness + '%';
    });

    // preset swatches
    card.querySelectorAll('.swatch').forEach(sw => {
      if (sw.dataset.color.toLowerCase() === light.color.toLowerCase()) sw.classList.add('selected');
      sw.addEventListener('click', () => {
        light.color = sw.dataset.color;
        card.style.setProperty('--current-glow', light.color);
        card.querySelectorAll('.swatch').forEach(s2 => s2.classList.remove('selected'));
        sw.classList.add('selected');
        card.querySelector('.color-picker-native').value = light.color;
      });
    });

    // native color picker (повний RGB-вибір)
    const nativePicker = card.querySelector('.color-picker-native');
    nativePicker.addEventListener('input', () => {
      light.color = nativePicker.value;
      card.style.setProperty('--current-glow', light.color);
      card.querySelectorAll('.swatch').forEach(s2 => s2.classList.remove('selected'));
    });

    return card;
  }

  function renderLightingGrid(){
    grid.innerHTML = '';
    LIGHTS.forEach(l => grid.appendChild(buildLightCard(l)));
  }

  function updateLightsSummary(){
    const onCount = LIGHTS.filter(l => l.on).length;
    document.getElementById('lightsSummary').textContent = STRINGS[LANG].lightsSummary(onCount, LIGHTS.length);
  }

  /* ===================== ПОГОДА ===================== */
  const forecast = [
    { key:'morning', temp:14, type:'partly' },
    { key:'day',     temp:21, type:'sunny' },
    { key:'evening', temp:18, type:'cloudy' },
    { key:'night',   temp:12, type:'night-cloudy' },
  ];
  function weatherIconHTML(type){
    if (type === 'sunny') return `<div class="wicon sunny"><div class="w-sun"></div></div>`;
    if (type === 'cloudy') return `<div class="wicon cloudy"><div class="w-cloud"></div></div>`;
    if (type === 'partly') return `<div class="wicon partly"><div class="w-sun"></div><div class="w-cloud"></div></div>`;
    if (type === 'night') return `<div class="wicon night"><div class="w-moon"></div></div>`;
    if (type === 'night-cloudy') return `<div class="wicon night-cloudy"><div class="w-moon"></div><div class="w-cloud"></div></div>`;
    return '';
  }
  const strip = document.getElementById('weatherStrip');
  function renderWeatherStrip(){
    const s = STRINGS[LANG];
    strip.innerHTML = '';
    forecast.forEach(f => {
      const slot = document.createElement('div');
      slot.className = 'weather-slot neu-raised-sm';
      slot.innerHTML = `
        <div class="weather-slot-time">${s.time[f.key]}</div>
        ${weatherIconHTML(f.type)}
        <div class="weather-slot-temp">${f.temp}°</div>
      `;
      strip.appendChild(slot);
    });
  }

  /* ===================== ЗАСТОСУВАННЯ МОВИ (UA / EN) ===================== */
  function setLanguage(lang){
    LANG = lang;
    const s = STRINGS[lang];
    html.setAttribute('lang', lang);
    langLabel.textContent = lang === 'uk' ? 'UA' : 'EN';

    document.getElementById('brandSub').textContent = s.brandSub;
    document.getElementById('profileName').textContent = s.profileName;
    document.getElementById('profileStatusText').textContent = s.profileStatus;
    document.getElementById('pingLabel').textContent = `12 ${s.pingUnit}`;
    document.getElementById('navRoomsLabel').textContent = s.navRooms;
    document.getElementById('sidebarFoot').innerHTML = s.devicesOnline(18);
    document.getElementById('climateTitle').textContent = s.climateTitle;
    document.getElementById('dialLabelText').textContent = s.dialLabel;
    document.getElementById('modeGroupLabel').textContent = s.modeGroupLabel;
    document.getElementById('modeEcoLabel').textContent = s.modeEco;
    document.getElementById('modeComfortLabel').textContent = s.modeComfort;
    document.getElementById('modeNightLabel').textContent = s.modeNight;
    document.getElementById('rangeQuickLabel').textContent = s.rangeLabel;
    document.getElementById('lightingTitle').textContent = s.lightingTitle;
    document.getElementById('weatherTitle').textContent = s.weatherTitle;
    document.getElementById('weatherUpdated').textContent = s.weatherUpdated;
    document.getElementById('weatherDesc').textContent = s.weatherDesc;
    document.getElementById('weatherRange').textContent = s.weatherRange;

    document.getElementById('closeSidebar').setAttribute('aria-label', s.closeMenu);
    document.getElementById('openSidebar').setAttribute('aria-label', s.openMenu);
    document.getElementById('themeToggle').setAttribute('aria-label', s.toggleTheme);
    document.getElementById('notifBtn').setAttribute('aria-label', s.notifications);
    langToggle.setAttribute('aria-label', s.changeLanguage);

    tickClock();
    renderRoomTabs();
    document.getElementById('climateRoomLabel').textContent = ROOM_NAMES[currentRoom][lang];
    renderClimate();
    renderLightingGrid();
    updateLightsSummary();
    renderWeatherStrip();
  }

  setLanguage('uk');

})();