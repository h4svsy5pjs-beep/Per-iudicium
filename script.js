// Replace the sample listings and prices with your real work before launch.
const artworks = [
  {id:1,title:"Study No. 01",type:"Mixed media",category:"mixed",palette:"palette-1",note:"A study in shape and color"},
  {id:2,title:"The Quiet Shape",type:"Painting",category:"painting",palette:"palette-2",note:"Acrylic and layered texture"},
  {id:3,title:"Untitled Figure",type:"Drawing",category:"drawing",palette:"palette-3",note:"Ink and graphite study"},
  {id:4,title:"Afterimage",type:"Mixed media",category:"mixed",palette:"palette-4",note:"Paper, pigment, and collage"},
  {id:5,title:"Soft Geometry",type:"Painting",category:"painting",palette:"palette-5",note:"Color study on paper"},
  {id:6,title:"Almost a Memory",type:"Drawing",category:"drawing",palette:"palette-6",note:"A small visual experiment"}
];
const products = [
  {id:"print-01",name:"Selected print No. 01",kind:"Art print · example listing",price:24.00,mark:"PI — 001"},
  {id:"original-01",name:"Original study No. 01",kind:"Original artwork · example listing",price:85.00,mark:"ORIGINAL"},
  {id:"digital-01",name:"Digital study No. 01",kind:"Digital artwork · example listing",price:12.00,mark:"DIGITAL"}
];
let cart = [];
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const artGrid = document.querySelector("#art-grid");
function renderArt(filter="all"){
  artGrid.innerHTML = artworks.filter(a=>filter==="all"||a.category===filter).map(a=>`
    <article class="art-card" tabindex="0" aria-label="${a.title}">
      <div class="art-image ${a.palette}"><span class="art-number">PI / 0${a.id}</span><div class="abstract"></div></div>
      <div class="art-meta"><div><h3>${a.title}</h3><p>${a.type} — ${a.note}</p></div><span>↗</span></div>
    </article>`).join("");
}
renderArt();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderArt(btn.dataset.filter);
}));
document.querySelector("#shop-grid").innerHTML = products.map(p=>`
  <article class="product-card"><div class="product-art"><span>${p.mark}</span></div>
  <div class="product-info"><div><h3>${p.name}</h3><p>${p.kind}</p><p>${money(p.price)}</p></div>
  <button class="add-button" data-id="${p.id}">Add +</button></div></article>`).join("");
const overlay=document.querySelector("#cart-overlay"),items=document.querySelector("#cart-items");
function updateCart(){
  document.querySelector("#cart-count").textContent=cart.reduce((n,x)=>n+x.qty,0);
  document.querySelector("#cart-total").textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));
  items.innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><div><strong>${x.name}</strong><small>${money(x.price)} × ${x.qty}</small></div><button class="remove-item" data-remove="${x.id}">Remove</button></div>`).join(""):'<p class="empty-cart">Your bag is currently empty.</p>';
  items.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==b.dataset.remove);updateCart()}));
}
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
document.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>{
  const p=products.find(x=>x.id===btn.dataset.id),found=cart.find(x=>x.id===p.id);
  if(found)found.qty++;else cart.push({...p,qty:1});updateCart();toast("Added to your bag.");
}));
document.querySelector("#open-cart").addEventListener("click",()=>{overlay.hidden=false;document.body.style.overflow="hidden"});
function closeCart(){overlay.hidden=true;document.body.style.overflow=""}
document.querySelector("#close-cart").addEventListener("click",closeCart);
overlay.addEventListener("click",e=>{if(e.target===overlay)closeCart()});
document.querySelector("#checkout").addEventListener("click",()=>{
  if(!cart.length){toast("Your bag is empty.");return}
  const lines=cart.map(x=>`${x.name} — ${x.qty} × ${money(x.price)}`).join("%0D%0A");
  const total=money(cart.reduce((n,x)=>n+x.price*x.qty,0));
  location.href=`mailto:YOUR_EMAIL@example.com?subject=Artwork%20purchase%20inquiry&body=Hello,%20I%27m%20interested%20in%3A%0D%0A${lines}%0D%0A%0D%0ASubtotal%3A%20${encodeURIComponent(total)}%0D%0A%0D%0APlease%20let%20me%20know%20how%20to%20complete%20the%20purchase.`;
});
document.querySelector(".menu-toggle").addEventListener("click",()=>{
  const nav=document.querySelector("#nav"),btn=document.querySelector(".menu-toggle");nav.classList.toggle("open");btn.setAttribute("aria-expanded",nav.classList.contains("open"));
});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
document.querySelector("#year").textContent=new Date().getFullYear();

// CONTACT SETUP: replace these placeholders with your actual email and optional phone number.
const CONTACT_EMAIL="YOUR_EMAIL@example.com";
const CONTACT_PHONE="+10000000000";
document.querySelector("#commission-email").href=`mailto:${CONTACT_EMAIL}?subject=Art%20commission%20inquiry`;
document.querySelector("#commission-phone").href=`sms:${CONTACT_PHONE}`;
document.querySelector("#commission-phone").textContent=CONTACT_PHONE==="+10000000000"?"add your number here":CONTACT_PHONE;
