import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Clock3, Flame, Instagram, MapPin, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Truck, X } from 'lucide-react';

const categories = ['Todos','Hambúrgueres','Batatas','Combos','Bebidas','Sobremesas'];
const emptyProducts = [];
const money = value => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value);

function App(){
  const [active,setActive] = useState('Todos');
  const [search,setSearch] = useState('');
  const [cart,setCart] = useState([]);
  const [cartOpen,setCartOpen] = useState(false);
  const [mobileOpen,setMobileOpen] = useState(false);
  const [tracking,setTracking] = useState(false);
  const [trackingCode,setTrackingCode] = useState('');
  const [toast,setToast] = useState('');
  const products = emptyProducts;
  const filtered = useMemo(()=>products.filter(p=>(active==='Todos'||p.category===active)&&p.name.toLowerCase().includes(search.toLowerCase())),[active,search]);
  const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  const notify = msg => { setToast(msg); window.setTimeout(()=>setToast(''),2600); };
  const add = product => { setCart(old=>{const found=old.find(i=>i.id===product.id);return found?old.map(i=>i.id===product.id?{...i,qty:i.qty+1}:i):[...old,{...product,qty:1}]}); notify('Adicionado ao carrinho'); };
  const changeQty = (id,delta)=>setCart(old=>old.map(i=>i.id===id?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0));
  const goMenu = ()=>document.getElementById('cardapio')?.scrollIntoView({behavior:'smooth'});
  return <div className="app-shell">
    <div className="topline"><span><Flame size={13}/> FEITO NA CHAPA. SERVIDO COM ATITUDE.</span><span className="topline-right">SABOR DE REALEZA <span className="top-dot">✦</span> ROYAL BURGER</span></div>
    <header className="header">
      <a className="brand" href="#"><span className="crown">♛</span><span>ROYAL<span className="brand-yellow">BURGER</span><small>SMASH • GRILL • GOOD VIBES</small></span></a>
      <nav className={mobileOpen?'nav nav-open':'nav'}><a href="#inicio" onClick={()=>setMobileOpen(false)}>Início</a><a href="#cardapio" onClick={()=>setMobileOpen(false)}>Cardápio</a><a href="#experiencia" onClick={()=>setMobileOpen(false)}>Nossa vibe</a><button className="nav-track" onClick={()=>{setTracking(true);setMobileOpen(false)}}>Acompanhar pedido <ArrowUpRight size={15}/></button></nav>
      <div className="header-actions"><button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/><span>Meu pedido</span><b>{cart.reduce((s,i)=>s+i.qty,0)}</b></button><button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Abrir menu">{mobileOpen?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hero" id="inicio">
        <div className="hero-grain"></div><div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> A REALEZA DO SABOR <Sparkles size={14}/></div>
          <h1>SEU PRÓXIMO<br/>HAMBÚRGUER<br/><em>FAVORITO</em><br/>ESTÁ AQUI<span className="yellow-period">.</span></h1>
          <p>Ingredientes selecionados, sabor de verdade e uma experiência digna da realeza.</p>
          <div className="hero-actions"><button className="button-primary" onClick={goMenu}>VER CARDÁPIO <ArrowRight size={18}/></button><button className="button-ghost" onClick={goMenu}>FAZER MEU PEDIDO <span>↗</span></button></div>
          <div className="hero-proof"><div className="proof-icon"><BadgeCheck size={17}/></div><div><b>RESPEITO AO SABOR</b><small>Cada detalhe merece atenção.</small></div><div className="proof-divider"></div><div><b>FEITO NA HORA</b><small>Do nosso fogo pra sua mesa.</small></div></div>
        </div>
        <div className="hero-art" aria-label="Hambúrguer artesanal em destaque">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-splash"></div>
          <div className="hero-burger-wrap"><img className="hero-burger" src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1100&q=90" alt="Hambúrguer artesanal suculento"/></div>
          <div className="float-tag tag-top"><span>✦</span> SABOR SEM LIMITES</div><div className="float-tag tag-bottom"><b>100%</b><span>VONTADE DE REPETIR</span></div>
          <div className="ingredient ingredient-a">✦</div><div className="ingredient ingredient-b">✺</div><div className="ingredient ingredient-c">✧</div>
        </div>
        <div className="hero-bottom"><span>DESLIZE PARA DESCOBRIR</span><ArrowDown size={15}/><span className="hero-index">01 / 04</span></div>
      </section>
      <section className="ticker" aria-label="Manifesto"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>NÃO É SÓ HAMBÚRGUER <b>✦</b> É ROYAL BURGER <b>✦</b> SABOR QUE REINA <b>✦</b></span>)}</div></section>
      <section className="menu-section section-pad" id="cardapio">
        <div className="section-heading"><div><div className="eyebrow dark-eyebrow"><span className="eyebrow-line"></span> ESCOLHA SEU REINADO</div><h2>O CARDÁPIO<br/><em>É TODO SEU.</em></h2></div><p>Seu desejo dá as ordens.<br/>A gente cuida do sabor.</p></div>
        <div className="menu-toolbar"><div className="category-list">{categories.map(c=><button key={c} className={active===c?'category active':'category'} onClick={()=>setActive(c)}>{c}</button>)}</div><label className="search-box"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar no cardápio"/></label></div>
        {filtered.length===0?<div className="empty-menu"><div className="empty-icon">♛</div><span className="empty-kicker">O BANQUETE ESTÁ SENDO PREPARADO</span><h3>EM BREVE, <em>SEU FAVORITO.</em></h3><p>Estamos organizando nosso cardápio. Os produtos, ingredientes e preços serão publicados pela equipe da Royal Burger.</p><button className="button-dark" onClick={()=>notify('Cardápio em atualização')}>AVISE-ME QUANDO ESTIVER PRONTO <ArrowRight size={16}/></button></div>:<div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><img src={p.image} alt={p.name}/><div className="product-info"><span>{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-bottom"><b>{money(p.price)}</b><button onClick={()=>add(p)}><Plus size={16}/> ADICIONAR</button></div></div></article>)}</div>}
        <div className="menu-footnote"><span>✦</span> Cardápio e valores serão atualizados pela equipe da loja.</div>
      </section>
      <section className="experience" id="experiencia"><div className="experience-image"><img src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1100&q=85" alt="Hambúrguer artesanal servido"/><div className="image-stamp">ROYAL<br/>TASTE<br/><span>✦</span></div></div><div className="experience-copy"><div className="eyebrow"><span className="eyebrow-line"></span> NÃO SE CONTENTЕ COM O COMUM</div><h2>O TRONO<br/>É DE QUEM<br/><em>AMA SABOR.</em></h2><p>A Royal Burger nasceu para transformar aquela vontade de hambúrguer em um momento especial. Muito sabor, personalidade e uma experiência feita para ficar na memória.</p><div className="experience-points"><div><Flame/><span><b>PERSONALIDADE</b><small>Uma marca com atitude.</small></span></div><div><Sparkles/><span><b>CAPRICHO EM CADA DETALHE</b><small>Qualidade do começo ao fim.</small></span></div></div><button className="button-primary" onClick={goMenu}>EXPLORAR CARDÁPIO <ArrowRight size={18}/></button></div></section>
      <section className="order-band"><div><span>SEU MOMENTO ROYAL COMEÇA AQUI</span><h2>BATEU A FOME?<br/><em>CHAMA A REALEZA.</em></h2></div><button className="button-light" onClick={goMenu}>ESCOLHER MEU PEDIDO <ArrowUpRight/></button><div className="band-star">✳</div></section>
    </main>
    <footer className="footer"><a className="brand" href="#"><span className="crown">♛</span><span>ROYAL<span className="brand-yellow">BURGER</span><small>SMASH • GRILL • GOOD VIBES</small></span></a><span>© {new Date().getFullYear()} ROYAL BURGER. TODOS OS DIREITOS RESERVADOS.</span><div><a href="#inicio">VOLTAR AO TOPO ↑</a><a aria-label="Instagram" href="#" onClick={e=>e.preventDefault()}><Instagram size={17}/></a></div></footer>
    <a className="whatsapp-float" href="https://wa.me/5562994897943?text=Ol%C3%A1%2C%20Royal%20Burger!%20Gostaria%20de%20fazer%20um%20pedido." target="_blank" rel="noreferrer" aria-label="WhatsApp">✆</a>
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span>ROYAL BURGER</span><h3>SEU PEDIDO</h3></div><button onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={36}/><h4>Seu trono está vazio.</h4><p>Adicione seus favoritos do cardápio.</p><button className="button-primary" onClick={()=>{setCartOpen(false);goMenu()}}>VER CARDÁPIO</button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.id}><div><b>{i.name}</b><small>{money(i.price)}</small></div><div className="qty"><button onClick={()=>changeQty(i.id,-1)}><Minus size={13}/></button>{i.qty}<button onClick={()=>changeQty(i.id,1)}><Plus size={13}/></button></div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><button className="button-primary checkout-button" onClick={()=>notify('Checkout será ativado após configurar o backend e os pagamentos.')}>CONTINUAR PARA CHECKOUT <ArrowRight/></button></>}</aside></div>}
    {tracking&&<div className="overlay" onClick={()=>setTracking(false)}><div className="tracking-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setTracking(false)}><X/></button><div className="eyebrow dark-eyebrow"><span className="eyebrow-line"></span> FIQUE POR DENTRO</div><h3>ACOMPANHE SEU <em>PEDIDO.</em></h3><p>Digite o código recebido após finalizar sua compra.</p><form onSubmit={e=>{e.preventDefault();notify('O acompanhamento ficará disponível após a ativação do sistema de pedidos.')}}><input value={trackingCode} onChange={e=>setTrackingCode(e.target.value)} placeholder="Código do pedido"/><button className="button-dark">CONSULTAR <ArrowRight size={16}/></button></form></div></div>}
    {toast&&<div className="toast">{toast}</div>}
  </div>;
}
export default App;