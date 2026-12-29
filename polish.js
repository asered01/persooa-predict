/* Quiet motion for the site and AI Prediction Designer.
   Everything is visible without this file: it only plays short animations on top. */
{
const app=document.getElementById('app'),still=matchMedia('(prefers-reduced-motion:reduce)'),out='cubic-bezier(.2,.8,.2,1)';
const rise=(el,y=12,ms=420,wait=0)=>el?.animate?.([{opacity:0,translate:`0 ${y}px`},{opacity:1,translate:'0 0'}],{duration:ms,delay:wait,easing:out,fill:'backwards'});

// Section headings rise once, as they scroll into view
const seen=new WeakSet,view='IntersectionObserver'in window?new IntersectionObserver(list=>{
  for(const e of list)if(e.isIntersecting){view.unobserve(e.target);if(!still.matches)rise(e.target,18,650)}
}):null;
const watchHeadings=()=>{if(view)for(const el of app.querySelectorAll('.band .top'))if(!seen.has(el)){seen.add(el);if(el.getBoundingClientRect().top>innerHeight)view.observe(el)}};

// Page change, Designer step and the six loyalty problems
let page=location.hash,step=null;
const watch=new MutationObserver(list=>{
  let headings=false;
  for(const m of list){
    if(m.type=='attributes'){
      if(m.target.id=='g46'&&m.target.dataset.s!==step){
        const first=step===null;step=m.target.dataset.s;
        if(!first&&!still.matches)[...document.getElementById('m46').children].forEach((el,i)=>rise(el,14,460,Math.min(i,4)*55));
      }
      continue;
    }
    if(!m.addedNodes.length)continue;
    headings=true;
    if(m.target.id=='lyq'&&!still.matches)rise(m.target.firstElementChild?.parentElement,8,360);
  }
  if(location.hash!==page){
    page=location.hash;step=document.getElementById('g46')?.dataset.s??null;
    const main=app.querySelector('main')||app;
    if(!still.matches)main.animate?.([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'});
  }
  if(headings)watchHeadings();
});
if(app){
  step=document.getElementById('g46')?.dataset.s??null;
  watchHeadings();
  watch.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['data-s']});
}
}
