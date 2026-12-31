/* ============ DATOS ============ */
const CATS = {
  herramientas:"🔧 Herramientas",
  plomeria:"🚿 Plomería",
  electricidad:"⚡ Electricidad",
  general:"🔩 General",
  bano:"🏠 Baño/Cocina",
  varios:"📦 Varios"
};

const PRODUCTOS = [
  // HERRAMIENTAS
  {n:"Alambre de amarrar cabilla",p:850,c:"herramientas"},
  {n:"Ángulo sencilla",p:1600,c:"herramientas"},
  {n:"Barrena de hierro",p:1800,c:"herramientas"},
  {n:"Barrena tugsteno",p:1450,c:"herramientas"},
  {n:"Brocha 1\"",p:370,c:"herramientas"},
  {n:"Brocha 2\"",p:100,c:"herramientas"},
  {n:"Brocha 3\"",p:100,c:"herramientas"},
  {n:"Brocha 4\"",p:800,c:"herramientas"},
  {n:"Brocha 5\"",p:1500,c:"herramientas"},
  {n:"Cautín",p:1850,c:"herramientas"},
  {n:"Cepillo alambre",p:1000,c:"herramientas"},
  {n:"Cinta métrica",p:1350,c:"herramientas"},
  {n:"Destornilladores",p:100,c:"herramientas"},
  {n:"Disco cierra",p:1350,c:"herramientas"},
  {n:"Disco cierra grande",p:100,c:"herramientas"},
  {n:"Disco corte 115",p:280,c:"herramientas"},
  {n:"Disco desbaste",p:1650,c:"herramientas"},
  {n:"Disco mil hoja",p:100,c:"herramientas"},
  {n:"Disco porcelanato",p:2200,c:"herramientas"},
  {n:"Disco tugsteno",p:1750,c:"herramientas"},
  {n:"Espiga",p:650,c:"herramientas"},
  {n:"Expansores metálicos",p:300,c:"herramientas"},
  {n:"Extensión",p:100,c:"herramientas"},
  {n:"Ganzo meseta",p:3500,c:"herramientas"},
  {n:"Ganzo movible meseta",p:5500,c:"herramientas"},
  {n:"Ganzo movible pared",p:5350,c:"herramientas"},
  {n:"Llave ángulo doble",p:1650,c:"herramientas"},
  {n:"Llave rosca manguera",p:1750,c:"herramientas"},
  {n:"Pesa digital",p:3000,c:"herramientas"},
  {n:"Varilla soldar",p:60,c:"herramientas"},
  {n:"Cheque sinterina 1\"",p:100,c:"herramientas"},

  // PLOMERÍA
  {n:"Codo 1\"",p:600,c:"plomeria"},
  {n:"Codo 3/4",p:100,c:"plomeria"},
  {n:"Codo 3/4 agua de La Habana",p:2850,c:"plomeria"},
  {n:"Codo 1/2",p:150,c:"plomeria"},
  {n:"Codo 1/2 agua de La Habana",p:2850,c:"plomeria"},
  {n:"Codo de 50",p:550,c:"plomeria"},
  {n:"Enlace 3/4 agua de La Habana",p:1500,c:"plomeria"},
  {n:"Enlace 1/2 agua de La Habana",p:1300,c:"plomeria"},
  {n:"Flotante 1/2",p:2700,c:"plomeria"},
  {n:"Flotante eléctrico",p:2900,c:"plomeria"},
  {n:"Latidillo 1/2 a 1/2",p:1250,c:"plomeria"},
  {n:"Llave paso 1\" metálica",p:3500,c:"plomeria"},
  {n:"Llave paso 1/2 agua de La Habana",p:2800,c:"plomeria"},
  {n:"Llave paso 1/2 metálica",p:2700,c:"plomeria"},
  {n:"Llave paso 1/2 plástica",p:470,c:"plomeria"},
  {n:"Llave paso 3/4 agua de La Habana",p:2900,c:"plomeria"},
  {n:"Llave paso 3/4 metálica",p:3000,c:"plomeria"},
  {n:"Llave paso 3/4 plástica",p:1250,c:"plomeria"},
  {n:"Llave empotrada 1/2",p:100,c:"plomeria"},
  {n:"Machito 1/2 agua de La Habana",p:1200,c:"plomeria"},
  {n:"Machito 3/4 agua de La Habana",p:1250,c:"plomeria"},
  {n:"Manguera de agua",p:5500,c:"plomeria"},
  {n:"Manguera desagüe lavadora",p:2650,c:"plomeria"},
  {n:"Manguera gas",p:550,c:"plomeria"},
  {n:"Niple 3/4",p:270,c:"plomeria"},
  {n:"Niple 1/2",p:100,c:"plomeria"},
  {n:"Nudo 1/2",p:280,c:"plomeria"},
  {n:"Nudo 3/4",p:100,c:"plomeria"},
  {n:"Reducido 3/4 - 1/2",p:100,c:"plomeria"},
  {n:"Rosca manguera tiro rápido",p:2800,c:"plomeria"},
  {n:"Salida tanque 1/2",p:100,c:"plomeria"},
  {n:"Salida tanque 3/4",p:100,c:"plomeria"},
  {n:"Salida tanque 1\"",p:100,c:"plomeria"},
  {n:"T 1\" agua de La Habana",p:100,c:"plomeria"},
  {n:"T de 50",p:100,c:"plomeria"},
  {n:"T de 1\"",p:100,c:"plomeria"},
  {n:"T de 1/2",p:260,c:"plomeria"},
  {n:"T de 1/2 agua de La Habana",p:2850,c:"plomeria"},
  {n:"T de 3/4",p:100,c:"plomeria"},
  {n:"T de 3/4 agua de La Habana",p:2900,c:"plomeria"},
  {n:"Tapa 3/4",p:100,c:"plomeria"},
  {n:"Tapón 1/2",p:100,c:"plomeria"},
  {n:"Teflón",p:550,c:"plomeria"},
  {n:"Tubería termo 1/2",p:3000,c:"plomeria"},
  {n:"Tubo de 20",p:1100,c:"plomeria"},
  {n:"Tubo de 40",p:1500,c:"plomeria"},
  {n:"Universal 1\"",p:1150,c:"plomeria"},
  {n:"Universal 1/2",p:450,c:"plomeria"},
  {n:"Universal 3/4",p:1000,c:"plomeria"},
  {n:"Busi 3/4 a 1/2",p:270,c:"plomeria"},
  {n:"Brida",p:800,c:"plomeria"},

  // ELECTRICIDAD
  {n:"Bombillo",p:600,c:"electricidad"},
  {n:"Cable C-C",p:1200,c:"electricidad"},
  {n:"Cable V8",p:1000,c:"electricidad"},
  {n:"Cable tipo C",p:1000,c:"electricidad"},
  {n:"Cajita eléctrica",p:100,c:"electricidad"},
  {n:"Interruptor doble",p:1250,c:"electricidad"},
  {n:"Interruptor sencillo",p:1150,c:"electricidad"},
  {n:"Pila 2ble A",p:100,c:"electricidad"},
  {n:"Teipe eléctrico",p:1200,c:"electricidad"},
  {n:"Toma combinado",p:1100,c:"electricidad"},
  {n:"Toma criollo",p:100,c:"electricidad"},
  {n:"Toma 20 amp",p:1400,c:"electricidad"},
  {n:"Toma doble",p:1250,c:"electricidad"},
  {n:"Toma exterior",p:1050,c:"electricidad"},
  {n:"Voltaje 110",p:4250,c:"electricidad"},
  {n:"Plín",p:1150,c:"electricidad"},
  {n:"Breque doble 32",p:3450,c:"electricidad"},
  {n:"Breque doble 63",p:3700,c:"electricidad"},
  {n:"Breque doble 40",p:3650,c:"electricidad"},
  {n:"Breque sencillo 20",p:2450,c:"electricidad"},
  {n:"Breque sencillo 32",p:2450,c:"electricidad"},
  {n:"Breque sencillo 40",p:2550,c:"electricidad"},
  {n:"Brequera doble",p:100,c:"electricidad"},
  {n:"Brequera sencilla",p:100,c:"electricidad"},

  // GENERAL
  {n:"Antena",p:1350,c:"general"},
  {n:"Antizizalla",p:4000,c:"general"},
  {n:"Bisagra",p:1750,c:"general"},
  {n:"Candado alarma",p:5500,c:"general"},
  {n:"Candado grande",p:100,c:"general"},
  {n:"Candado mediano",p:100,c:"general"},
  {n:"Cifa acordeón chica",p:1370,c:"general"},
  {n:"Cifa de vaso",p:1800,c:"general"},
  {n:"Cifa gorda de acordeón",p:1950,c:"general"},
  {n:"Cifa plástica de piso",p:100,c:"general"},
  {n:"Silicona temperatura",p:500,c:"general"},
  {n:"Cinta adhesiva",p:870,c:"general"},
  {n:"Cintillo",p:100,c:"general"},
  {n:"Herraje palanca",p:2000,c:"general"},
  {n:"Picaporte dorado",p:4500,c:"general"},
  {n:"Plastiloka",p:2500,c:"general"},
  {n:"Roscachapa",p:100,c:"general"},
  {n:"Semento blanco",p:3200,c:"general"},
  {n:"Spray blanco",p:3550,c:"general"},
  {n:"Spray silicona",p:2050,c:"general"},
  {n:"Spray negro",p:3900,c:"general"},

  // BAÑO / COCINA
  {n:"Ducha de aseo",p:2300,c:"bano"},
  {n:"Ducha de teléfono",p:100,c:"bano"},
  {n:"Mescladora de lavamano",p:100,c:"bano"},
  {n:"Pila lavamano",p:3900,c:"bano"},
  {n:"Pila lavamano plástica",p:100,c:"bano"},
  {n:"Pila plástica",p:100,c:"bano"},
  {n:"Pila recta de fregadero",p:3400,c:"bano"},
  {n:"Regilla de piso",p:1800,c:"bano"},

  // VARIOS
  {n:"Adaptador de corriente",p:400,c:"varios"},
  {n:"Adaptador de gas",p:1100,c:"varios"},
  {n:"Cable iPhone",p:100,c:"varios"},
  {n:"Lámpara recargable",p:100,c:"varios"},
  {n:"Lámpara de 20",p:2100,c:"varios"},
  {n:"Presinta aire acondicionado",p:100,c:"varios"}
];

