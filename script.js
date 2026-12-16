
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.textContent = open ? '✕' : '☰';
  });
}
const search = document.getElementById('productSearch');
const filter = document.getElementById('categoryFilter');
const grid = document.getElementById('productGrid');
const empty = document.getElementById('emptyState');
if (search && grid) {
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const cat = filter ? filter.value : '';
    let visible = 0;
    grid.querySelectorAll('.product-card').forEach(card => {
      const matchName = card.dataset.name.includes(q);
      const matchCat = !cat || card.dataset.category === cat;
      const show = matchName && matchCat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  search.addEventListener('input', apply);
  if (filter) filter.addEventListener('change', apply);
}

/* ---------- CART ---------- */
const CART_KEY='ocs_cart_v1';
const cartDrawer=document.getElementById('cartDrawer');
const cartOverlay=document.getElementById('cartOverlay');
const cartItemsEl=document.getElementById('cartItems');
const cartTotalEl=document.getElementById('cartTotal');
const cartCountEl=document.getElementById('cartCount');
const checkoutModal=document.getElementById('checkoutModal');

function getCart(){
  try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch(e){return []}
}
function saveCart(cart){
  localStorage.setItem(CART_KEY,JSON.stringify(cart));
  renderCart();
}
function money(n){return '₹'+Number(n).toLocaleString('en-IN')}
function cartTotal(cart){return cart.reduce((s,i)=>s+i.price*i.qty,0)}
function openCart(){
  if(!cartDrawer)return;
  cartDrawer.classList.add('open');cartOverlay.classList.add('open');
  cartDrawer.setAttribute('aria-hidden','false');
}
function closeCart(){
  cartDrawer.classList.remove('open');cartOverlay.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden','true');
}
function renderCart(){
  if(!cartItemsEl)return;
  const cart=getCart();
  const count=cart.reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('#cartCount').forEach(el=>el.textContent=count);
  if(!cart.length){
    cartItemsEl.innerHTML='<div class="cart-empty"><span>🛒</span><p>Your cart is empty.</p><p style="font-size:.75rem">Koi product pasand aaye to “Add to Cart” dabao.</p></div>';
    if(cartTotalEl)cartTotalEl.textContent='₹0';
    return;
  }
  cartItemsEl.innerHTML=cart.map((it,i)=>`
    <div class="cart-item">
      <div class="cart-thumb" style="background-image:url('${it.image||''}')"></div>
      <div>
        <h4>${it.name}</h4>
        <small>${it.brand}</small>
        <strong>${money(it.price)}</strong>
        <div class="qty-row">
          <button class="qty-btn" data-act="minus" data-i="${i}">−</button>
          <span class="qty-val">${it.qty}</span>
          <button class="qty-btn" data-act="plus" data-i="${i}">+</button>
        </div>
        <button class="item-remove" data-act="remove" data-i="${i}">Remove</button>
      </div>
      <strong>${money(it.price*it.qty)}</strong>
    </div>`).join('');
  if(cartTotalEl)cartTotalEl.textContent=money(cartTotal(cart));
}
document.addEventListener('click',e=>{
  const add=e.target.closest('.add-cart');
  if(add){
    const card=add.closest('.product-card');
    const visual=card?.querySelector('.product-visual');
    const bg=visual?.style.backgroundImage||'';
    const match=bg.match(/url\(["']?(.*?)["']?\)/);
    const item={
      id:(add.dataset.brand||'')+'::'+(add.dataset.name||''),
      name:add.dataset.name||'Product',
      price:Number(add.dataset.price||0),
      brand:add.dataset.brand||'Our Cozy Shop',
      image:match?match[1]:'',
      qty:1
    };
    const cart=getCart();
    const found=cart.find(x=>x.id===item.id);
    if(found){found.qty+=1}else{cart.push(item)}
    saveCart(cart);
    add.textContent='Added ✓';
    setTimeout(()=>add.textContent='Add to Cart',900);
    openCart();
    return;
  }
  const q=e.target.closest('[data-act]');
  if(q){
    const cart=getCart();const i=Number(q.dataset.i);
    if(q.dataset.act==='plus')cart[i].qty+=1;
    if(q.dataset.act==='minus')cart[i].qty=Math.max(1,cart[i].qty-1);
    if(q.dataset.act==='remove')cart.splice(i,1);
    saveCart(cart);
  }
});
const cartOpenBtn=document.getElementById('cartToggle');
if(cartOpenBtn)cartOpenBtn.addEventListener('click',openCart);
const cartCloseBtn=document.getElementById('cartClose');
if(cartCloseBtn)cartCloseBtn.addEventListener('click',closeCart);
if(cartOverlay)cartOverlay.addEventListener('click',closeCart);

const checkoutBtn=document.getElementById('checkoutBtn');
if(checkoutBtn)checkoutBtn.addEventListener('click',()=>{
  const cart=getCart();
  if(!cart.length){alert('Your cart is empty. Pehle koi product add karo.');return;}
  closeCart();
  checkoutModal.classList.add('open');checkoutModal.setAttribute('aria-hidden','false');
});
const checkoutClose=document.getElementById('checkoutClose');
if(checkoutClose)checkoutClose.addEventListener('click',()=>{
  checkoutModal.classList.remove('open');checkoutModal.setAttribute('aria-hidden','true');
});
if(checkoutModal)checkoutModal.addEventListener('click',e=>{
  if(e.target===checkoutModal){checkoutModal.classList.remove('open');checkoutModal.setAttribute('aria-hidden','true')}
});
const checkoutForm=document.getElementById('checkoutForm');
if(checkoutForm)checkoutForm.addEventListener('submit',e=>{
  e.preventDefault();
  const cart=getCart();
  if(!cart.length){alert('Your cart is empty.');return;}
  const name=document.getElementById('custName').value.trim();
  const phone=document.getElementById('custPhone').value.trim();
  const address=document.getElementById('custAddress').value.trim();
  const note=document.getElementById('custNote').value.trim();
  let msg='Hello Our Cozy Shop! I want to place an order.\n\n';
  cart.forEach((it,i)=>{
    msg+=`${i+1}. ${it.name} — ${it.brand}\n   Qty: ${it.qty} × ${money(it.price)} = ${money(it.price*it.qty)}\n`;
  });
  msg+=`\nTotal: ${money(cartTotal(cart))}\n\n`;
  msg+=`Name: ${name}\nPhone: ${phone}\nAddress: ${address}\n`;
  if(note)msg+=`Note: ${note}\n`;
  msg+='\nPlease confirm availability and delivery details.';
  const url='https://wa.me/919312036860?text='+encodeURIComponent(msg);
  window.open(url,'_blank');
  localStorage.removeItem(CART_KEY);
  renderCart();
  checkoutModal.classList.remove('open');
  checkoutForm.reset();
});
renderCart();
