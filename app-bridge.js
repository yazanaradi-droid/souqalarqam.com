/* Souq Al Arqam – native app bridge. Does nothing in a normal browser.
   Inside the Android/iOS app (Capacitor) it: hides paid-membership screens and promo-code entry; featured ads are bought through the store (script.js), and saves/shares downloaded images through the system share sheet. */
(function(){
  var cap = window.Capacitor, native = false;
  try { native = !!(cap && ((cap.isNativePlatform && cap.isNativePlatform()) || (cap.getPlatform && cap.getPlatform() !== 'web'))); } catch(e){}
  window.SouqApp = { native: native };
  if(!native) return;
  var root = document.documentElement;
  root.classList.add('in-app');
  try {
    var st = document.createElement('style');
    st.textContent = 'html.in-app .feat-box,html.in-app .plans,html.in-app a[href^="packages.html"]{display:none!important}html.in-app .feat-price{display:inline!important}';
    (document.head || root).appendChild(st);
  } catch(e){}
  if(/\/packages\.html$/.test(location.pathname)) location.replace('index.html');

  // Back arrow: a slim row under the header on every page except the home page, so a visitor can always return to the previous page.
  (function(){
    var home = /\/(index\.html)?$/.test(location.pathname);
    if(home) return;
    try {
      var st2 = document.createElement('style');
      st2.textContent = '.app-back{display:flex;align-items:center;padding:4px 12px 5px;border-top:1px solid var(--line,rgba(0,0,0,.08))}' +
        '.app-back button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 8px;border:1px solid var(--line,rgba(0,0,0,.15));border-radius:999px;background:transparent;color:inherit;font:600 .85rem/1 inherit;font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
        '.app-back button:active{opacity:.6}.app-back svg{width:16px;height:16px;flex:none}html[dir=rtl] .app-back svg{transform:scaleX(-1)}' +
        'html[dir=rtl] .app-back button{padding:0 8px 0 12px}';
      (document.head || root).appendChild(st2);
    } catch(e){}
    function mount(){
      var h = document.querySelector('header');
      if(!h || h.querySelector('.app-back')) return;
      var rtl = (root.getAttribute('dir') || 'ltr') === 'rtl';
      var bar = document.createElement('div'); bar.className = 'app-back';
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', rtl ? 'رجوع' : 'Back');
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span></span>';
      b.lastChild.textContent = rtl ? 'رجوع' : 'Back';
      b.addEventListener('click', function(){ if(history.length > 1) history.back(); else location.href = './'; });
      bar.appendChild(b); h.appendChild(bar);
    }
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
    // the language switch changes dir/text without reloading: refresh the label
    new MutationObserver(function(){ var bar = document.querySelector('.app-back'); if(!bar) return; bar.remove(); mount(); }).observe(root, { attributes: true, attributeFilter: ['dir'] });
  })();

  // Store prices (shown to the buyer exactly as the App Store / Google Play charge them).
  window.SouqApp.prices = {};
  (async function(){
    try{
      var NP = (cap && cap.Plugins && cap.Plugins.NativePurchases); if(!NP) return;
      var ids = { '2w':'feature_2w', '1m':'feature_1m' };
      for(var k in ids){
        var r = await NP.getProduct({ productIdentifier: ids[k], productType: 'inapp' });
        if(r && r.product) window.SouqApp.prices[k] = r.product.priceString;
      }
    }catch(e){}
  })();

  function toBase64(blob){
    return new Promise(function(res, rej){
      var r = new FileReader();
      r.onloadend = function(){ var s = String(r.result || ''); res(s.slice(s.indexOf(',') + 1)); };
      r.onerror = rej; r.readAsDataURL(blob);
    });
  }
  // Save an image blob to the app cache and open the share sheet (Save to Photos / Files, WhatsApp…).
  window.SouqApp.saveBlob = async function(blob, name){
    var P = (cap && cap.Plugins) || {};
    if(!P.Filesystem || !P.Share) throw new Error('NO_PLUGINS');
    var data = await toBase64(blob);
    await P.Filesystem.writeFile({ path: name, data: data, directory: 'CACHE' });
    var u = await P.Filesystem.getUri({ path: name, directory: 'CACHE' });
    await P.Share.share({ title: name, files: [u.uri] });
  };
})();