/* ============ ESTADO ============ */
let activeCat = "all";
let query = "";
let cart = JSON.parse(localStorage.getItem("fe_cart") || "{}");
let cartHistory = JSON.parse(localStorage.getItem("fe_history") || "[]");

/* ============ HELPERS ============ */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const fmt = n => {
  if (typeof n !== "number" || isNaN(n)) return "$100";
  return "$" + n.toLocaleString("es-CU") + " CUP";
};
const priceText = p => {
  if (typeof p === "number" && !isNaN(p)) return {t: fmt(p), cls:""};
  return {t: fmt(100), cls:""};
};

/* ============ TABS ============ */
function renderTabs(){
  const wrap = document.getElementById("tabs");
  wrap.innerHTML = "";
  const all = {id:"all", label:"🛒 Todos"};
  [all, ...Object.entries(CATS).map(([id,label])=>({id,label}))].forEach(c=>{
    const b = document.createElement("button");
    b.className = "tab" + (activeCat===c.id ? " active":"");
    b.textContent = c.label;
    b.onclick = ()=>{ activeCat = c.id; renderTabs(); render(); };
    wrap.appendChild(b);
  });
}

/* ============ RENDER ============ */
function filtered(){
  let arr = PRODUCTOS;
  if(activeCat !== "all") arr = arr.filter(x=>x.c === activeCat);
  if(query){
    const q = norm(query);
    arr = arr.filter(x => norm(x.n).includes(q));
  }
  return arr;
}

