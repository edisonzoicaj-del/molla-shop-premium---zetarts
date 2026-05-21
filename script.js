const phone = "+355682048887";
const products = [
  {cat:"iphone", name:"iPhone 16 Pro Max", specs:"256GB · Natural Titanium", price:"From €1,249", type:"phone"},
  {cat:"iphone", name:"iPhone 16 Pro", specs:"128GB · Desert Titanium", price:"From €1,099", type:"phone"},
  {cat:"iphone", name:"iPhone 16 Plus", specs:"128GB · Ultramarine", price:"From €899", type:"phone"},
  {cat:"iphone", name:"iPhone 16", specs:"128GB · Black", price:"From €799", type:"phone"},
  {cat:"iphone", name:"iPhone 15 Pro Max", specs:"256GB · Blue Titanium", price:"Ask availability", type:"phone"},
  {cat:"airpods", name:"AirPods Pro 2", specs:"USB‑C · Active Noise Cancellation", price:"From €249", type:"airpods"},
  {cat:"airpods", name:"AirPods Max", specs:"Space Black · Premium Audio", price:"From €579", type:"airpods"},
  {cat:"watch", name:"Apple Watch Ultra", specs:"Titanium · Ocean Band", price:"From €799", type:"watch"},
  {cat:"watch", name:"Apple Watch Series 10", specs:"GPS · Jet Black", price:"From €429", type:"watch"},
  {cat:"macbook", name:"MacBook Air M3", specs:"13-inch · 8GB · 256GB", price:"From €1,099", type:"mac"},
  {cat:"macbook", name:"MacBook Pro M4", specs:"14-inch · 16GB · 512GB", price:"From €1,899", type:"mac"},
  {cat:"accessories", name:"MagSafe Essentials", specs:"Cases · Chargers · AirTag", price:"Ask availability", type:"airpods"}
];
function waLink(product){
  const msg = product ? `Hi Molla Shop, I want to reserve the ${product.name} ${product.specs}. Is it available today?` : `Hi Molla Shop, I want to order an original Apple product. Can you help me?`;
  return `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
}
const grid = document.getElementById('productGrid');
products.forEach((p,i)=>{
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  card.id = i===0 ? 'iphone' : p.cat;
  const visualClass = p.type === 'phone' ? 'mini-device' : p.type === 'mac' ? 'mini-mac' : p.type === 'watch' ? 'mini-watch' : 'mini-airpods';
  card.innerHTML = `<div class="product-visual"><div class="${visualClass}"></div></div><div><div class="badges"><span>Europe CE</span><span>Apple Warranty</span><span>Verified</span></div><h3>${p.name}</h3><p class="specs">${p.specs}</p><div class="price">${p.price}</div><a class="wa-product" href="${waLink(p)}" target="_blank" rel="noopener">Reserve on WhatsApp</a></div>`;
  grid.appendChild(card);
});
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('preloader').classList.add('hide'),700));
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waLink();a.target='_blank';a.rel='noopener'});
const io = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('active')}),{threshold:.13});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
window.addEventListener('scroll',()=>{
  const y = window.scrollY;
  document.querySelectorAll('.floating').forEach((el,idx)=>{el.style.transform = `translate3d(0,${y * (0.015 + idx*.004)}px,0)`});
});
