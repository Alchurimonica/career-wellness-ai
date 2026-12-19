'use strict';
(()=>{
 let deferred=null,installed=false,workerError=false;
 const isStandalone=()=>installed||window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferred=event;});
 window.addEventListener('appinstalled',()=>{installed=true;deferred=null;document.getElementById('cwInstallStatus')?.replaceChildren('Installed successfully. Open Career AI from your home screen.');});
 if('serviceWorker' in navigator && window.isSecureContext){
   navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{workerError=true;});
 }
 const openHelp=()=>{
   document.getElementById('cwInstallHelp')?.remove();
   const dialog=document.createElement('dialog');
   dialog.id='cwInstallHelp'; dialog.className='install-dialog';
   const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
   const android=/Android/i.test(navigator.userAgent);
   const embedded=window.top!==window.self;
   const title=isStandalone()?'Already installed':'Install Career & Wellness AI';
   dialog.innerHTML='<h2 id="cwInstallTitle">'+title+'</h2><p id="cwInstallStatus"></p><div id="cwInstallInstructions"></div><div class="actions"><button class="secondary" id="cwInstallClose">Close</button></div>';
   dialog.setAttribute('aria-labelledby','cwInstallTitle');
   const status=dialog.querySelector('#cwInstallStatus');
   const instructions=dialog.querySelector('#cwInstallInstructions');
   if(isStandalone()){
      status.textContent='You are already using the installed app.';
   }else{
      status.textContent=embedded?'Open the app in your phone’s regular browser first.':'If your browser does not offer a native install prompt, add it from the browser menu.';
      const steps=ios?['Open the link directly in Safari (not inside ChatGPT or another app).','Open your personal workspace.','Tap the Share button, then Add to Home Screen.','If offered, turn on Open as Web App, then tap Add.']:android?['Open the link directly in Chrome, not an in-app browser.','Open your personal workspace.','Tap the three-dot menu in Chrome.','Choose Install app or Add to Home screen, then confirm.']:['Open this link directly in Chrome or Edge.','Open your personal workspace.','Choose Install app from the browser menu or address bar.'];
      const list=document.createElement('ol');for(const step of steps){const li=document.createElement('li');li.textContent=step;list.append(li)}instructions.append(list);
      const link=document.createElement('a');link.href=new URL('./index.html',location.href).href;link.target='_blank';link.rel='noopener';link.className='primary';link.textContent='Open app in a browser tab';instructions.append(link);
      if(workerError){const p=document.createElement('p');p.className='muted';p.textContent='The browser could not start the app’s background worker. Try a normal non-incognito browser tab and refresh once.';instructions.append(p);}
   }
   document.body.append(dialog);
   dialog.querySelector('#cwInstallClose').onclick=()=>{if(dialog.open)dialog.close();dialog.remove()};
   dialog.addEventListener('close',()=>dialog.remove(),{once:true});
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 };
 window.CWInstall={open:async()=>{
    if(isStandalone()||!deferred){openHelp();return;}
    const event=deferred;deferred=null;
    try{await event.prompt();const choice=await event.userChoice;if(choice?.outcome!=='accepted')openHelp();}catch{openHelp();}
 }};
})();
