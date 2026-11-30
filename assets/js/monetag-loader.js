/* EasyToolKit Monetag integration bridge.
   Paste your exact Monetag ad tag into /monetag-tag.html.
   This loader preserves script attributes and runs tag scripts on each page. */
(async function(){
  try{
    const response=await fetch('/monetag-tag.html',{cache:'no-store'});
    if(!response.ok)return;
    const markup=await response.text();
    if(!markup.trim()||markup.includes('PASTE YOUR EXACT MONETAG'))return;
    const doc=new DOMParser().parseFromString(markup,'text/html');
    const tags=[...doc.querySelectorAll('script')];
    for(const source of tags){
      const script=document.createElement('script');
      for(const attr of source.attributes){
        if(attr.name==='src')script.src=new URL(attr.value,location.origin+'/monetag-tag.html').href;
        else script.setAttribute(attr.name,attr.value);
      }
      if(!source.hasAttribute('async'))script.async=false;
      if(source.textContent)script.textContent=source.textContent;
      document.head.appendChild(script);
    }
  }catch(error){console.warn('Monetag tag not loaded. Add the valid Monetag tag in monetag-tag.html.',error);}
})();