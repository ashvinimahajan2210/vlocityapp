(function(){
"use strict";
// Set the official store link here once it exists. While empty, buttons show a "coming soon" notice.
var PLAY_URL="";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var toastT;function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.style.display="block";apply();clearTimeout(toastT);toastT=setTimeout(function(){t.style.display="none"},2800)}
/* rebuild obfuscated email addresses (kept out of the page source so basic crawlers cannot harvest them) */
$$("[data-mu]").forEach(function(el){var a=el.getAttribute("data-mu")+"@"+el.getAttribute("data-md");
if(el.tagName==="A"){el.href="mailto:"+a+(el.getAttribute("data-q")||"");if(/\[at\]/.test(el.textContent))el.textContent=a}
else if(el.classList.contains("em"))el.textContent=a});
/* mobile menu */
var mb=$("#mb"),nav=$("#nav");
if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){nav.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.focus()}})}
var toc=$(".toc");if(toc&&window.innerWidth<900)toc.removeAttribute("open");
/* app download buttons */
document.addEventListener("click",function(e){
var b=e.target.closest("[data-app]");if(b){e.preventDefault();PLAY_URL?window.open(PLAY_URL,"_blank","noopener"):toast("Google Play link coming soon.")}
var c=e.target.closest("[data-copy]");if(c){e.preventDefault();var v=c.getAttribute("data-mu")+"@"+c.getAttribute("data-md");(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){toast("Email address copied.")},function(){toast(v)})}});
/* mailto forms: opens the visitor's email app; nothing is sent from the website itself */
$$("form[data-mailto]").forEach(function(f){
f.addEventListener("submit",function(e){e.preventDefault();var ok=true,lines=[];
$$("[name]",f).forEach(function(el){var v=el.value.trim(),m="",t=el.type,lab=el.getAttribute("data-label")||el.name,er=$("#e-"+el.id);
if(el.required&&!v)m="This field is required.";
else if(v&&t==="tel"&&!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s/g,"")))m="Enter a valid 10-digit mobile number.";
else if(v&&t==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))m="Enter a valid email address.";
else if(v.length>1500)m="Please keep this under 1500 characters.";
if(er)er.textContent=m;if(m)ok=false;lines.push(lab+": "+v)});
if(!ok){var first=$(".err:not(:empty)",f);if(first&&first.previousElementSibling)first.previousElementSibling.focus();return}
var extra=f.getAttribute("data-body")||"";
location.href="mailto:"+f.getAttribute("data-mu")+"@"+f.getAttribute("data-md")+"?subject="+encodeURIComponent(f.getAttribute("data-subject"))+"&body="+encodeURIComponent((extra?extra+"\n\n":"")+lines.join("\n"));
var s=$(".ok",f.parentNode);if(s)s.hidden=false;apply()})});
/* UI language (English / Hindi / Marathi) for site chrome; legal documents are English only */
var L={hi:{},mr:{}},lang="en",nk=function(s){return s.replace(/\uFE0F/g,"").trim()};
(window.VLO_I18N||[]).forEach(function(r){L.hi[nk(r[0])]=r[1];L.mr[nk(r[0])]=r[2]});
function apply(){document.documentElement.lang=lang;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)||!n.nodeValue.trim()||n.parentNode.closest(".doc,.notr")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n;
while(n=w.nextNode()){if(n.__o===undefined)n.__o=n.nodeValue;var tr=lang==="en"?null:L[lang][nk(n.__o)],v=tr?n.__o.replace(n.__o.trim(),function(){return tr}):n.__o;if(n.nodeValue!==v)n.nodeValue=v}}
try{lang=localStorage.getItem("vlo-lang")||""}catch(x){}
if(!L[lang]&&lang!=="en"){var c=(navigator.language||"").slice(0,2);lang=L[c]?c:"en"}
var sel=$("#lang");if(sel){sel.value=lang;sel.addEventListener("change",function(e){lang=e.target.value;try{localStorage.setItem("vlo-lang",lang)}catch(x){}apply()})}
apply();
})();
