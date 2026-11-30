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
  const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
  const trimSlash=path=>path.length>1&&path.endsWith('/')?path.slice(0,-1):path;
  const currentPath=trimSlash(window.location.pathname)||'/';
  document.querySelectorAll('.nav-links a').forEach(link=>{const linkPath=trimSlash(new URL(link.href,window.location.origin).pathname)||'/';if(linkPath===currentPath)link.setAttribute('aria-current','page');});
})();