function render(){
  const arr = filtered();
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const info = document.getElementById("info");

  info.innerHTML = `Mostrando <b>${arr.length}</b> producto${arr.length!==1?"s":""}` +
    (activeCat!=="all" ? ` en <b>${CATS[activeCat]}</b>` : "") +
    (query ? ` para "<b>${query}</b>"` : "");

  if(arr.length === 0){
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  const frag = document.createDocumentFragment();
  arr.forEach((p) => {
    const key = p.n;
    const inCart = cart[key] || 0;
    const pt = priceText(p.p);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="cat">${CATS[p.c]}</div>
      <div class="name">${p.n}</div>
      <div class="price">${pt.t}</div>
      <button data-name="${p.n}">${inCart ? `✔ ${inCart} en pedido` : "➕ Agregar"}</button>
    `;
    card.querySelector("button").onclick = () => addToCart(p);
    frag.appendChild(card);
  });
  grid.innerHTML = "";
  grid.appendChild(frag);
}

/* ============ CARRITO ============ */
function addToCart(p){
  cart[p.n] = (cart[p.n]||0) + 1;
  cartHistory.push(p.n);
  saveCart();
  render();
  toast(`Agregado: ${p.n}`);
}

function saveCart(){
  localStorage.setItem("fe_cart", JSON.stringify(cart));
  localStorage.setItem("fe_history", JSON.stringify(cartHistory));
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("badge").textContent = count;
}

function removeLast(){
  if(cartHistory.length === 0){
    toast("No hay productos en el pedido");
    return;
  }
  const lastName = cartHistory.pop();
  if(cart[lastName] > 1) cart[lastName]--;
  else delete cart[lastName];
  saveCart();
  render();
  renderCart();
  toast(`Eliminado: ${lastName}`);
}

function renderCart(){
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("total");
  const keys = Object.keys(cart);
  if(keys.length === 0){
    list.innerHTML = `<p style="text-align:center;color:#6b7280;padding:20px">Tu pedido está vacío.</p>`;
    totalEl.textContent = "$0";
    return;
  }
  let total = 0;
  list.innerHTML = "";
  keys.forEach(name=>{
    const prod = PRODUCTOS.find(x=>x.n===name);
    const qty = cart[name];
    let priceNum = 0, priceLabel = "$100";
    if(prod && typeof prod.p === "number" && !isNaN(prod.p)){
      priceNum = prod.p;
      priceLabel = fmt(prod.p);
    }
    total += priceNum * qty;

    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div style="flex:1">
        <div style="font-weight:600">${name}</div>
        <div style="color:#6b7280;font-size:.78rem">${priceLabel} × ${qty}</div>
      </div>
      <div class="qty">
        <button data-a="-" data-n="${name}">−</button>
        <span>${qty}</span>
        <button data-a="+" data-n="${name}">+</button>
        <button class="del" data-a="x" data-n="${name}">🗑</button>
      </div>
    `;
    list.appendChild(div);
  });
  list.querySelectorAll("button").forEach(b=>{
    b.onclick = ()=>{
      const {a,n} = b.dataset;
      if(a==="-"){ cart[n]--; if(cart[n]<=0) delete cart[n]; }
      if(a==="+"){ cart[n]++; cartHistory.push(n); }
      if(a==="x"){ delete cart[n]; }
      saveCart(); renderCart(); render();
    };
  });
  totalEl.textContent = total > 0 ? fmt(total) : "$0";
}

/* ============ WHATSAPP ============ */
const WA_NUMBER = "53586355";
function sendWhatsApp(){
  const keys = Object.keys(cart);
  if(keys.length === 0){ toast("Tu pedido está vacío"); return; }
  let msg = "🛒 *Pedido — Ferretienda Express*\n\n";
  keys.forEach(name=>{
    const prod = PRODUCTOS.find(x=>x.n===name);
    let price = "$100";
    if(prod && typeof prod.p === "number" && !isNaN(prod.p)) price = fmt(prod.p);
    msg += `• ${name} × ${cart[name]} — ${price}\n`;
  });
  msg += "\nGracias 🙏";
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

/* ============ TOAST ============ */
let toastTimer;
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 1600);
}

