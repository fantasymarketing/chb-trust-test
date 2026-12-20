const lifeData=[
 {stage:'立業・夢想築基',name:'財富管理信託',icon:'chart',word:'為夢想，打好根基。',copy:'TISA 基金定期定額、投資美股、小額債券，讓資產增值與保障的安排，從現在開始。',highlight:'投資績效續航，資產靈活管理'},
 {stage:'成家・共築未來',name:'婚姻信託',icon:'home',word:'讓每一份承諾，有所依循。',copy:'在婚姻關係改變時，透過信託專款專用，確保支付約定的贍養費或扶養費，對孩子的支援不中斷。',highlight:'延續承諾讓愛無後顧之憂'},
 {stage:'育兒・子女成長',name:'撫育信託',icon:'seed',word:'陪伴成長，也為夢想留一份準備。',copy:'為子女規劃長期理財，儲備未來創業、置產基金。透過約定的用途與給付安排，讓每一份準備走向想去的方向。',highlight:'把心意轉化為長久的守護'},
 {stage:'相伴・熟齡退休',name:'安養信託 Plus⁺',icon:'umbrella',word:'為未來的自己，預留妥善照顧。',copy:'透過失智條款，替未來的自己安排退休與醫療生活、身心照護及財產管理的準備。實際啟動與給付條件，依契約約定辦理。',highlight:'讓生活、醫療與照護費用，依約定被妥善運用。'},
 {stage:'續愛・家庭傳承',name:'傳富信託',icon:'heart',word:'把珍惜的人，放進長遠的安排。',copy:'本金自益、孳息他益。透過贈與延續財富，讓心意永流傳；依個別需求，規劃適合的財富移轉與給付方式。',highlight:'兼顧自我保障與世代傳承'}
];
const tabs=[...document.querySelectorAll('[data-life]')];
function selectLife(i,focus=false){
 const d=lifeData[i]; tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(n===i));t.tabIndex=n===i?0:-1});
 for(const [id,value] of Object.entries({'life-stage':d.stage,'life-name':d.name,'life-copy':d.copy,'life-highlight':d.highlight,'life-word':d.word}))document.getElementById(id).textContent=value;
 document.getElementById('life-picture').src=`assets/${d.icon}.svg`;document.getElementById('life-panel').setAttribute('aria-labelledby',`life-tab-${i}`);
 if(focus)tabs[i].focus();
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectLife(i));tab.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%5;else if(e.key==='ArrowLeft')n=(i+4)%5;else if(e.key==='Home')n=0;else if(e.key==='End')n=4;else return;e.preventDefault();selectLife(n,true)})});
const nav=document.querySelector('.mobile-nav'),slot=document.getElementById('dock-slot'),sectionLinks=[...document.querySelectorAll('[data-section]')];
let ticking=false;function syncNavigation(){
 const mobile=window.matchMedia('(max-width:767px)').matches;
 if(mobile){const navHeight=nav.getBoundingClientRect().height;slot.style.height=`${navHeight}px`;nav.classList.toggle('docked',slot.getBoundingClientRect().top<=window.innerHeight-navHeight+1)}else{nav.classList.remove('docked');slot.style.height=''}
 let active='';if(document.getElementById('checkup').getBoundingClientRect().top<window.innerHeight*.5)active='checkup';if(document.getElementById('trust').getBoundingClientRect().top<window.innerHeight*.5)active='trust';if(document.getElementById('gift-rules').getBoundingClientRect().top<window.innerHeight*.5)active='gift-rules';
 sectionLinks.forEach(a=>{const current=(!active&&a.closest('.mobile-nav'))?'checkup':active; a.classList.toggle('active',a.dataset.section===current);if(a.dataset.section===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});ticking=false;
}
function scheduleSync(){if(!ticking){requestAnimationFrame(syncNavigation);ticking=true}}
window.addEventListener('scroll',scheduleSync,{passive:true});window.addEventListener('resize',scheduleSync);new ResizeObserver(scheduleSync).observe(document.body);syncNavigation();
document.querySelectorAll('.nav-book span').forEach(x=>x.remove());

// Fit the start screen without changing the question or result screen layouts.
const checkupSection=document.getElementById('checkup');
function fitCheckupIntroduction(){
 const intro=checkupSection.querySelector('.wellness-intro');
 checkupSection.classList.toggle('is-checkup-intro',Boolean(intro));
 if(!intro){checkupSection.style.removeProperty('--checkup-intro-max-width');return}
 const mobile=window.matchMedia('(max-width:767px)').matches;
 const viewportHeight=Math.min(window.innerHeight,window.visualViewport?.height||window.innerHeight);
 const headerBottom=document.querySelector('.site-header').getBoundingClientRect().bottom;
 const anchorInset=Math.max(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,headerBottom+8);
 const bottomInset=mobile?nav.getBoundingClientRect().height:0;
 const otherContentHeight=checkupSection.getBoundingClientRect().height-intro.getBoundingClientRect().height;
 const availableHeight=Math.max(0,viewportHeight-anchorInset-bottomInset-otherContentHeight-12);
 const picture=intro.querySelector(mobile?'source[media]':'img');
 const ratio=Number(picture?.getAttribute('width'))/Number(picture?.getAttribute('height'))||(mobile?620/824:1314/518);
 const maxWidth=`${Math.floor(availableHeight*ratio)}px`;
 if(checkupSection.style.getPropertyValue('--checkup-intro-max-width')!==maxWidth){
  checkupSection.style.setProperty('--checkup-intro-max-width',maxWidth);
 }
}
let introFitPending=false;
function scheduleIntroFit(){
 if(introFitPending)return;
 introFitPending=true;
 requestAnimationFrame(()=>{introFitPending=false;fitCheckupIntroduction()});
}
new MutationObserver(scheduleIntroFit).observe(document.getElementById('assessment-root'),{childList:true,subtree:true});
new ResizeObserver(scheduleIntroFit).observe(checkupSection);
window.addEventListener('resize',scheduleIntroFit,{passive:true});
window.visualViewport?.addEventListener('resize',scheduleIntroFit,{passive:true});
document.fonts?.ready.then(scheduleIntroFit);
document.querySelectorAll('a[href="#checkup"]').forEach(link=>link.addEventListener('click',()=>{
 fitCheckupIntroduction();
}));
fitCheckupIntroduction();

