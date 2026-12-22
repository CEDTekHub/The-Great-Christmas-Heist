/* The Great Christmas Heist. Copyright 2026 CedTEKHub. All rights reserved. Play online only; copying or re-hosting is not permitted. */
'use strict';
(()=>{
 const hosts=['cedtekhub.github.io'],site='https://cedventuresineduspark.blogspot.com/2026/12/the-great-christmas-heist-free-english.html';
 const local=['localhost','127.0.0.1'].includes(location.hostname);
 let framed=false;try{framed=window.top!==window.self}catch(e){framed=true}
 const from=(()=>{try{return new URL((location.ancestorOrigins&&location.ancestorOrigins[0])||document.referrer).hostname}catch(e){return''}})();
 const home=site?new URL(site).hostname:'';
 const same=h=>h===home||h.replace(/\.blogspot\..+$/,'')===home.replace(/\.blogspot\..+$/,'')&&/\.blogspot\./.test(h);
 const ok=local||hosts.includes(location.hostname)&&(!site||framed&&same(from));
 if(!ok){
  window.HEIST_BLOCKED=true;
  document.addEventListener('DOMContentLoaded',()=>{document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;text-align:center;background:#081c33;color:#fff1d0;font:700 28px/1.4 sans-serif;padding:24px"><p>The Great Christmas Heist is played on the CedTEKHub website.'+(site?'<br><a style="color:#ffd77f" target="_top" href="'+site+'">Play it here</a>':'')+'</p></div>'});
 }
 const field=e=>e.target.closest&&e.target.closest('input,select,textarea');
 document.addEventListener('contextmenu',e=>{if(!field(e))e.preventDefault()});
 document.addEventListener('dragstart',e=>e.preventDefault());
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['s','u','p'].includes(e.key.toLowerCase()))e.preventDefault()});
})();