/* ============ EVENTOS ============ */
document.getElementById("q").addEventListener("input", e=>{
  clearTimeout(window._qTimer);
  window._qTimer = setTimeout(()=>{
    query = e.target.value.trim();
    render();
  }, 150);
});

document.getElementById("fab").onclick = ()=>{
  renderCart();
  document.getElementById("modal").classList.add("open");
};
document.getElementById("closeM").onclick = ()=>{
  document.getElementById("modal").classList.remove("open");
};
document.getElementById("modal").onclick = e=>{
  if(e.target.id === "modal") document.getElementById("modal").classList.remove("open");
};
document.getElementById("send").onclick = sendWhatsApp;
document.getElementById("clear").onclick = ()=>{
  cart = {}; cartHistory = []; saveCart(); renderCart(); render(); toast("Pedido vaciado");
};

/* ============ BORRAR ÚLTIMO (doble toque en FAB) ============ */
let fabLastTap = 0;
document.getElementById("fab").addEventListener("dblclick", (e)=>{
  e.preventDefault();
  removeLast();
});
document.getElementById("fab").addEventListener("touchend", (e)=>{
  const now = Date.now();
  if(now - fabLastTap < 300){
    e.preventDefault();
    removeLast();
    fabLastTap = 0;
  } else {
    fabLastTap = now;
  }
});

/* ============ INIT ============ */
renderTabs();
render();
saveCart();