(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var root=document.documentElement;
var saved=store.get("theme");if(saved)root.dataset.theme=saved;
$(".theme").onclick=function(){var t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;store.set("theme",t)};
var menu=$(".menu");menu.onclick=function(){menu.setAttribute("aria-expanded",$("#nav").classList.toggle("open"))};
var list=[];try{list=JSON.parse(store.get("enquiry"))||[]}catch(e){}
var dlg=$("#list");
function render(){
 $(".count").textContent=list.length;
 $$(".add").forEach(function(b){var on=list.indexOf(b.dataset.item)>-1;b.setAttribute("aria-pressed",on);b.textContent=on?"Added \u2713":"Add to enquiry"});
 var ul=dlg.querySelector("ul");ul.textContent="";
 if(!list.length){var e=document.createElement("li");e.textContent="Your list is empty.";ul.appendChild(e)}
 list.forEach(function(n){var li=document.createElement("li"),s=document.createElement("span"),x=document.createElement("button");s.textContent=n;x.textContent="Remove";x.className="btn ghost small";x.onclick=function(){toggle(n)};li.append(s,x);ul.appendChild(li)});
}
function toggle(n){var i=list.indexOf(n);if(i>-1)list.splice(i,1);else list.push(n);store.set("enquiry",JSON.stringify(list));render()}
function send(text,out){var num=(window.SHOP&&window.SHOP.whatsapp)||"";if(!num){out.textContent="WhatsApp is not set up yet. Please visit the shop.";return}window.open("https://wa.me/"+num+"?text="+encodeURIComponent(text),"_blank","noopener")}
$$(".add").forEach(function(b){b.onclick=function(){toggle(b.dataset.item)}});
$(".list-btn").onclick=function(){dlg.showModal()};
dlg.querySelector(".close").onclick=function(){dlg.close()};
dlg.querySelector(".send").onclick=function(){var m=dlg.querySelector(".msg");if(!list.length){m.textContent="Add a product first.";return}send("Hello Sharvari Cosmetics, please share price and availability for:\n- "+list.join("\n- "),m)};
var q=$("#search"),f=$("#filter");
function filter(){var t=q.value.trim().toLowerCase(),c=f.value,n=0;$$(".product").forEach(function(p){var ok=p.dataset.name.indexOf(t)>-1&&(!c||p.dataset.cat===c);p.hidden=!ok;if(ok)n++});$("#nores").hidden=n>0}
if(q){q.oninput=filter;f.onchange=filter}
var quiz=$("#quiz");
if(quiz)quiz.onsubmit=function(e){e.preventDefault();var r={oily:"Foaming cleanser, gel moisturiser and a light sunscreen.",dry:"Gentle cleanser, cream moisturiser and a hydrating sunscreen.",combo:"Gentle cleanser, light moisturiser and gel sunscreen.",sensitive:"Fragrance-free cleanser and moisturiser, plus a mineral sunscreen. Patch test first."};quiz.querySelector(".result").textContent=r[new FormData(quiz).get("s")]};
var form=$("#contact");
if(form)form.onsubmit=function(e){e.preventDefault();var d=new FormData(form);send("Hello, I am "+d.get("name")+". "+d.get("message"),form.querySelector(".msg"))};
var top_=$(".totop");addEventListener("scroll",function(){top_.hidden=scrollY<500},{passive:true});top_.onclick=function(){scrollTo({top:0})};
$$(".year").forEach(function(y){y.textContent=new Date().getFullYear()});
render();
})();
