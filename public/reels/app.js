'use strict';
const $=s=>document.querySelector(s);
const media=$('#movie'),player=$('video'),burger=$('#burger'),nav=$('#nav');
const igLinks={"site":"https://t.me/Egordigital_video_bot?start=ig_site","site_first":"https://t.me/Egordigital_video_bot?start=ig_first","site_kitchen":"https://t.me/Egordigital_video_bot?start=ig_kitchen","site_full":"https://t.me/Egordigital_video_bot?start=ig_full"};
if(new URLSearchParams(location.search).get('from')==='ig'){
 for(const link of document.querySelectorAll('[data-start]'))link.href=igLinks[link.dataset.start];
}
for(const link of document.querySelectorAll('[data-contact]')){
 link.href=link.dataset.contact==='service'?"https://t.me/egecxxxx?text=%D0%95%D0%B3%D0%BE%D1%80%2C%20%D0%B7%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D1%81%D0%BE%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5%20Reels%20%D0%BF%D0%BE%D0%B4%20%D0%BA%D0%BB%D1%8E%D1%87.%20%D0%9C%D0%BE%D1%8F%20%D0%BD%D0%B8%D1%88%D0%B0%20%E2%80%94%20":"https://t.me/egecxxxx?text=%D0%95%D0%B3%D0%BE%D1%80%2C%20%D0%B7%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A3%20%D0%BC%D0%B5%D0%BD%D1%8F%20%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81%20%D0%BF%D1%80%D0%BE%20Reels.%20";
}
for(const button of document.querySelectorAll('[data-clip]'))button.onclick=()=>{
 const path='/reels/assets/'+button.dataset.clip;
 player.poster=path+'.jpg';player.src=path+'.mp4';
 media.showModal();player.play().catch(()=>{});
};
media.querySelector('[data-close]').onclick=()=>media.close();
media.onclick=e=>{if(e.target===media)media.close()};
media.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
burger.onclick=()=>burger.setAttribute('aria-expanded',String(nav.classList.toggle('open')));
nav.onclick=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')};
