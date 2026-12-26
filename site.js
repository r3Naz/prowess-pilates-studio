(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var hoje=new Date().getDay();qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje)r.className="hoje"});
var f=q("#marcar");
if(f){
 var a=f.elements.assunto,dia=f.elements.dia,p=new URLSearchParams(location.search).get("assunto");
 if(p&&qa("option",a).some(function(o){return o.value===p}))a.value=p;
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var mostra=function(){qa(".so-exp",f).forEach(function(x){x.hidden=a.value!=="exp"});erro(f.elements.msg,"")};
 var horas=function(){var s=dia.value==="Sábado";q("#aj-sab").hidden=!s;qa("#horas label").forEach(function(l){var i=q("input",l),fora=s&&/almoco|tarde|noite|cedo/.test(i.dataset.h||"");l.hidden=fora;if(fora&&i.checked)q("#horas input").checked=true})};
 mostra();horas();a.addEventListener("change",mostra);dia.addEventListener("change",horas);
 var vNome=function(){return erro(f.elements.nome,f.elements.nome.value.trim()?"":"Escreve o teu nome.")};
 var vMsg=function(){return erro(f.elements.msg,a.value==="outro"&&!f.elements.msg.value.trim()?"Diz-nos em que podemos ajudar.":"")};
 f.elements.nome.addEventListener("change",vNome);f.elements.msg.addEventListener("change",vMsg);
 f.addEventListener("submit",function(e){e.preventDefault();
  var n=vNome(),g=vMsg();if(!n){f.elements.nome.focus();return}if(!g){f.elements.msg.focus();return}
  if(f.elements.site.value)return;
  var v=a.value,nome=f.elements.nome.value.trim(),l=["Olá! Chamo-me "+nome+(v==="exp"?" e queria marcar uma aula experimental.":v==="precos"?" e queria saber os preços e horários das aulas.":".")];
  if(v==="exp"){l.push(f.elements.nivel.value);var h=f.elements.hora.value;if(dia.value)l.push("Dia preferido: "+dia.value);if(h)l.push("Horas: "+h)}
  var x=f.elements.msg.value.trim();if(x)l.push(x);
  var u="https://wa.me/351932693963?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, escreve-nos para o 932\u00a0693\u00a0963.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Prowess Pilates Studio";i.src="https://www.google.com/maps?q=Prowess+Pilates+Studio,+Penafiel&hl=pt-PT&z=17&output=embed";var x=q(".mapa");x.textContent="";x.appendChild(i)});
})();
