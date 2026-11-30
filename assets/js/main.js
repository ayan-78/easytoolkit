(() => {
  const menuButton=document.querySelector('.menu-toggle');
  const navigation=document.querySelector('.nav-links');
  const navRoot=document.querySelector('.nav');
  let backdrop=document.querySelector('.nav-backdrop');
  if(!backdrop){backdrop=document.createElement('div');backdrop.className='nav-backdrop';backdrop.setAttribute('aria-hidden','true');document.body.appendChild(backdrop);}
  const closeMenu=()=>{if(!menuButton||!navigation)return;navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');backdrop.classList.remove('visible');document.body.classList.remove('nav-open');};
  if(menuButton&&navigation&&navRoot){
    let tools=navRoot.querySelector('.nav-tools');
    if(!tools){tools=document.createElement('div');tools.className='nav-tools';menuButton.parentNode.insertBefore(tools,menuButton);tools.appendChild(menuButton);}
    const themeButton=document.createElement('button');
    themeButton.type='button';themeButton.className='theme-toggle';themeButton.setAttribute('aria-label','Toggle color theme');
    navigation.appendChild(themeButton);
    const applyTheme=theme=>{document.documentElement.setAttribute('data-theme',theme);themeButton.textContent=theme==='dark'?'☀ Light':'☾ Dark';themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');themeButton.setAttribute('aria-pressed',String(theme==='dark'));try{localStorage.setItem('easytoolkit-theme',theme);}catch(e){}};
    let saved='';try{saved=localStorage.getItem('easytoolkit-theme')||'';}catch(e){}
    applyTheme(saved==='dark'||(!saved&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');
    themeButton.addEventListener('click',()=>applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));
    menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));backdrop.classList.toggle('visible',open);document.body.classList.toggle('nav-open',open);});
    navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
    backdrop.addEventListener('click',closeMenu);
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
    window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});
  }

  /* Add a reusable refresh/start-new control to tool pages */
  document.querySelectorAll('.tool-shell').forEach(shell=>{
    if(shell.dataset.resetAdded==='true')return;
    const heading=shell.querySelector('h2');
    if(!heading)return;
    shell.dataset.resetAdded='true';
    const reset=document.createElement('button');
    reset.type='button';reset.className='start-new-button';reset.innerHTML='<span aria-hidden="true">↻</span> Start new';
    reset.setAttribute('aria-label','Reset this tool and start a new task');
    heading.insertAdjacentElement('afterend',reset);
    reset.addEventListener('click',()=>{
      shell.querySelectorAll('input,textarea,select').forEach(field=>{
        if(field.type==='file'){field.value='';return;}
        if(field.type==='checkbox'||field.type==='radio'){field.checked=field.defaultChecked;return;}
        if(field.tagName==='SELECT'){Array.from(field.options).forEach(option=>option.selected=option.defaultSelected);if(field.selectedIndex<0)field.selectedIndex=0;return;}
        field.value=field.defaultValue;
      });
      shell.querySelectorAll('.result,[aria-live="polite"]').forEach(output=>{
        if(output.id==='qrResult')output.textContent='Your QR code will appear here.';
        else if(output.id==='formatResult')output.textContent='Choose an image to begin.';
        else output.textContent='Ready for a new task.';
      });
      shell.querySelectorAll('img').forEach(img=>{if(img.id==='qrImage'||img.hasAttribute('data-generated')){img.removeAttribute('src');img.classList.add('hidden');}});
      ['qrDownload','formatDownload'].forEach(id=>{const button=document.getElementById(id);if(button&&shell.contains(button)){button.classList.add('hidden');button.disabled=false;button.textContent=id==='qrDownload'?'Download QR image':'Download converted image';}});
      ['qrRender','paletteResults'].forEach(id=>{const el=document.getElementById(id);if(el&&shell.contains(el)){el.innerHTML='';el.classList.add('hidden');}});
      const any= shell.querySelector('input:not([type="file"]),textarea');if(any)any.focus();
    });
  });

  const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
  const trimSlash=path=>path.length>1&&path.endsWith('/')?path.slice(0,-1):path;
  const currentPath=trimSlash(window.location.pathname)||'/';
  document.querySelectorAll('.nav-links a').forEach(link=>{const linkPath=trimSlash(new URL(link.href,window.location.origin).pathname)||'/';if(linkPath===currentPath)link.setAttribute('aria-current','page');});
})();