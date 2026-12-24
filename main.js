{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5514982069928?text="+encodeURIComponent(t);
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Garagem Gym e quero saber como começar a treinar.");a.target="_blank";a.rel="noopener"});
$("[data-year]").textContent=new Date().getFullYear();
// títulos: cada palavra sobe de trás de uma linha
const pal=el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))};
$$("h2").forEach(pal);
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Bauru (Google, Jardim Jussara)
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,22],6:[8,12],0:null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s,f="A porta está aberta.";
if(on)s=`Aberta agora, até ${o[1]}h`;else if(o&&h<o[0]){s=`Abre hoje às ${o[0]}h`;f=`A porta sobe às ${o[0]}h.`}else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7,n=k==1?"amanhã":D[q];s=`Abre ${n} às ${H[q][0]}h`;f=`A porta sobe ${n} às ${H[q][0]}h.`}
document.body.classList.toggle("on",on);$("[data-status2]").textContent=s;$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=on?`até as ${o[1]}h de hoje`:s.toLowerCase();const F=$("[data-frase]");if(F.dataset.t!=f){F.textContent=f;F.dataset.t=f;pal(F)}
$$(".sem li").forEach(l=>l.classList.toggle("hoje",+l.dataset.d==d))};
hora();setInterval(hora,6e4);
// vagas: cada aula escolhida estaciona uma anilha
const ops=$$(".patio button"),soma=()=>{const m=ops.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.m),u=$("[name=u]:checked").value;const c=$("[data-conta]");c.textContent=m.join(" + ")||"Escolha uma vaga";c.classList.remove("muda");void c.offsetWidth;c.classList.add("muda");const a=$("[data-soma]");a.href=wa(m.length?`Olá! Vi o site da Garagem Gym e quero fazer ${m.join(" + ")} na unidade ${u}. Como funciona?`:`Olá! Vi o site da Garagem Gym e quero treinar na unidade ${u}. Como funciona?`);a.target="_blank";a.rel="noopener"};
ops.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");soma()});$$("[name=u]").forEach(i=>i.onchange=soma);soma();
// portas das unidades
$$(".vao").forEach(b=>b.onclick=()=>{const v=b.getAttribute("aria-expanded")!="true",n=b.closest(".un").dataset.un;b.setAttribute("aria-expanded",v);b.setAttribute("aria-label",(v?"Fechar":"Abrir")+" a porta: "+n)});
// a primeira porta abre sozinha, uma vez, para mostrar como funciona
{const b=$(".vao"),o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();setTimeout(()=>b.getAttribute("aria-expanded")!="true"&&b.click(),650)},{threshold:.55});o.observe(b)}
// a anilha da logo gira ao toque
{const l=$(".topo__l");l.addEventListener("click",()=>{l.classList.remove("gira");void l.getBoundingClientRect();l.classList.add("gira")})}
// a logo do menu aparece quando a grande sai da tela; o WhatsApp, junto
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez, quando aparece
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,s=b.dataset.s||"",d=n%1?1:0,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(d).replace(".",",")+s;if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],h2[data-w]").forEach(e=>olho.observe(e));}
