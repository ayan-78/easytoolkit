/* EasyToolKit Monetag integration bridge. Paste the exact Monetag tag into /monetag-tag.html. */
(async function(){
  try {
    const response = await fetch('/monetag-tag.html', {cache:'no-store'});
    if (!response.ok) return;
    const markup = await response.text();
    if (!markup.trim() || !markup.toLowerCase().includes('<script')) return;
    const parsed = new DOMParser().parseFromString(markup, 'text/html');
    for (const source of parsed.querySelectorAll('script')) {
      const script = document.createElement('script');
      for (const attr of source.attributes) {
        if (attr.name === 'src') script.src = new URL(attr.value, location.origin + '/monetag-tag.html').href;
        else script.setAttribute(attr.name, attr.value);
      }
      if (!source.hasAttribute('async')) script.async = false;
      if (source.textContent) script.textContent = source.textContent;
      document.head.appendChild(script);
    }
  } catch (error) {
    console.warn('Monetag tag could not be loaded. Check monetag-tag.html.', error);
  }
})();