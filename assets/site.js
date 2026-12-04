
    // БАЗА ДАННЫХ ДИВИЗИОНОВ
    const {divisions:divisionData,tracks:earthTracksData} = window.MOTO_DATA;
    const config = window.MOTO_CONFIG || {};
    const initialRoute = document.documentElement.dataset.route || 'custom';
    const siteBase = new URL('.',document.baseURI);
    let baseTag = document.querySelector('base');
    if(!baseTag){baseTag=document.createElement('base');document.head.prepend(baseTag)}
    baseTag.href=siteBase.href;
    const staticHosting = config.staticDemo===true || location.hostname.endsWith('.github.io') || new URLSearchParams(location.search).has('demo');
    let currentDiv = 'custom';
    let divisionInitialized = false;
    const divisionState = new Map();
    let calculatedTotal = 0, totalAnimation = 0;
    let activeView = 'workshop', previousFocus = null;
    const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollMode = () => reducedMotion() ? 'instant' : 'smooth';
    let aiRequestVersion = 0;
    let leadEnabled = false;
    let aiOnline = false;
    let currentMult = 1.2;
    let selectedSubclassName = 'Круизер / Софтейл';
    let earthMap = null;
    let activeTrackMarker = null;
    let activeTrackIndex = 0;
    const navDefinitions={
      custom:{title:'Тяжёлый кастом',top:'workshopTop',items:[['workshopTop','Главная раздела'],['servicesSec','Услуги мастерской'],['aiSec','ИИ-инженер'],['projectsSec','Проекты до/после'],['calcSec','Калькулятор стоимости']],action:['calcSec','Записаться на ремонт']},
      cross:{title:'Кросс и эндуро',top:'workshopTop',items:[['workshopTop','Главная раздела'],['servicesSec','Услуги мастерской'],['aiSec','ИИ-инженер'],['projectsSec','Выполненные проекты'],['calcSec','Калькулятор стоимости']],action:['calcSec','Записаться на обслуживание']},
      import:{title:'Аукционы',top:'importSec',items:[['importSec','Главная раздела'],['importCountries','География поставок'],['importTypes','Категории мотоциклов'],['importSteps','Этапы работы'],['importRebuild','Восстановление и кастомизация'],['importRequest','Заявка на подбор'],['importFaq','Частые вопросы']],action:['importRequest','Подобрать мотоцикл']},
      federation:{title:'Федерация',top:'federationAbout',items:[['federationAbout','О Федерации / начало'],['federationAtlas','Спутниковый атлас трасс'],['trackTelemetryCard','Информация о трассах'],['federationRules','Классы и техкомиссия']],action:['federationAtlas','Открыть атлас трасс']}
    };
    const navPaths={custom:'',cross:'cross-enduro/',import:'import/',federation:'federation/'};
    const scrollPositions=new Map();
    let navFrame=0, navigationPending=false, navGeneration=0, lastRouteHref='', activeMenuId='', scrollSaveTimer=0;
    const entryPositions=new Map();let entryCounter=0;
    const newEntryId=()=>Date.now().toString(36)+'-'+(++entryCounter).toString(36);
    if(!history.state?.motoEntry)history.replaceState({...history.state,motoEntry:newEntryId()},'',location.href);
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    function currentTheme(){return activeView==='workshop'?currentDiv:activeView}
    function currentNavigation(){return navDefinitions[currentTheme()]}
    function availableNavItems(theme=currentTheme()){return navDefinitions[theme].items.filter(([id])=>id!=='aiSec'||config.aiMode!=='off')}
    function navUrl(theme,id){
      const url=new URL(navPaths[theme],siteBase);url.search=location.search;
      if(id&&id!==navDefinitions[theme].top)url.hash=id;
      return url;
    }
    function rememberPosition(defer=false){
      if(navigationPending)return;
      const y=window.scrollY, href=location.href, entry=history.state?.motoEntry;
      scrollPositions.set(currentTheme(),y);
      if(href!==lastRouteHref||!entry)return;
      entryPositions.set(entry,y);
      clearTimeout(scrollSaveTimer);
      const save=()=>{
        if(location.href===href&&history.state?.motoEntry===entry&&history.state.motoScroll!==y)history.replaceState({...history.state,motoScroll:y},'',href);
      };
      if(defer)scrollSaveTimer=setTimeout(save,300);else save();
    }
    function pushNavigation(url){
      clearTimeout(scrollSaveTimer);
      if(url.href!==location.href)history.pushState({motoEntry:newEntryId()},'',url.href);
      lastRouteHref=location.href;
    }
    function renderContextMenu(){
      const nav=currentNavigation(), theme=currentTheme();
      document.getElementById('drawerTitle').textContent=nav.title.toUpperCase();
      const items=availableNavItems();
      document.querySelectorAll('#drawerLinks [data-menu-theme]').forEach(group=>{
        const active=group.dataset.menuTheme===theme;
        group.hidden=!active;
        if(!active)return;
        group.querySelectorAll('a[data-target]').forEach(link=>{
          const index=items.findIndex(([id])=>id===link.dataset.target);
          link.hidden=index<0;
          if(index>=0){
            link.href=navUrl(theme,link.dataset.target).href;
            link.firstElementChild.textContent=String(index+1).padStart(2,'0')+'. '+items[index][1];
          }
        });
      });
      const action=document.getElementById('drawerAction');
      action.textContent=nav.action[1];action.href=navUrl(theme,nav.action[0]).href;
      activeMenuId='';updateScrollUI();
    }
    document.getElementById('drawerLinks').addEventListener('click',event=>{
      const link=event.target.closest('a[data-target]');
      if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      if(link.closest('[data-menu-theme]').dataset.menuTheme!==currentTheme())return;
      event.preventDefault();goCurrentSection(link.dataset.target);
    });
    document.getElementById('drawerAction').addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();activateDrawerAction();
    });
    function activateDrawerAction(){goCurrentSection(currentNavigation().action[0])}
    function headerOffset(){const header=document.querySelector('header');return getComputedStyle(header).position==='sticky'?header.getBoundingClientRect().height+12:12}
    function updateScrollUI(){
      const y=window.scrollY, max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
      const header=document.querySelector('header');
      if(!navigationPending){if(y>240)header.classList.add('nav-compact');else if(y<90)header.classList.remove('nav-compact')}
      document.documentElement.style.setProperty('--nav-offset',headerOffset()+'px');
      document.getElementById('readingProgress').style.width=(max>0?Math.min(100,y/max*100):0)+'%';
      const items=availableNavItems();let current=items[0][0];
      const threshold=headerOffset()+Math.min(100,window.innerHeight*.15);
      for(const [id] of items){const el=document.getElementById(id);if(el?.getClientRects().length&&el.getBoundingClientRect().top<=threshold)current=id}
      if(current!==activeMenuId){activeMenuId=current;document.querySelectorAll('#drawerLinks a').forEach(link=>{const on=link.dataset.target===current&&link.closest('[data-menu-theme]').dataset.menuTheme===currentTheme()&&!link.hidden;link.classList.toggle('current',on);if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}
      const top=document.getElementById('backToTop');
      const focused=document.activeElement;
      const editing=focused?.matches('input,textarea,select')&&!['range','checkbox','radio'].includes(focused.type);
      const candidate={left:window.innerWidth-72,right:window.innerWidth,bottom:window.innerHeight-12,top:window.innerHeight-80};
      const collision=[...document.querySelectorAll('#earthMap,#importRequest,#calcSec input,#calcSec button,#calcSec .service-check-row,#calcSec .subclass-item')].some(el=>{if(!el.getClientRects().length)return false;const r=el.getBoundingClientRect();return r.left<candidate.right&&r.right>candidate.left&&r.top<candidate.bottom&&r.bottom>candidate.top});
      top.hidden=y<Math.min(600,window.innerHeight*.8)||editing||collision||document.body.classList.contains('drawer-open');
    }
    function scheduleScrollUI(){
      if(navFrame)return;
      navFrame=requestAnimationFrame(()=>{navFrame=0;updateScrollUI();rememberPosition(true)});
    }
    function finishNavigation(id,position,focus=false){
      const generation=++navGeneration;navigationPending=true;
      requestAnimationFrame(()=>{
        if(generation!==navGeneration)return;
        const header=document.querySelector('header');
        const target=document.getElementById(id);
        const atTop=id===currentNavigation().top;
        const willScroll=Number.isFinite(position)?position>240:!atTop;
        header.classList.toggle('nav-compact',willScroll);
        document.documentElement.style.setProperty('--nav-offset',headerOffset()+'px');
        let y=Number.isFinite(position)?position:atTop?0:target?window.scrollY+target.getBoundingClientRect().top-headerOffset():0;
        window.scrollTo({top:Math.max(0,y),behavior:'instant'});
        if(focus&&target){target.tabIndex=-1;target.focus({preventScroll:true})}
        navigationPending=false;updateScrollUI();rememberPosition();
      });
    }
    function goCurrentSection(id){
      if(!availableNavItems().some(([key])=>key===id))return;
      rememberPosition();toggleMenu(false);
      pushNavigation(navUrl(currentTheme(),id));
      finishNavigation(id,undefined,true);
    }
    function navigateTheme(theme,{restore=true}={}){
      if(!navDefinitions[theme])return;
      const same=theme===currentTheme();
      rememberPosition();toggleMenu(false);
      if(theme==='custom'||theme==='cross'){if(theme!==currentDiv||!divisionInitialized)switchDivision(theme);setView('workshop')}
      else setView(theme);
      pushNavigation(navUrl(theme));
      finishNavigation(navDefinitions[theme].top,restore&&!same?scrollPositions.get(theme):0);
    }
    window.addEventListener('scroll',scheduleScrollUI,{passive:true});
    window.addEventListener('resize',scheduleScrollUI);
    document.addEventListener('focusin',scheduleScrollUI);
    document.addEventListener('focusout',scheduleScrollUI);
    document.getElementById('backToTop').addEventListener('click',()=>{
      rememberPosition();pushNavigation(navUrl(currentTheme()));
      const generation=++navGeneration;navigationPending=true;
      window.scrollTo({top:0,behavior:scrollMode()});
      const settle=()=>{if(generation!==navGeneration||!navigationPending)return;if(window.scrollY>2){requestAnimationFrame(settle);return}navigationPending=false;document.querySelector('header').classList.remove('nav-compact');updateScrollUI();rememberPosition()};
      requestAnimationFrame(settle);
      setTimeout(()=>{if(generation===navGeneration&&navigationPending){navigationPending=false;updateScrollUI();rememberPosition()}},1200);
    });

    // Управление меню-бургером
    function toggleMenu(open) {
      const d=document.getElementById('mobileDrawer'), trigger=document.querySelector('.burger-btn');
      if(open&&!d.classList.contains('open')){previousFocus=document.activeElement;renderContextMenu()}
      d.classList.toggle('open',open);document.getElementById('drawerBackdrop').classList.toggle('open',open);
      d.inert=!open;d.setAttribute('aria-hidden',String(!open));trigger.setAttribute('aria-expanded',String(open));
      const background=[document.querySelector('header'),document.getElementById('workshopPage'),document.getElementById('motoImportPage'),document.getElementById('federationPage'),document.querySelector('footer'),document.getElementById('backToTop')].filter(Boolean);
      background.forEach(el=>{el.inert=open});
      if(open){document.body.classList.add('drawer-open');d.querySelector('button').focus()}
      else{document.body.classList.remove('drawer-open');if(previousFocus&&document.activeElement===document.body)previousFocus.focus();else if(d.contains(document.activeElement))previousFocus?.focus()}
      scheduleScrollUI();
    }
    function navigateDivision(div){navigateTheme(div)}
    function routeFromPath(){const p=location.pathname.slice(siteBase.pathname.length).replace(/index\.html$/,'').replace(/\/$/,'');return p==='import'?'import':p==='federation'?'federation':p==='cross-enduro'?'cross':'custom'}
    let mapLibraryPromise;
    function ensureMapLibrary(){
      if(window.L)return Promise.resolve();
      if(mapLibraryPromise)return mapLibraryPromise;
      mapLibraryPromise=new Promise(resolve=>{
        const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(link);
        const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        let timer=setTimeout(()=>{mapLibraryPromise=null;resolve()},5000);
        script.onload=()=>{clearTimeout(timer);resolve()};script.onerror=()=>{clearTimeout(timer);mapLibraryPromise=null;resolve()};document.head.append(script);
      });return mapLibraryPromise;
    }
    function updateTheme(theme){
      const body=document.body;
      for(const mode of ['custom','cross','import','federation']) body.classList.toggle('mode-'+mode,mode===theme);
      body.dataset.theme=theme;
      document.querySelectorAll('#modeToggleBar [data-theme]').forEach(tab=>{
        const active=tab.dataset.theme===theme;
        tab.classList.toggle('active',active);
        if(active)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
      });
    }
    function setView(view){
      const previous=activeView;activeView=view;
      updateTheme(view==='workshop'?currentDiv:view);
      if(previous!==view){
        document.body.classList.remove('theme-flash');
        void document.body.offsetWidth;
        document.body.classList.add('theme-flash');
      }document.getElementById('workshopPage').classList.toggle('hidden',view!=='workshop');
      document.getElementById('federationPage').classList.toggle('active',view==='federation');
      document.getElementById('motoImportPage').hidden=view!=='import';
      document.getElementById('modeToggleBar').style.display='grid';
      document.title=view==='import'?'Мотоциклы под заказ — Мото-Альянс Кубань':view==='federation'?'Мотоспорт Кубани — Мото-Альянс Кубань':currentDiv==='cross'?'Кросс и эндуро — Мото-Альянс Кубань':'Мото-Альянс Кубань — мотомастерская';
      const root=document.getElementById(view==='workshop'?'workshopPage':view==='import'?'motoImportPage':'federationPage');
      root.querySelectorAll('.reveal-up').forEach(e=>e.classList.add('revealed'));
      renderContextMenu();
      if(view==='federation')zoomToTrack(activeTrackIndex);
      else if(trackMapPanel.classList.contains('track-expanded'))setTrackExpanded(false);
    }
    function showWorkshopView(){navigateTheme('custom',{restore:false})}
    function showFederationView(){navigateTheme('federation')}
    function goWorkshopSection(id){
      if(config.aiMode==='off'&&id==='aiSec')id='servicesSec';
      if(activeView!=='workshop'){rememberPosition();toggleMenu(false);setView('workshop')}
      goCurrentSection(id);
    }
    document.addEventListener('keydown',e=>{
      const d=document.getElementById('mobileDrawer');if(!d.classList.contains('open'))return;
      if(e.key==='Escape'){e.preventDefault();toggleMenu(false);return}
      if(e.key==='Tab'){const items=[...d.querySelectorAll('a[href],button:not([disabled])')].filter(x=>x.getClientRects().length);const f=items[0],l=items.at(-1);if(e.shiftKey&&document.activeElement===f){e.preventDefault();l?.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f?.focus()}}
    });

    // Инициализация Спутниковой карты Esri с защитой от сбоя сети
    function trackHasLocation(track){return !!track&&Number.isFinite(track.lat)&&Number.isFinite(track.lng)}
    let trackLabelsLayer=null,trackImageryLayer=null,trackGeometryLayer=null,trackLabelsEnabled=false;
    const trackMapPanel=document.getElementById('trackMapPanel');
    function mapMessage(message){document.getElementById('trackMapStatus').textContent=message}
    function verifiedGeometry(track){
      // Geometry is accepted only with explicit source metadata and independently verified coordinates.
      return track?.geometryVerified===true&&typeof track.geometrySource==='string'&&Array.isArray(track.geometry)&&track.geometry.length>=2&&track.geometry.every(p=>Array.isArray(p)&&p.length===2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=90&&Math.abs(p[1])<=180)?track.geometry:null;
    }
    function clearTrackGeometry(){
      if(earthMap&&trackGeometryLayer){earthMap.removeLayer(trackGeometryLayer);trackGeometryLayer=null}
      if(earthMap&&activeTrackMarker){earthMap.removeLayer(activeTrackMarker);activeTrackMarker=null}
    }
    function focusTrack(){
      const track=earthTracksData[activeTrackIndex];
      if(!earthMap||!trackHasLocation(track))return;
      earthMap.invalidateSize();
      clearTrackGeometry();
      const geometry=verifiedGeometry(track);
      if(geometry){
        trackGeometryLayer=L.polyline(geometry,{color:'#f0be5d',weight:4,opacity:.95}).addTo(earthMap);
        earthMap.fitBounds(trackGeometryLayer.getBounds(),{padding:[24,24],maxZoom:19,animate:!reducedMotion()});
      }else{
        earthMap.setView([track.lat,track.lng],track.zoom||16,{animate:false});
        activeTrackMarker=L.circleMarker([track.lat,track.lng],{radius:4,color:'#f0be5d',fillOpacity:.65,weight:2}).addTo(earthMap).bindTooltip(track.pointType||'Точка из источника');
      }
    }
    function initEarthMapIfNeeded(){
      if(activeView!=='federation')return;
      const track=earthTracksData[activeTrackIndex];
      if(!trackHasLocation(track)){zoomToTrack(activeTrackIndex);return}
      if(typeof L==='undefined'){
        mapMessage('Спутниковый слой недоступен. Можно открыть подтверждённую точку в Яндекс Картах.');
        return;
      }
      if(!earthMap){
        earthMap=L.map('earthMap',{zoomControl:true,attributionControl:true,scrollWheelZoom:false,maxZoom:20}).setView([track.lat,track.lng],track.zoom||16);
        // Keep attribution to Leaflet and imagery providers, with a neutral text-only prefix.
        earthMap.attributionControl.setPrefix('<a href="https://leafletjs.com/" title="Leaflet" target="_blank" rel="noopener noreferrer">Leaflet</a>');
        trackImageryLayer=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:19,maxZoom:20,attribution:'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community'}).addTo(earthMap);
        trackImageryLayer.on('tileerror',()=>{if(trackHasLocation(earthTracksData[activeTrackIndex]))mapMessage('Часть спутниковых снимков недоступна. Откройте Яндекс Карты.')});
        trackImageryLayer.on('load',()=>{if(trackHasLocation(earthTracksData[activeTrackIndex]))mapMessage('Архивный спутниковый слой Esri • дата съёмки не установлена. '+(verifiedGeometry(earthTracksData[activeTrackIndex])?'Контур из проверенного источника.':'Границы трассы или полный маршрут не подтверждены.'))});
        trackLabelsLayer=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:19,maxZoom:20,attribution:'Labels © Esri and contributors'});
        if(trackLabelsEnabled)trackLabelsLayer.addTo(earthMap);
      }
      focusTrack();
    }
    function zoomToTrack(idx){
      const track=earthTracksData[idx];if(!track)return;
      activeTrackIndex=idx;
      document.querySelectorAll('.track-pill-btn').forEach((b,i)=>{b.classList.toggle('active',i===idx);b.setAttribute('aria-pressed',String(i===idx))});
      for(const [id,key] of [['earthHudLabel','hud'],['trackNameOut','name'],['trackDescOut','desc'],['trackKindOut','kind'],['trackLevelOut','level'],['trackBikeOut','bikeType'],['trackPrepOut','prep'],['trackEvidenceStatus','status']])document.getElementById(id).textContent=track[key];
      const verified=trackHasLocation(track),earthLink=document.getElementById('yandexMapsLink');
      document.getElementById('trackCoordsOut').textContent=verified?(track.pointType||'Точка из источника')+': '+track.lat.toFixed(6)+', '+track.lng.toFixed(6):'Координаты уточняются';
      earthLink.hidden=!verified;if(verified)earthLink.href=track.yandexUrl;else earthLink.removeAttribute('href');
      document.getElementById('trackSources').replaceChildren(...track.sources.map(source=>{const a=document.createElement('a');a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=source.label+' ↗';return a}));
      document.getElementById('earthMap').hidden=!verified;
      document.getElementById('trackMapControls').hidden=!verified;
      const placeholder=document.getElementById('trackMapUnavailable');
      placeholder.hidden=verified;placeholder.textContent=verified?'':track.status+'. Чтобы не показывать чужую территорию, спутниковая карта для этого объекта пока отключена.';
      if(!verified){clearTrackGeometry();if(trackMapPanel.classList.contains('track-expanded'))setTrackExpanded(false);mapMessage('Для отображения нужны подтверждённые координаты или геопривязанный GPS-трек.');return}
      mapMessage('Архивный спутниковый слой Esri • границы трассы или полный маршрут не подтверждены.');
      if(activeView==='federation'){if(earthMap)requestAnimationFrame(focusTrack);else ensureMapLibrary().then(initEarthMapIfNeeded)}
    }
    document.getElementById('trackReset').addEventListener('click',focusTrack);
    document.getElementById('trackLabels').addEventListener('click',()=>{
      trackLabelsEnabled=!trackLabelsEnabled;
      if(earthMap&&trackLabelsLayer){if(trackLabelsEnabled)trackLabelsLayer.addTo(earthMap);else earthMap.removeLayer(trackLabelsLayer)}
      const btn=document.getElementById('trackLabels');btn.setAttribute('aria-pressed',String(trackLabelsEnabled));btn.textContent='Названия: '+(trackLabelsEnabled?'вкл.':'выкл.');
    });
    function setTrackExpanded(expanded){
      trackMapPanel.classList.toggle('track-expanded',expanded);
      document.body.classList.toggle('track-map-open',expanded);
      const btn=document.getElementById('trackFull');btn.textContent=expanded?'Свернуть карту':'На весь экран';btn.setAttribute('aria-expanded',String(expanded));
      requestAnimationFrame(()=>earthMap?.invalidateSize());
      if(expanded)btn.focus({preventScroll:true});
    }
    document.getElementById('trackFull').addEventListener('click',()=>setTrackExpanded(!trackMapPanel.classList.contains('track-expanded')));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&trackMapPanel.classList.contains('track-expanded'))setTrackExpanded(false)});
    
    // Переключение режимов (Кастом / Кросс) с неоновым импульсом и шкалами
    function switchDivision(div) {
      if (!divisionData[div]) return;
      if (divisionInitialized) {
        divisionState.set(currentDiv, {subclass:selectedSubclassName, selected:[...document.querySelectorAll('.service-check-row.checked')].map(e=>e.dataset.serviceId),model:document.getElementById('clientBikeModel').value,phone:document.getElementById('clientPhone').value,consent:document.getElementById('calcConsent').checked});
      }
      currentDiv = div;
      divisionInitialized = true;
      aiRequestVersion++;
      // Неоновый визуальный импульс
      document.body.classList.remove('theme-flash');
      void document.body.offsetWidth; // trigger reflow
      document.body.classList.add('theme-flash');

      if(activeView==='workshop')updateTheme(div);

      const data = divisionData[div];

      document.getElementById('heroBadge').innerText = data.badge;
      document.getElementById('heroTitle').innerHTML = data.heroTitle;
      document.getElementById('heroLead').innerText = data.heroLead;
      document.getElementById('heroStandImg').src = data.heroImg;
      document.getElementById('heroStandTag').innerText = data.heroTag;
      document.getElementById('heroSpecL1').innerText = data.spec1[0];
      document.getElementById('heroSpecV1').innerText = data.spec1[1];
      document.getElementById('heroSpecL2').innerText = data.spec2[0];
      document.getElementById('heroSpecV2').innerText = data.spec2[1];
      document.getElementById('heroSpecL3').innerText = data.spec3[0];
      document.getElementById('heroSpecV3').innerText = data.spec3[1];

      // Обновление полосок прогресса телеметрии в Hero стенде
      const m1 = document.getElementById('heroSpecMeter1');
      const m2 = document.getElementById('heroSpecMeter2');
      const m3 = document.getElementById('heroSpecMeter3');
      if (m1 && m2 && m3) {
        if (div === 'custom') {
          m1.style.width = '88%';
          m2.style.width = '100%';
          m3.style.width = '95%';
        } else {
          m1.style.width = '96%';
          m2.style.width = '92%';
          m3.style.width = '100%';
        }
      }

      document.getElementById('servKicker').innerText = data.servKicker;
      document.getElementById('servTitle').innerHTML = data.servTitle;
      renderServices(data.services);

      // Инициализируем выбранный режим (дефектовка, тюнинг или ТО) с актуальными пунктами
      const modeIdx = currentAiModeKey === 'defect' ? 1 : (currentAiModeKey === 'tuning' ? 2 : 3);
      selectAiMode(modeIdx);

      document.getElementById('projectsTitle').innerHTML = data.projectsTitle;
      renderProjects(data.projects);

      document.getElementById('calcTitle').innerHTML = data.calcTitle;
      document.getElementById('calcStep1Title').innerText = data.step1Title;
      renderSubclasses(data.subclasses);
      renderCalcServices(data.calcServices);
      const draft=divisionState.get(div);
      document.getElementById('clientBikeModel').value=draft?.model||'';
      document.getElementById('clientPhone').value=draft?.phone||'';
      document.getElementById('calcConsent').checked=draft?.consent||false;
      document.getElementById('calcFeedback').textContent='';
      recalc();
      if(activeView==='workshop')updateTheme(div);
    }

    function renderServices(list) {
      const c = document.getElementById('servicesGrid');
      c.innerHTML = '';
      list.forEach((item,groupIndex) => {
        const div = document.createElement('article');
        div.className = 'chamfer-box service-card';
        div.innerHTML = `
          <div>
            <div class="sc-num">${item.num}</div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <ul class="sc-list">
              ${item.list.map(l => `<li><span>${l[0]}</span><span>${l[1]}</span></li>`).join('')}
            </ul>
          </div>
          <button class="action-btn btn-outline" style="width:100%;font-size:12px;padding:9px;" onclick="focusServiceGroup(${groupIndex})">
            В калькулятор сметы ❯
          </button>
        `;
        c.appendChild(div);
      });
      observeNewElements('#servicesGrid', '.service-card');
    }

    function focusServiceGroup(index){
      const ids=new Set(divisionData[currentDiv].services[index]?.calcIds||[]);
      document.querySelectorAll('.service-check-row').forEach(e=>e.classList.toggle('related-service',ids.has(e.dataset.serviceId)));
      document.getElementById('calcFeedback').textContent=ids.size?'Выберите нужные работы из выделенной группы. Остальные позиции доступны ниже.':'Для этой группы уточните список работ.';
      goWorkshopSection('calcSec');
    }

    function renderAiChips(chips) {
      const c = document.getElementById('aiChipContainer');
      c.innerHTML = '';
      chips.forEach((ch, idx) => {
        const btn = document.createElement('button');
        btn.className = 'symptom-item' + (idx === 0 ? ' active' : '');
        btn.innerHTML = `<span>● ${ch.text}</span><span style="color:var(--gold);">❯</span>`;
        btn.onclick = () => {
          c.querySelectorAll('.symptom-item').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (isStaticDemo) {
            document.getElementById('aiCustomInput').value = ch.text;
            runScriptedAnalysis(ch.text, ch);
          } else {
            document.getElementById('aiCustomInput').value = ch.text;
            runAiAnalysis();
          }
        };
        c.appendChild(btn);
      });
    }

    // Установка результатов ИИ-диагностики с эффектом сканирования CAN-bus
    let aiResultTimer = null;
    function setAiResult(code, riskClass, riskText, title, desc, srv, time, price, immediate = false) {
      clearTimeout(aiResultTimer);
      const overlay = document.getElementById('aiScanOverlay');
      const applyData = () => {
        document.getElementById('aiResCode').innerText = `ТЕХКАРТА: ${code}`;
        const riskEl = document.getElementById('aiResRisk');
        riskEl.className = `risk-tag ${riskClass}`;
        riskEl.innerText = riskText;
        document.getElementById('aiResTitle').innerText = title;
        document.getElementById('aiResDesc').innerText = desc;
        document.getElementById('aiResService').innerText = srv;
        document.getElementById('aiResTime').innerText = time;
        document.getElementById('aiResPrice').innerText = price;
      };

      if (!immediate && overlay) {
        overlay.classList.add('scanning');
        aiResultTimer = setTimeout(() => {
          applyData();
          overlay.classList.remove('scanning');
        }, 260);
      } else {
        applyData();
      }
    }

        let currentAiModeKey = 'defect';

    function selectAiMode(mode) {
      aiRequestVersion++; document.getElementById('aiScanOverlay').classList.remove('scanning');
      if (isStaticDemo) cancelDemoAnalysis();
      document.querySelectorAll('.ai-mode-btn').forEach((t, i) => t.classList.toggle('active', i === mode - 1));
      const modeKeys = ['defect', 'tuning', 'maintenance'];
      currentAiModeKey = modeKeys[mode - 1];

      const divData = divisionData[currentDiv];
      if (!divData || !divData.aiModes) return;
      const modeData = divData.aiModes[currentAiModeKey];

      // 1. Обновляем заголовок над кнопками симптомов/программ
      const subTitle = document.getElementById('aiChipsSubtitle');
      if (subTitle && modeData) {
        subTitle.innerText = modeData.title;
      }

      // 2. ДИНАМИЧЕСКИ ПЕРЕСТРАИВАЕМ ПУНКТЫ-КНОПКИ ДЛЯ ВЫБРАННОГО РЕЖИМА!
      if (modeData && modeData.chips) {
        renderAiChips(modeData.chips);
        // 3. Выбираем первый пункт и отображаем карточку
        const first = modeData.chips[0];
        if (first && isStaticDemo) {
          setAiResult(first.code, first.risk, first.riskTxt, first.title, first.desc, first.srv, first.time, first.price);
        } else {
          setAiResult('#READY','risk-yellow','Предварительная консультация','Выберите симптом или опишите задачу','Ответ не заменяет осмотр и измерения специалистом.','Индивидуальный расчёт','Уточняется','Уточняется',true);
        }
      }
    }

    const isStaticDemo = config.aiMode!=='online' || staticHosting;
    let demoTimers = [];
    let demoRun = 0;

    function cancelDemoAnalysis() {
      demoRun += 1;
      demoTimers.forEach(clearTimeout);
      demoTimers = [];
      clearTimeout(aiResultTimer);
      document.getElementById('aiScanOverlay').classList.remove('scanning');
      document.getElementById('aiResultCard').setAttribute('aria-busy', 'false');
      document.getElementById('aiCustomInput').disabled = false;
      const button = document.querySelector('[onclick="runAiAnalysis()"]');
      button.disabled = false;
      button.textContent = 'Разобрать';
      const status = document.getElementById('aiDemoProgress');
      if (status) status.textContent = '';
      if (isStaticDemo) document.getElementById('aiModelBadge').textContent = 'AI-инженер · Демо';
    }

    function chooseDemoScenario(query) {
      const pool = divisionData[currentDiv].aiModes[currentAiModeKey].chips;
      const normalize = value => value.toLowerCase().replace(/ё/g, 'е');
      const q = normalize(query);
      const groups = [
        /стук|цок|грем|шум|грм|клапан|натяж|гидрокомпенс/,
        /сцепл|буксу|выжим|рывк|передач|коробк/,
        /выхлоп|глушител|стрел|хлоп|впуск|смесь/,
        /вибрац|поднож|опор|сайлент/,
        /вилк|аморт|подвес|перья|сальник|пробо/,
        /масл|теч|смаз|фильтр/,
        /тормоз|колод|диск|суппорт/,
        /завод|стартер|зажиган|свеч|аккумулятор/,
        /stage|стейдж|вал|тяга|мощност|прошив|тюнинг/,
        /колес|колес|маятник|каток|рама/,
        /bore|порш|расточ|объем|цилиндр/,
        /то\b|обслуж|регламент|сезон|моточас/
      ];
      const words = q.match(/[а-яa-z0-9]{4,}/g) || [];
      let best = null, bestScore = 0;
      pool.forEach(item => {
        const label = normalize(item.text + ' ' + item.title + ' ' + item.srv);
        let score = groups.reduce((sum, group) => sum + (group.test(q) && group.test(label) ? 4 : 0), 0);
        words.forEach(word => { if (label.includes(word.slice(0, 5))) score += 1; });
        if (score > bestScore) { best = item; bestScore = score; }
      });
      return best || {
        code: '#DEMO-PLAN', risk: 'risk-yellow', riskTxt: 'Уточнить на осмотре',
        title: currentAiModeKey === 'tuning' ? 'План подбора доработок' : currentAiModeKey === 'maintenance' ? 'План обслуживания техники' : 'План первичной диагностики',
        desc: currentDiv === 'cross'
          ? 'Уточнить модель и моточасы, условия появления симптома и историю обслуживания. Начать с осмотра, затем проверить соответствующий узел на стенде.'
          : 'Уточнить модель V-Twin, пробег и установленные доработки. Зафиксировать условия появления симптома и составить перечень измерений для механика.',
        srv: 'Осмотр и согласование работ', time: 'После уточнения задачи', price: 'После осмотра'
      };
    }

    function runScriptedAnalysis(query, preset) {
      cancelDemoAnalysis();
      const run = demoRun;
      const result = preset || chooseDemoScenario(query);
      const overlay = document.getElementById('aiScanOverlay');
      const scanLabel = overlay.querySelector('div');
      const status = document.getElementById('aiDemoProgress');
      const badge = document.getElementById('aiModelBadge');
      const button = document.querySelector('[onclick="runAiAnalysis()"]');
      document.getElementById('aiCustomInput').disabled = true;
      document.getElementById('aiResultCard').setAttribute('aria-busy', 'true');
      button.disabled = true;
      button.textContent = 'Разбираем…';
      overlay.classList.add('scanning');
      const steps = ['Разбираем описание и тип техники…', 'Подбираем подходящий сценарий…', 'Формируем техкарту и перечень работ…'];
      const interval = matchMedia('(prefers-reduced-motion: reduce)').matches ? 70 : 650;
      const showStep = i => {
        if (run !== demoRun) return;
        scanLabel.textContent = steps[i];
        status.textContent = steps[i];
        badge.textContent = 'Демо · ' + (i + 1) + ' / 3';
      };
      showStep(0);
      [1, 2].forEach(i => demoTimers.push(setTimeout(() => showStep(i), interval * i)));
      demoTimers.push(setTimeout(() => {
        if (run !== demoRun) return;
        setAiResult(result.code, result.risk, result.riskTxt, result.title,
          'Сценарий по запросу «' + query + '».\n\n' + result.desc,
          result.srv, result.time, result.price, true);
        overlay.classList.remove('scanning');
        document.getElementById('aiResultCard').setAttribute('aria-busy', 'false');
        document.getElementById('aiCustomInput').disabled = false;
        button.disabled = false;
        button.textContent = 'Разобрать ещё';
        badge.textContent = 'AI-инженер · Демо';
        status.textContent = 'Демонстрационная карточка готова. Состав работ уточняет специалист.';
        demoTimers = [];
      }, interval * steps.length));
    }

    if (isStaticDemo) {
      const badge = document.getElementById('aiModelBadge');
      badge.textContent = 'AI-инженер · Демо';
      badge.style.color = 'var(--gold)';
      const input = document.getElementById('aiCustomInput');
      input.maxLength = 500;
      input.placeholder = 'Например: стук на горячую или течёт вилка…';
      const note = document.createElement('p');
      note.id = 'aiDemoNote';
      note.textContent = 'Сценарная демонстрация: ответы и цены — примеры, а не результат диагностики.';
      note.style.cssText = 'font-size:12px;line-height:1.6;color:var(--text-muted);margin-top:12px';
      input.setAttribute('aria-describedby', note.id);
      input.parentElement.after(note);
      const progress = document.createElement('p');
      progress.id = 'aiDemoProgress';
      progress.setAttribute('role', 'status');
      progress.setAttribute('aria-live', 'polite');
      progress.style.cssText = 'font-size:13px;line-height:1.6;color:var(--gold);min-height:2.5em;margin-top:8px';
      note.after(progress);
      window.addEventListener('pagehide', cancelDemoAnalysis);
    }

    async function runAiAnalysis(){
      if(config.aiMode==='off')return;
      const input=document.getElementById('aiCustomInput'),q=input.value.trim();
      if(!q||q.length>500){input.focus();return;}
      if(isStaticDemo){runScriptedAnalysis(q);return;}
      const version=++aiRequestVersion;
      if(!aiOnline){setAiResult('#OFFLINE','risk-yellow','Недоступно','ИИ не подключён','Обратитесь к специалисту. Онлайн-анализ пока недоступен.','Индивидуальная консультация','Уточняется','Уточняется',true);return;}
      const overlay=document.getElementById('aiScanOverlay');overlay.classList.add('scanning');
      try{
        const response=await fetch(new URL('api/diagnose',document.baseURI),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:q,division:currentDiv,mode:currentAiModeKey}),signal:AbortSignal.timeout(45000)});
        if(!response.ok)throw Error('AI unavailable');
        const d=await response.json();if(version!==aiRequestVersion)return;
        setAiResult(d.code||'#AI', ['risk-green','risk-yellow','risk-red'].includes(d.riskClass)?d.riskClass:'risk-yellow',d.riskText||'Предварительная консультация',d.title||'Рекомендация',String(d.desc||'')+'\n'+String(d.advice||''),d.service||'Индивидуальный расчёт','После осмотра','После согласования',true);
      }catch(e){if(version===aiRequestVersion)setAiResult('#OFFLINE','risk-yellow','Недоступно','Не удалось получить ответ','Повторите позже или обратитесь к специалисту.','Индивидуальный расчёт','Уточняется','Уточняется',true);}
      finally{if(version===aiRequestVersion)overlay.classList.remove('scanning')}
    }

    // Поддержка нажатия Enter в поле ИИ
    const customInp = document.getElementById('aiCustomInput');
    if (customInp) {
      customInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runAiAnalysis();
      });
    }

    function applyAiToCalc() {
      const service=document.getElementById('aiResService').textContent.trim().toLowerCase();
      const matches=[...document.querySelectorAll('.service-check-row')].filter(e=>e.dataset.name.toLowerCase()===service);
      const status=document.getElementById('calcFeedback');
      if(matches.length===1 && aiOnline){
        matches[0].classList.add('checked');matches[0].setAttribute('aria-pressed','true');recalc();
        status.textContent='Добавлена совпадающая услуга. Проверьте смету.';
      }else{
        status.textContent='Для этой рекомендации нужен индивидуальный расчёт. Выберите работы вручную.';
      }
      goCurrentSection('calcSec');
    }

    // Отрисовка проектов: для флагманского кейса (idx === 0) внедрен интерактивный слайдер «До / После»
    function renderProjects(list) {
      const c = document.getElementById('projectsGrid');
      c.innerHTML = '';
      list.forEach((p, idx) => {
        const plate = document.createElement('article');
        plate.className = 'chamfer-box project-card';

        let visualHtml = '';
        if (idx === 0) {
          // Интерактивный До / После слайдер для флагманского проекта
          visualHtml = `
            <div class="ba-slider-container" id="baContainer_${idx}">
              <img loading="lazy" decoding="async" class="ba-img-after" id="projImg_${idx}" src="${p.photos[0]}" alt="${p.name} - После">
              <img loading="lazy" decoding="async" class="ba-img-before" id="baImgBefore_${idx}" src="${p.photos[1]}" alt="${p.name} - До">
              <div class="ba-divider-line" id="baLine_${idx}"></div>
              <div class="ba-handle" id="baHandle_${idx}">❮❯</div>
              <span class="ba-tag-before" id="baTagBefore_${idx}">ДО // СТОК</span>
              <span class="ba-tag-after" id="baTagAfter_${idx}">ПОСЛЕ // КАСТОМ</span>
            </div>
            <div class="proj-tabs" style="position:static; padding:8px 12px; background:#0b0d14; border-bottom:1px solid var(--border-steel); display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:10px; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em;">← Тяните ползунок →</span>
              <div style="display:flex; gap:4px;">
                <button class="proj-tab-btn active" onclick="swapPhoto(${idx}, 0, this, '${p.photos[0]}')">Слайдер До/После</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 1, this, '${p.photos[1]}')">Сток</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 2, this, '${p.photos[2]}')">Узлы</button>
              </div>
            </div>
          `;
        } else {
          // Классическая галерея с вкладками
          visualHtml = `
            <div class="project-pic-box">
              <img loading="lazy" decoding="async" id="projImg_${idx}" src="${p.photos[0]}" alt="${p.name}">
              <div class="proj-tabs">
                <button class="proj-tab-btn active" onclick="swapPhoto(${idx}, 0, this, '${p.photos[0]}')">Общий</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 1, this, '${p.photos[1]}')">Стапель</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 2, this, '${p.photos[2]}')">Узлы</button>
              </div>
            </div>
          `;
        }

        plate.innerHTML = `
          ${visualHtml}
          <div class="project-body">
            <div>
              <div style="font-family:var(--font-cond); color:var(--primary); font-size:11px; text-transform:uppercase;">${p.cat}</div>
              <h3 style="font-family:var(--font-display); font-size:17px; text-transform:uppercase; margin:4px 0 6px;">${p.name}</h3>
              <p style="font-size:12px; color:var(--text-muted);">${p.desc}</p>
            </div>
            <table class="spec-table">
              ${p.specs.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}
            </table>
            <button class="action-btn btn-primary" style="width:100%; font-size:12px; padding:10px;" onclick="goCurrentSection('calcSec')">
              Рассчитать похожий проект ❯
            </button>
          </div>
        `;
        c.appendChild(plate);

        if (idx === 0) {
          initBeforeAfterSlider(idx);
        }
      });
    }

    // Инициализация сенсорного/мышиного слайдера До / После с обрезкой через clip-path
    function initBeforeAfterSlider(idx) {
      const c=document.getElementById('baContainer_'+idx), before=document.getElementById('baImgBefore_'+idx), line=document.getElementById('baLine_'+idx), handle=document.getElementById('baHandle_'+idx);
      if(!c||!before||!line||!handle)return;
      let value=50, pointer=null;
      handle.tabIndex=0;handle.setAttribute('role','slider');handle.setAttribute('aria-label','Сравнение до и после');handle.setAttribute('aria-valuemin','0');handle.setAttribute('aria-valuemax','100');
      function set(v){value=Math.max(0,Math.min(100,v));before.style.clipPath='inset(0 '+(100-value)+'% 0 0)';line.style.left=value+'%';handle.style.left=value+'%';handle.setAttribute('aria-valuenow',String(Math.round(value)));const l=document.getElementById('baTagBefore_'+idx),r=document.getElementById('baTagAfter_'+idx);if(l)l.style.opacity=value<12?'0':'1';if(r)r.style.opacity=value>88?'0':'1';}
      function move(e){const r=c.getBoundingClientRect();if(r.width&&before.style.display!=='none')set((e.clientX-r.left)/r.width*100)}
      c.addEventListener('pointerdown',e=>{if(before.style.display==='none'||e.button>0)return;pointer=e.pointerId;c.setPointerCapture(pointer);move(e)});
      c.addEventListener('pointermove',e=>{if(pointer===e.pointerId)move(e)});
      for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,()=>{pointer=null});
      handle.addEventListener('keydown',e=>{const values={ArrowLeft:value-5,ArrowDown:value-5,ArrowRight:value+5,ArrowUp:value+5,Home:0,End:100};if(e.key in values){e.preventDefault();set(values[e.key])}});
      set(50);
    }

    function swapPhoto(pIdx, tIdx, btn, url) {
      const img = document.getElementById(`projImg_${pIdx}`);
      const beforeImg = document.getElementById(`baImgBefore_${pIdx}`);
      const line = document.getElementById(`baLine_${pIdx}`);
      const handle = document.getElementById(`baHandle_${pIdx}`);
      const tagBefore = document.getElementById(`baTagBefore_${pIdx}`);
      const tagAfter = document.getElementById(`baTagAfter_${pIdx}`);
      const container = document.getElementById(`baContainer_${pIdx}`);

      if (pIdx === 0 && beforeImg && line && handle) {
        if (tIdx === 0) {
          // Режим слайдера До / После
          if (img) img.src = url;
          beforeImg.style.display = 'block';
          line.style.display = 'block';
          handle.style.display = 'flex';
          if (tagBefore) {
            tagBefore.style.display = 'block';
            tagBefore.style.opacity = '1';
            tagBefore.style.transform = 'translateX(0)';
          }
          if (tagAfter) {
            tagAfter.style.display = 'block';
            tagAfter.style.opacity = '1';
            tagAfter.style.transform = 'translateX(0)';
          }
          if (container) container.style.cursor = 'ew-resize';
        } else {
          // Одиночное фото (Сток или Узлы)
          if (img) img.src = url;
          beforeImg.style.display = 'none';
          line.style.display = 'none';
          handle.style.display = 'none';
          if (tagBefore) tagBefore.style.display = 'none';
          if (tagAfter) tagAfter.style.display = 'none';
          if (container) container.style.cursor = 'default';
        }
      } else {
        if (img) img.src = url;
      }
      btn.parentElement.querySelectorAll('.proj-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function renderSubclasses(subs) {
      const c = document.getElementById('subclassContainer');
      c.innerHTML = '';
      const saved = divisionState.get(currentDiv);
      const chosen = subs.find(x=>x.name===saved?.subclass) || subs[0];
      currentMult = chosen.mult; selectedSubclassName = chosen.name;
      subs.forEach(s => {
        const opt = document.createElement('button');
        opt.type='button'; opt.className='subclass-item'+(s===chosen?' active':'');
        opt.setAttribute('aria-pressed',String(s===chosen));
        opt.innerHTML = `<strong>${s.name}</strong><span style="font-size:11px;color:var(--gold);">Выбрать ❯</span>`;
        opt.onclick=()=>{
          c.querySelectorAll('.subclass-item').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
          opt.classList.add('active');opt.setAttribute('aria-pressed','true');
          currentMult=s.mult;selectedSubclassName=s.name;recalc();
        };
        c.appendChild(opt);
      });
    }
    function renderCalcServices(services) {
      const c=document.getElementById('calcServicesList');c.innerHTML='';
      const selected=new Set(divisionState.get(currentDiv)?.selected||[]);
      services.forEach((srv,idx)=>{
        const item=document.createElement('button');item.type='button';
        item.className='service-check-row'+(selected.has(srv.id)?' checked':'');
        item.dataset.price=srv.price;item.dataset.days=srv.days;item.dataset.name=srv.name;item.dataset.serviceId=srv.id;
        item.setAttribute('aria-pressed',String(selected.has(srv.id)));
        item.innerHTML=`<span>${srv.name}</span><span style="font-family:var(--font-cond);color:var(--gold);font-weight:700;">${srv.price.toLocaleString('ru-RU')} ₽</span>`;
        item.onclick=()=>{item.classList.toggle('checked');item.setAttribute('aria-pressed',String(item.classList.contains('checked')));recalc()};
        c.appendChild(item);
      });
    }

    // Живой счетчик одометра в смете
    let currentTotalValue = 0;
    function animateTotalDisplay(target) {
      const display=document.getElementById('calcTotalDisplay');
      cancelAnimationFrame(totalAnimation);
      calculatedTotal=target;
      const start=currentTotalValue;
      const render=value=>{currentTotalValue=value;display.innerText=value.toLocaleString('ru-RU')+' ₽'};
      if(reducedMotion()||start===target){render(target);return;}
      let started=null;
      function step(ts){
        if(started===null)started=ts;
        const t=Math.min((ts-started)/280,1);
        render(Math.round(start+(target-start)*(1-Math.pow(1-t,3))));
        if(t<1)totalAnimation=requestAnimationFrame(step);
      }
      totalAnimation=requestAnimationFrame(step);
    }

    function recalc() {
      let base = 0;
      let days = 0;
      document.querySelectorAll('.service-check-row.checked').forEach(it => {
        base += parseInt(it.dataset.price, 10);
        days += parseInt(it.dataset.days, 10);
      });
      const total = Math.round(base * currentMult);
      animateTotalDisplay(total);

      document.getElementById('calcDaysDisplay').innerText = days > 0
        ? `Срок в цеху: ~${Math.max(1, days)} раб. дн.`
        : 'Отметьте необходимые позиции в списке';
    }

    // Отправка заявки в Telegram или WhatsApp с валидацией телефона
    function validPhone(value){const t=value.trim(),digits=t.replace(/\D/g,'');return /^\+?[\d\s().-]+$/.test(t)&&digits.length>=10&&digits.length<=15}
    async function submitLead(payload,status,button){
      if(!leadEnabled){status.textContent='Демонстрация: приём заявок ещё не подключён. Ничего не отправлено.';return false}
      if(!document.getElementById(payload.kind==='import'?'importConsent':'calcConsent')?.checked){status.textContent='Подтвердите согласие на обработку контактных данных.';return false}
      button.disabled=true;
      try{
        const res=await fetch(new URL('api/leads',document.baseURI),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,consent:true}),signal:AbortSignal.timeout(15000)});
        if(!res.ok)throw Error('failed');const data=await res.json();if(data.accepted!==true)throw Error('failed');
        status.textContent='Заявка принята. Номер: '+data.id;return true;
      }catch(e){status.textContent='Не удалось подтвердить получение заявки. Повторите позже.';return false}finally{button.disabled=false}
    }
    async function sendOrder(channel){
      const phone=document.getElementById('clientPhone'),model=document.getElementById('clientBikeModel'),status=document.getElementById('calcFeedback');
      const selected=[...document.querySelectorAll('.service-check-row.checked')];
      if(!selected.length){status.textContent='Выберите хотя бы одну услугу.';return}
      if(!model.value.trim()){status.textContent='Укажите марку и модель.';model.focus();return}
      if(!validPhone(phone.value)){status.textContent='Укажите корректный телефон (10–15 цифр).';phone.focus();return}
      const payload={kind:'service',division:currentDiv,subclass:selectedSubclassName,model:model.value.trim(),contact:phone.value.trim(),service_ids:selected.map(e=>e.dataset.serviceId),details:'',estimated_total:calculatedTotal};
      await submitLead(payload,status,document.getElementById('calcSend'));
    }

    // Инициализация при загрузке

    // =========================================================================
    // SCROLL REVEAL OBSERVER (АНИМАЦИЯ ПОДТЯГИВАНИЯ СНИЗУ)
    // =========================================================================
    let scrollObserver = null;

    function initScrollReveal() {
      if ('IntersectionObserver' in window) {
        scrollObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              scrollObserver.unobserve(entry.target);
            }
          });
        }, {
          threshold: 0.08,
          rootMargin: '0px 0px -30px 0px'
        });

        document.querySelectorAll('.reveal-up').forEach(el => {
          const rect = el.getBoundingClientRect();
          // Если элемент уже в зоне видимости первого экрана
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('revealed');
          } else {
            scrollObserver.observe(el);
          }
        });
      } else {
        // Фоллбэк для старых браузеров
        document.querySelectorAll('.reveal-up').forEach(el => el.classList.add('revealed'));
      }
    }

    function observeNewElements(containerSelector, itemSelector) {
      setTimeout(() => {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        const items = container.querySelectorAll(itemSelector);
        items.forEach((item, idx) => {
          item.classList.add('reveal-up');
          item.style.transitionDelay = `${idx * 0.08}s`;
          if (scrollObserver) {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              item.classList.add('revealed');
            } else {
              scrollObserver.observe(item);
            }
          } else {
            item.classList.add('revealed');
          }
        });
      }, 30);
    }



    // MOTO IMPORT: независимая навигация, сравнение и формирование заявки.
    function openMotoImport(){navigateTheme('import')}
    function syncMotoImportRoute(event){
      if(event&&location.href===lastRouteHref)return;
      const hash=location.hash.slice(1);
      let theme=routeFromPath();
      if(hash==='importSec'||hash.startsWith('import'))theme='import';
      else if(hash==='federation'||hash==='federationAbout'||hash==='federationAtlas'||hash==='federationRules'||hash==='trackTelemetryCard')theme='federation';
      else if(['workshop','workshopTop','servicesSec','aiSec','projectsSec','calcSec'].includes(hash)&&!['custom','cross'].includes(theme))theme='custom';
      clearTimeout(scrollSaveTimer);
      if(event&&!navigationPending)scrollPositions.set(currentTheme(),window.scrollY);
      if(!history.state?.motoEntry)history.replaceState({...history.state,motoEntry:newEntryId()},'',location.href);
      toggleMenu(false);
      if(theme==='custom'||theme==='cross'){if(theme!==currentDiv)switchDivision(theme);setView('workshop')}else setView(theme);
      const id=availableNavItems().some(([key])=>key===hash)?hash:hash==='aiSec'&&config.aiMode==='off'?'servicesSec':navDefinitions[theme].top;
      lastRouteHref=location.href;
      const stored=entryPositions.get(history.state?.motoEntry)??history.state?.motoScroll;
      finishNavigation(id,Number.isFinite(stored)?stored:undefined);
    }
    window.addEventListener('hashchange',syncMotoImportRoute);
    window.addEventListener('popstate',syncMotoImportRoute);

    (function initMotoImport() {
      const frame = document.getElementById('importCompare');
      let split=50, pointer=null;
      function setSplit(value){
        split=Math.max(0,Math.min(100,value));
        frame.style.setProperty('--import-split',split+'%');
        frame.setAttribute('aria-valuenow',String(Math.round(split)));
        frame.setAttribute('aria-valuetext','До: '+Math.round(split)+'%, после: '+(100-Math.round(split))+'%');
      }
      function moveSplit(event){
        const rect=frame.getBoundingClientRect();
        if(rect.width>0)setSplit((event.clientX-rect.left)/rect.width*100);
      }
      frame.addEventListener('pointerdown',event=>{
        if(!event.isPrimary||event.button!==0||pointer!==null)return;
        pointer=event.pointerId;frame.setPointerCapture(pointer);
        if(event.pointerType==='mouse')frame.focus({preventScroll:true});
        moveSplit(event);
      });
      frame.addEventListener('pointermove',event=>{if(pointer===event.pointerId)moveSplit(event)});
      for(const type of ['pointerup','pointercancel','lostpointercapture']){
        frame.addEventListener(type,event=>{if(pointer===event.pointerId)pointer=null});
      }
      frame.addEventListener('keydown',event=>{
        const values={ArrowLeft:split-5,ArrowDown:split-5,ArrowRight:split+5,ArrowUp:split+5,Home:0,End:100};
        if(event.key in values){event.preventDefault();setSplit(values[event.key])}
      });
      setSplit(50);
      const form = document.getElementById('importRequest');
      const draft = document.getElementById('importDraft');
      const result = document.getElementById('importResult');
      const status = document.getElementById('importStatus');
      form.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(form);
        if(!String(data.get('model')||'').trim()&&!String(data.get('details')||'').trim()){status.textContent='Укажите модель или опишите пожелания.';form.elements.model.focus();result.hidden=true;return;}
        if(!validPhone(String(data.get('contact')||''))){status.textContent='Укажите корректный телефон.';form.elements.contact.focus();result.hidden=true;return;}
        const val = key => String(data.get(key) || '').trim() || 'Не указано';
        draft.value = ['Здравствуйте! Запрос на подбор мотоцикла — МОТО-АЛЬЯНС КУБАНЬ.',
          'Марка и модель: ' + val('model'), 'Страна: ' + val('country'),
          'Цель: ' + val('purpose'), 'Бюджет, ₽: ' + val('budget'),
          'Год / состояние: ' + val('condition'), 'Контакт: ' + val('contact'),
          'Пожелания: ' + val('details')].join('\n');
        result.hidden = false;
        status.textContent = 'Запрос подготовлен. Проверьте данные перед отправкой.';
        draft.focus();
      });
      document.getElementById('importCopy').addEventListener('click', async () => {
        try {
          if (!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard unavailable');
          await navigator.clipboard.writeText(draft.value);
          status.textContent = 'Текст скопирован.';
        } catch (error) {
          draft.focus(); draft.select();
          status.textContent = 'Выделили текст — скопируйте его вручную.';
        }
      });
      document.getElementById('importSend').addEventListener('click',async ()=>{
        const d=new FormData(form),contact=String(d.get('contact')||'');
        if(!validPhone(contact)){status.textContent='Укажите корректный телефон.';return;}
        if(!String(d.get('model')||'').trim()&&!String(d.get('details')||'').trim()){status.textContent='Укажите модель или пожелания.';return;}
        await submitLead({kind:'import',contact,model:String(d.get('model')||''),details:draft.value.slice(0,2000)},status,document.getElementById('importSend'));
      });
    })();

    switchDivision(initialRoute==='cross'?'cross':'custom');
    initScrollReveal();toggleMenu(false);
    syncMotoImportRoute();
    if(config.aiMode==='off'){
      document.querySelectorAll('#aiSec,[href="#aiSec"],[onclick*="aiSec"]').forEach(e=>e.hidden=true);
    }
    const demoNotice=document.getElementById('demoNotice');
    if(config.contentApproved===true&&window.MOTO_DATA.approved===true){
      demoNotice.hidden=true;
      const company=window.MOTO_DATA.company;
      document.getElementById('companyHours').textContent=company.hours;
      document.getElementById('companyFooter').textContent=[company.address,company.hours].filter(Boolean).join(' • ');
    }
    async function readCapabilities(){
      if(staticHosting)return;
      try{const response=await fetch(new URL('api/status',document.baseURI),{cache:'no-store',signal:AbortSignal.timeout(5000)});if(!response.ok)return;const data=await response.json();leadEnabled=data.leads_enabled===true;aiOnline=data.ai_enabled===true&&config.aiMode==='online';}
      catch(e){}
    }
    readCapabilities();
  