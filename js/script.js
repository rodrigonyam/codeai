const MENU = [
  {id:1,name:'Sunrise Orange',category:'fresh',desc:'Fresh-squeezed orange with a hint of ginger',price:4.5,ingredients:['orange','ginger']},
  {id:2,name:'Green Glow',category:'fresh',desc:'Kale, apple, cucumber & lemon',price:5.0,ingredients:['kale','apple','cucumber','lemon']},
  {id:3,name:'Berry Bliss',category:'smoothie',desc:'Mixed berries, banana & yogurt',price:6.0,ingredients:['strawberry','blueberry','banana']},
  {id:4,name:'Mango Mania',category:'smoothie',desc:'Mango, pineapple & coconut water',price:6.5,ingredients:['mango','pineapple']},
  {id:5,name:'Protein Booster',category:'boosters',desc:'Whey protein + almond milk booster',price:2.0,ingredients:['protein']},
  {id:6,name:'Ginger Shot',category:'boosters',desc:'Concentrated ginger shot',price:2.5,ingredients:['ginger']}
];

const el = id=>document.getElementById(id);
const menuEl = document.getElementById('menu');
const cartBtn = el('view-cart');
const cartCount = el('cart-count');
const cartPanel = el('cart');
const cartItemsEl = el('cart-items');
const totalEl = el('total');
const clearBtn = el('clear-cart');
const checkoutBtn = el('checkout');
const searchInput = el('search');
const categorySelect = el('category');

let cart = [];

function renderMenu(items){
  menuEl.innerHTML = '';
  items.forEach(it=>{
    const card = document.createElement('article'); card.className='card';
    card.innerHTML = `
      <div>
        <div class="title">${it.name} <span class="pill">$${it.price.toFixed(2)}</span></div>
        <div class="desc">${it.desc}</div>
      </div>
      <div class="price-row">
        <div class="muted">${it.ingredients.join(', ')}</div>
        <button class="btn" data-id="${it.id}">Add</button>
      </div>`;
    menuEl.appendChild(card);
  });
}

function addToCart(id){
  const item = MENU.find(m=>m.id===+id);
  if(!item) return;
  const existing = cart.find(c=>c.id===item.id);
  if(existing) existing.qty +=1; else cart.push({...item,qty:1});
  persistCart();
  renderCart();
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach(ci=>{
    total += ci.price * ci.qty;
    const li = document.createElement('li');
    li.innerHTML = `<span>${ci.name} x ${ci.qty}</span><span>$${(ci.price*ci.qty).toFixed(2)}</span>`;
    cartItemsEl.appendChild(li);
  });
  totalEl.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function persistCart(){
  try{localStorage.setItem('juice_cart',JSON.stringify(cart));}catch(e){}
}
function loadCart(){
  try{const raw = localStorage.getItem('juice_cart'); if(raw) cart = JSON.parse(raw);}catch(e){cart=[]}
}

document.addEventListener('click',e=>{
  if(e.target.matches('.card .btn')) addToCart(e.target.dataset.id);
});

cartBtn.addEventListener('click',()=>{
  const hidden = cartPanel.classList.toggle('hidden');
  cartPanel.setAttribute('aria-hidden', hidden? 'true':'false');
});
clearBtn.addEventListener('click',()=>{cart=[];persistCart();renderCart();});
checkoutBtn.addEventListener('click',()=>{alert('Checkout demo — implement backend to process orders.');});

function applyFilters(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const items = MENU.filter(i=>{
    const matchesQ = q==='' || i.name.toLowerCase().includes(q) || i.ingredients.join(' ').includes(q) || i.desc.toLowerCase().includes(q);
    const matchesCat = cat==='all' || i.category===cat;
    return matchesQ && matchesCat;
  });
  renderMenu(items);
}

searchInput.addEventListener('input',applyFilters);
categorySelect.addEventListener('change',applyFilters);

// init
loadCart(); renderCart(); renderMenu(MENU);
