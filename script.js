const WA_NUMBER = "To be Provided Soon";
const products = [
 {id:1,cat:"paper",brand:"Paper Nest",name:"Pastel Notebook Set",desc:"A set of 3 pretty notebooks for your ideas.",price:249,img:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80"},
 {id:2,cat:"paper",brand:"Paper Nest",name:"Everyday Pen Pack",desc:"Smooth-writing pens for work and study.",price:99,img:"https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=700&q=80"},
 {id:3,cat:"paper",brand:"Paper Nest",name:"Pencil & Eraser Kit",desc:"A handy stationery kit for little creators.",price:129,img:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80"},
 {id:4,cat:"paper",brand:"Paper Nest",name:"Desk Essentials Set",desc:"Useful office stationery for your desk.",price:399,img:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80"},
 {id:5,cat:"pali",brand:"Pali Collection",name:"Floral Double Bedsheet",desc:"A lovely print to refresh your bedroom.",price:899,img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80"},
 {id:6,cat:"pali",brand:"Pali Collection",name:"Cushion Cover Pair",desc:"Soft decorative covers for a cozy corner.",price:349,img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80"},
 {id:7,cat:"pali",brand:"Pali Collection",name:"Everyday Kitchen Set",desc:"Simple and useful kitchen accessories.",price:499,img:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80"},
 {id:8,cat:"pali",brand:"Pali Collection",name:"Comfort Lounge Wear",desc:"Easy-going clothing for relaxed days.",price:699,img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80"},
 {id:9,cat:"cuddle",brand:"Cuddle Cub",name:"Classic Teddy Bear",desc:"A soft cuddly friend for every age.",price:599,img:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=80"},
 {id:10,cat:"cuddle",brand:"Cuddle Cub",name:"Cute Bunny Plush",desc:"An adorable plush companion to hug.",price:449,img:"https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80"},
 {id:11,cat:"cuddle",brand:"Cuddle Cub",name:"Cartoon Buddy Plush",desc:"A playful character-inspired soft toy.",price:549,img:"https://images.unsplash.com/photo-1562040506-a9b32cb51b94?auto=format&fit=crop&w=700&q=80"},
 {id:12,cat:"cuddle",brand:"Cuddle Cub",name:"Mini Cuddle Cub",desc:"A little pocket-sized bundle of joy.",price:299,img:"https://images.unsplash.com/photo-1612404730960-5c71577fca11?auto=format&fit=crop&w=700&q=80"},
 {id:13,cat:"choco",brand:"Choco Bliss",name:"Homemade Chocolate Bites",desc:"Small-batch chocolate treats for sweet moments.",price:249,img:"https://images.unsplash.com/photo-1548907040-4d42c2f4b4f5?auto=format&fit=crop&w=700&q=80"},
 {id:14,cat:"choco",brand:"Choco Bliss",name:"Assorted Truffle Box",desc:"A delightful assortment of chocolate truffles.",price:399,img:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=700&q=80"},
 {id:15,cat:"choco",brand:"Choco Bliss",name:"Dark Chocolate Slabs",desc:"Rich homemade-style dark chocolate treats.",price:299,img:"https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=700&q=80"},
 {id:16,cat:"choco",brand:"Choco Bliss",name:"Chocolate Gift Hamper",desc:"A sweet little gift for someone special.",price:699,img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80"}
];
let cart = {};
const grid=document.getElementById("productGrid"), cartDrawer=document.getElementById("cartDrawer"), backdrop=document.getElementById("backdrop");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(filter="all"){
 const list=filter==="all"?products:products.filter(p=>p.cat===filter);
 grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.brand}</span></div><div class="product-info"><span class="product-brand">${p.brand}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">＋ Add</button></div></div></article>`).join("");
}
function add(id){cart[id]=(cart[id]||0)+1;updateCart();toast("Added to your Your Cart ♡")}
function updateCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0),count=entries.reduce((s,[,q])=>s+q,0),total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id==id);return `<div class="cart-row"><div><strong>${p.name}</strong><small>${p.brand} · ${money(p.price)} each</small></div><div class="quantity"><button data-qty="${id}" data-delta="-1">−</button><span>${q}</span><button data-qty="${id}" data-delta="1">+</button></div></div>`}).join(""):`<p class="empty-cart">Your Your Cart is waiting for something lovely. ♡</p>`;
}
function openCart(){cartDrawer.classList.add("open");backdrop.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
let toastTimer;function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1900)}
document.addEventListener("click",e=>{
 const addBtn=e.target.closest("[data-add]");if(addBtn)add(Number(addBtn.dataset.add));
 const qty=e.target.closest("[data-qty]");if(qty){const id=qty.dataset.qty;cart[id]=(cart[id]||0)+Number(qty.dataset.delta);if(cart[id]<=0)delete cart[id];updateCart()}
 const brand=e.target.closest("[data-category]");if(brand){setFilter(brand.dataset.category);document.getElementById("shop").scrollIntoView({behavior:"smooth"})}
 const filter=e.target.closest("[data-filter]");if(filter)setFilter(filter.dataset.filter);
});
function setFilter(f){document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));const names={all:"Shop the collections",paper:"Paper Nest",pali:"Pali Collection",cuddle:"Cuddle Cub",choco:"Choco Bliss"};document.getElementById("shopTitle").textContent=names[f];document.getElementById("shopSubtitle").textContent=f==="all"?"Little finds, lovely prices.":"A little collection of things to love.";renderProducts(f)}
document.getElementById("showAll").addEventListener("click",()=>setFilter("all"));
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);backdrop.addEventListener("click",closeCart);
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const entries=Object.entries(cart).filter(([,q])=>q>0);if(!entries.length){toast("Your Your Cart is empty");return}
 const name=document.getElementById("customerName").value.trim(),address=document.getElementById("customerAddress").value.trim();if(!name||!address)return;
 const lines=entries.map(([id,q])=>{const p=products.find(x=>x.id==id);return `• ${p.name} (${p.brand}) x ${q} = ${money(p.price*q)}`});
 const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0);
 const message=`Hello Our Cozy Shop! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nName: ${name}\nDelivery address: ${address}\n\nPlease confirm availability and delivery charges.`;
 window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();updateCart();
