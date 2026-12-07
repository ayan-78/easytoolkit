/* EasyToolKit Adsterra placements. Uses only the publisher codes supplied by the site owner. */
(function () {
  'use strict';
  function makeSlot(className, label) {
    const slot = document.createElement('div');
    slot.className = 'adsterra-slot ' + className;
    slot.setAttribute('aria-label', label);
    slot.setAttribute('role', 'complementary');
    return slot;
  }
  function addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .adsterra-slot{box-sizing:border-box;width:100%;max-width:100%;margin:24px auto;padding:8px 12px;display:flex;justify-content:center;align-items:center;overflow:hidden;text-align:center;clear:both}
      .adsterra-slot ins,.adsterra-slot iframe{max-width:100%}
      .adsterra-banner-responsive{min-height:50px}
      .adsterra-rectangle{min-height:250px;max-width:320px}
      .adsterra-native{min-height:80px}
      @media(min-width:768px){.adsterra-banner-responsive{min-height:90px}}
    `;
    document.head.appendChild(style);
  }
  function loadIframeBanner(slot, key, width, height) {
    return new Promise(function (resolve) {
      window.atOptions = { key: key, format: 'iframe', height: height, width: width, params: {} };
      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = 'https://bauval.org/22/' + key;
      script.async = false;
      script.onload = resolve;
      script.onerror = resolve;
      slot.appendChild(script);
      window.setTimeout(resolve, 8000);
    });
  }
  function loadNative(slot) {
    const container = document.createElement('div');
    container.id = 'container-5729fd5baaa7843591101152780b4e1d';
    slot.appendChild(container);
    const script = document.createElement('script');
    script.async = true;
    script.fetchPriority = 'high';
    script.dataset.cfasync = 'false';
    script.src = 'https://bauval.org/21/5729fd5baaa7843591101152780b4e1d';
    slot.insertBefore(script, container);
  }
  function init() {
    if (!document.body || document.querySelector('.adsterra-slot')) return;
    const main = document.querySelector('main');
    if (!main) return;
    addStyles();
    const children = Array.from(main.children);
    const hero = main.querySelector('.hero, .page-hero');
    const firstSection = children.find(function (node) { return node.tagName === 'SECTION' && node !== hero; });
    const banner = makeSlot('adsterra-banner-responsive', 'Advertisement');
    if (hero && hero.parentNode === main) hero.insertAdjacentElement('afterend', banner);
    else main.insertBefore(banner, main.firstChild);
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const bannerKey = isMobile ? 'e8759fea37a7f16611c49ff640e36baa' : '51cecf81c30b112346baf3873f701d99';
    const bannerWidth = isMobile ? 320 : 728;
    const bannerHeight = isMobile ? 50 : 90;
    loadIframeBanner(banner, bannerKey, bannerWidth, bannerHeight);

    if (firstSection) {
      const rectangle = makeSlot('adsterra-rectangle', 'Advertisement');
      firstSection.insertAdjacentElement('afterend', rectangle);
      loadIframeBanner(rectangle, '1b473de8cf61a9b303f62d5cd7bce69e', 300, 250);
    }
    const native = makeSlot('adsterra-native', 'Advertisement');
    main.appendChild(native);
    loadNative(native);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();