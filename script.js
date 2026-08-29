// ---------- In-memory cart (demo only, resets on reload) ----------
window.CART = window.CART || [
  {id:'p1', name:'Ember Polo — Classic Fit', cat:'Polo T-Shirts', price:1299, oldPrice:1599, size:'M', color:'Orange', qty:1, img:'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80'},
  {id:'p5', name:'Blacktop Pullover Hoodie', cat:'Hoodies', price:2499, oldPrice:null, size:'L', color:'Black', qty:1, img:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80'}
];

function cartCount(){
  return window.CART.reduce((s,i)=>s+i.qty,0);
}
function cartSubtotal(){
  return window.CART.reduce((s,i)=>s+i.qty*i.price,0);
}
function money(n){
  return '₹' + n.toLocaleString('en-IN');
}
function updateCartBadge(){
  document.querySelectorAll('.js-cart-count').forEach(el=>{
    el.textContent = cartCount();
  });
}
document.addEventListener('DOMContentLoaded', updateCartBadge);

// ---------- Mobile nav ----------
document.addEventListener('DOMContentLoaded', ()=>{
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav-links');
  if(burger && links){
    burger.addEventListener('click', ()=>{
      const open = links.style.display === 'flex';
      links.style.display = open ? 'none' : 'flex';
      links.style.flexDirection = 'column';
      links.style.position = 'absolute';
      links.style.top = '72px';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = '#F7F4EF';
      links.style.padding = '20px 32px';
      links.style.gap = '18px';
      links.style.borderBottom = '1px solid rgba(13,13,13,0.1)';
    });
  }
});

// ---------- Newsletter ----------
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.newsletter').forEach(form=>{
    const btn = form.querySelector('button');
    btn && btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const input = form.querySelector('input');
      if(input && input.value.trim()){
        btn.textContent = 'Subscribed ✓';
        input.value='';
        setTimeout(()=>{btn.textContent='Subscribe';}, 2200);
      }
    });
  });
});
