(function(){
var $=function(i){return document.getElementById(i)};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var NAMES={claire:"BKG Rosé Clair",conc:"BKG Rosé Concentré"},TEL="24176386900",MAX=24,PRICE=40000;
function plural(n,w){return n+" "+w+(n>1?"s":"")}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")+"\u00a0FCFA"}
function message(c){
  var l=[];["conc","claire"].forEach(function(k){if(c[k]>0)l.push("• "+plural(c[k],"bouteille")+" de "+NAMES[k]+" (75\u00a0cl) : "+fmt(c[k]*PRICE))});
  var t=c.claire+c.conc;
  return "Bonjour,\n\nJe souhaite passer commande auprès de BKG — Bikoughou. Voici le détail de ma commande :\n\n"+l.join("\n")+"\n\nTotal : "+plural(t,"bouteille")+", soit "+fmt(t*PRICE)+" (prix indicatif).\n\nPourriez-vous me confirmer la disponibilité ainsi que les modalités de livraison ou de retrait ?\n\nJe vous remercie par avance pour votre attention et vous souhaite une excellente journée.\n\nCordialement.";
}
if(window.lucide&&lucide.createIcons)lucide.createIcons();

/* ---------- React : panier, quantités, toast ---------- */
if(window.React&&window.ReactDOM){
var h=React.createElement,Fr=React.Fragment,useState=React.useState,useEffect=React.useEffect,P=ReactDOM.createPortal;
var clamp=function(n,lo){return Math.min(MAX,Math.max(lo,n))};
function Icon(p){
  var n=window.lucide&&lucide.icons&&lucide.icons[p.name];if(!n)return null;
  return h("svg",{width:p.size||16,height:p.size||16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},
    n[2].map(function(x,i){var a=Object.assign({},x[1]);a.key=i;return h(x[0],a)}));
}
function Stepper(p){
  return h("div",{className:"step",role:"group","aria-label":p.label},
    h("button",{type:"button","aria-label":"Retirer une bouteille",disabled:p.v<=p.min,onClick:function(){p.on(-1)}},h(Icon,{name:"Minus"})),
    h("output",{"aria-live":"polite",key:p.v,className:"tick"},p.v),
    h("button",{type:"button","aria-label":"Ajouter une bouteille",disabled:p.v>=MAX,onClick:function(){p.on(1)}},h(Icon,{name:"Plus"})));
}
function AddBtn(p){
  var a=useState(0),n=a[0],setN=a[1],b=useState(false),done=b[0],setDone=b[1];
  useEffect(function(){if(!n)return;var t=setTimeout(function(){setDone(false)},1800);return function(){clearTimeout(t)}},[n]);
  return h("button",{className:p.cls+(done?" is-done":""),type:"button",onClick:function(){p.onAdd();setDone(true);setN(n+1)}},
    h("span",{className:"swap",key:done?"d":"i"},h(Icon,{name:done?"Check":"ShoppingBag"}),done?"Ajouté":"Ajouter au panier"));
}
var cartEl=$("cart"),hc=$("hcount"),sw=document.createElement("div"),acts=[].slice.call(document.querySelectorAll(".card .actions")),cardEls=[].slice.call(document.querySelectorAll(".card")),KEYS=["conc","claire"];
$("send").remove();cartEl.after(sw);cartEl.textContent="";hc.textContent="";acts.forEach(function(a){a.textContent=""});
function App(){
  var s1=useState(function(){var c={claire:0,conc:0};try{var v=JSON.parse(localStorage.getItem("bkg-cart")||"null");if(v&&typeof v.claire==="number"&&typeof v.conc==="number")c={claire:clamp(v.claire|0,0),conc:clamp(v.conc|0,0)}}catch(e){}return c}),cart=s1[0],setCart=s1[1];
  var s2=useState({claire:1,conc:1}),pick=s2[0],setPick=s2[1];
  var s3=useState(""),toast=s3[0],setToast=s3[1];
  var total=cart.claire+cart.conc;
  useEffect(function(){try{localStorage.setItem("bkg-cart",JSON.stringify(cart))}catch(e){}},[cart]);
  useEffect(function(){hc.setAttribute("aria-label",plural(total,"bouteille"));hc.classList.remove("pop");void hc.offsetWidth;hc.classList.add("pop")},[total]);
  useEffect(function(){if(!toast)return;var t=setTimeout(function(){setToast("")},2200);return function(){clearTimeout(t)}},[toast]);
  function upd(setter,k,d,lo){setter(function(c){var n=Object.assign({},c);n[k]=clamp(c[k]+d,lo);return n})}
  var lines=["conc","claire"].filter(function(k){return cart[k]>0}).map(function(k){
    return h("div",{className:"line",key:k},h("b",null,NAMES[k]+" · "+fmt(cart[k]*PRICE)),h(Stepper,{label:"Quantité "+NAMES[k],v:cart[k],min:0,on:function(d){upd(setCart,k,d,0)}}))});
  var view=total?h(Fr,null,lines,h("div",{className:"total"},h("span",null,"Total"),h("span",null,plural(total,"bouteille")+" · "+fmt(total*PRICE)))):h("div",{className:"empty"},"Votre panier est vide. Ajoutez une version ci-dessus.");
  return h(Fr,null,
    P(view,cartEl,"cart"),
    P(String(total),hc,"count"),
    P(h("a",{className:"btn btn-p",href:total?"https://wa.me/"+TEL+"?text="+encodeURIComponent(message(cart)):"#commander",target:"_blank",rel:"noopener","aria-disabled":total?undefined:"true",onClick:function(e){if(!total)e.preventDefault()}},h(Icon,{name:"MessageCircle"}),h("span",{className:"tick",key:total},total?"Commander · "+fmt(total*PRICE):"Commander sur WhatsApp")),sw,"send"),
    ["conc","claire"].map(function(k,i){
      return P(h(Fr,null,h(Stepper,{label:"Quantité "+NAMES[k],v:pick[k],min:1,on:function(d){upd(setPick,k,d,1)}}),
        h(AddBtn,{cls:k==="claire"?"btn":"btn btn-s",onAdd:function(){upd(setCart,k,pick[k],0);setToast(plural(pick[k],"bouteille")+" de "+NAMES[k]+" ajoutée"+(pick[k]>1?"s":"")+" au panier")}})),acts[i],k)}),
    KEYS.map(function(k,i){return P(cart[k]>0?h("a",{className:"inbag",key:cart[k],href:"#commander","aria-label":plural(cart[k],"bouteille")+" de "+NAMES[k]+" au panier, voir le panier"},h(Icon,{name:"ShoppingBag",size:14}),plural(cart[k],"bouteille")+" au panier"):null,cardEls[i],"bag"+k)}),
    P(h("div",{className:"toast"+(toast?" on":""),role:"status"},toast),document.body,"toast"));
}
var mount=document.createElement("div");document.body.appendChild(mount);
ReactDOM.createRoot(mount).render(h(App));
}

/* ---------- Appui instantané (souris, tactile, stylet, clavier) ---------- */
var PRESS=".btn,.step button,.pp",held=null;
function down(e){var t=e.target.closest&&e.target.closest(PRESS);if(!t||t.disabled||t.getAttribute("aria-disabled")==="true")return;held=t;t.classList.add("is-pressed")}
function up(){if(held){held.classList.remove("is-pressed");held=null}}
document.addEventListener("pointerdown",down,{passive:true});
["pointerup","pointercancel","dragend","blur"].forEach(function(n){addEventListener(n,up,true)});
document.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter")down(e)});
document.addEventListener("keyup",up);

/* ---------- Mouvements : vidéo, apparitions, parallaxe ---------- */
var v=$("hv");if(!reduce&&v){v.play().catch(function(){})}
var fr=document.querySelector(".frame"),hd=document.querySelector("header"),tick=false;
if(!reduce&&"IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add("in");io.unobserve(el);setTimeout(function(){el.classList.remove("rv","in");el.style.transitionDelay=""},1300)}})},{threshold:.15});
  document.querySelectorAll(".head,.val,.card,.recipe,.taste>div,.box,.hz,.promise,.story .wrap>*,.order .wrap>*").forEach(function(el){el.classList.add("rv");el.style.transitionDelay=Math.min([].indexOf.call(el.parentNode.children,el),4)*90+"ms";io.observe(el)});
}
/* ---------- Menu : soulignement fluide de la section en cours ---------- */
var links=[].slice.call(document.querySelectorAll("nav a[href^='#']")),ul=document.querySelector("nav ul"),ind=document.createElement("span"),cur=null,lock=0;
ind.className="nav-ind";ind.setAttribute("aria-hidden","true");ul.appendChild(ind);
var secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
function place(a){
  if(!a){ind.classList.remove("on");return}
  var cs=getComputedStyle(a),pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0,fs=parseFloat(cs.fontSize)||12;
  var first=!ind.classList.contains("on");
  if(first)ind.style.transition="none";
  ind.style.setProperty("--x",(a.offsetLeft+pl)+"px");
  ind.style.setProperty("--w",(a.offsetWidth-pl-pr)+"px");
  ind.style.setProperty("--y",(a.offsetTop+a.offsetHeight/2+fs/2+6)+"px");
  if(first){void ind.offsetWidth;ind.style.transition=""}
  ind.classList.add("on");
  if(ul.scrollWidth>ul.clientWidth+1)ul.scrollTo({left:a.offsetLeft-(ul.clientWidth-a.offsetWidth)/2,behavior:reduce?"auto":"smooth"});
}
function setActive(i){
  var a=i<0?null:links[i];if(a===cur)return;cur=a;
  links.forEach(function(l){l.classList.toggle("on",l===a);if(l===a)l.setAttribute("aria-current","true");else l.removeAttribute("aria-current")});
  place(a);
}
function spy(){
  if(Date.now()<lock)return;
  var probe=hd.offsetHeight+innerHeight*.25,idx=-1;
  secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=probe)idx=i});
  if(innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)idx=secs.length-1;
  setActive(idx);
}
links.forEach(function(a,i){a.addEventListener("click",function(){lock=Date.now()+1000;setActive(i);setTimeout(spy,1050)})});
addEventListener("resize",function(){place(cur)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(cur)});
function onS(){var y=window.scrollY;if(fr&&!reduce&&y<innerHeight*1.2)fr.style.setProperty("--py",Math.min(40,y*.08)+"px");hd.classList.toggle("sc",y>30);spy();tick=false}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
/* tsParticles : chargement avec solution de secours */
if(!reduce){if(window.tsParticles)tsGo();else{var sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/@tsparticles/slim@3.5.0/tsparticles.slim.bundle.min.js";sc.onload=function(){if(window.tsParticles)tsGo()};document.head.appendChild(sc)}}
function tsGo(){
  var small=innerWidth<700;
  var mk=function(host,id,dir,n,cols,size){
    var c=document.createElement("div");c.id=id;c.className="tsp";c.setAttribute("aria-hidden","true");host.appendChild(c);
    var o={
      fullScreen:{enable:false},fpsLimit:60,detectRetina:true,pauseOnBlur:true,pauseOnOutsideViewport:true,background:{color:"transparent"},
      particles:{number:{value:small?Math.round(n*.55):n},color:{value:cols},shape:{type:"circle"},
        opacity:{value:{min:.15,max:.85},animation:{enable:true,speed:.7,sync:false}},
        size:{value:size,animation:{enable:true,speed:1.2,sync:false}},
        move:{enable:true,direction:dir,speed:{min:.25,max:.8},random:true,straight:false,outModes:{default:"out"}},
        shadow:{enable:true,color:"#C58B63",blur:8}},
      interactivity:{detectsOn:"window",events:{onHover:{enable:true,mode:"repulse"},resize:{enable:true}},modes:{repulse:{distance:90,duration:.4,speed:.6}}}
    };var tp=window.tsParticles;(/^2\./.test(String(tp.version||""))?tp.load(id,o):tp.load({id:id,options:o})).catch(function(){});
  };
  var hero=document.querySelector(".hero"),ord=document.querySelector(".order");
  if(hero)mk(hero,"tsp-hero","top",46,["#C58B63","#D9A6A8","#F5F0E8"],{min:1,max:3});
  if(ord)mk(ord,"tsp-order","bottom",28,["#B76E79","#D9A6A8","#C58B63"],{min:1,max:2.5});
}
})();
