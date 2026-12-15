document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),links=document.querySelector('.links');
 const close=()=>{if(!menu||!links)return;links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')};
 if(menu&&links){
  menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('click',e=>{if(links.classList.contains('open')&&!links.contains(e.target)&&!menu.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 }
 const role=document.getElementById('rotating-role');
 const roles=['SOC ANALYST','SECURITY OPERATIONS','THREAT DETECTION','VULNERABILITY ASSESSMENT','INCIDENT INVESTIGATION'];
 if(role&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let i=0;setInterval(()=>{role.style.opacity='0';setTimeout(()=>{i=(i+1)%roles.length;role.textContent=roles[i];role.style.opacity='1'},180)},2600)}
 const reveal=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const obs=new IntersectionObserver((entries,o)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');o.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});reveal.forEach((el,i)=>{el.style.transitionDelay=(i%4)*65+'ms';obs.observe(el)})}else reveal.forEach(el=>el.classList.add('visible'));
 const sections=document.querySelectorAll('main section[id]'),anchors=document.querySelectorAll('.links a[href^="#"]');
 if('IntersectionObserver'in window){const navObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)anchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObs.observe(s))}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const ticker=document.querySelector('.ticker-track');if(ticker){const box=ticker.parentElement;box.addEventListener('mouseenter',()=>ticker.style.animationPlayState='paused');box.addEventListener('mouseleave',()=>ticker.style.animationPlayState='running')}
});
