"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Search, Leaf, Clock3, Heart, ShoppingBag, Menu, X, Sparkles } from "lucide-react";

const offers = [
  { id: 1, name: "Sorpresa de panadería", place: "Panadería local · Ibagué", old: "$18.000", price: "$9.000", tag: "50% menos", emoji: "🥐", color: "#FBE4C9", left: "Quedan 4" },
  { id: 2, name: "Pack saludable", place: "Cocina consciente · Ibagué", old: "$24.000", price: "$14.000", tag: "Ahorra $10.000", emoji: "🥑", color: "#E1EED8", left: "Quedan 2" },
  { id: 3, name: "Caja de antojos", place: "Café de barrio · Ibagué", old: "$20.000", price: "$11.000", tag: "45% menos", emoji: "🧁", color: "#F8DFDF", left: "Quedan 5" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = offers.filter(o => (o.name + o.place).toLowerCase().includes(query.toLowerCase()));

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#"><span className="brand-mark">🥬</span><span>Salva<span className="brand-orange">Bocado</span><small>Rescata comida. Disfruta más.</small></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#ofertas" onClick={() => setMenuOpen(false)}>Explorar ofertas</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Cómo funciona</a>
          <a href="#restaurantes" onClick={() => setMenuOpen(false)}>Soy restaurante</a>
        </nav>
        <a className="nav-cta" href="#ofertas">Encontrar ofertas <ArrowRight size={16}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> Bueno para ti, mejor para el planeta</div>
          <h1>Tu próxima comida favorita está <em>por salvar.</em></h1>
          <p className="hero-text">Descubre comida deliciosa de restaurantes cercanos, a precios especiales. Aprovecha, disfruta y ayuda a reducir el desperdicio.</p>
          <div className="location-pill"><MapPin size={18}/><span><b>Estamos en</b> Ibagué, Tolima</span><span className="live-dot"/></div>
          <a className="primary-btn" href="#ofertas">Ver comida para rescatar <ArrowRight size={18}/></a>
          <div className="social-proof"><span className="avatars">🍓 🥑 🥖</span><span><b>Pequeñas decisiones,</b> grandes cambios.</span></div>
        </div>
        <div className="hero-art" aria-label="Ilustración de alimentos frescos">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="food-bowl"><span>🥗</span></div>
          <div className="float-card card-save"><span>💚</span><div><b>¡Ahorra más!</b><small>Precios que alegran</small></div></div>
          <div className="float-card card-fresh"><span>🌱</span><div><b>Menos desperdicio</b><small>Más impacto positivo</small></div></div>
          <span className="spark spark-a">✳</span><span className="spark spark-b">✦</span>
        </div>
      </section>

      <section className="offers-section" id="ofertas">
        <div className="section-heading"><div><span className="section-kicker">RESCATES DEL DÍA</span><h2>Delicias esperando por ti</h2><p>Ofertas de ejemplo para mostrar cómo descubrirás tus próximos rescates.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar una delicia..."/></div></div>
        <div className="offer-grid">{filtered.map(o => <article className="offer-card" key={o.id}><div className="offer-photo" style={{background:o.color}}><span className="food-emoji">{o.emoji}</span><span className="discount">{o.tag}</span><span className="heart"><Heart size={18}/></span></div><div className="offer-info"><div className="offer-place"><MapPin size={13}/>{o.place}</div><h3>{o.name}</h3><div className="offer-bottom"><div><span className="old-price">{o.old}</span><b className="new-price">{o.price}</b></div><span className="stock"><Clock3 size={13}/>{o.left}</span></div><button className="reserve-btn" onClick={() => alert("Pronto podrás reservar esta oferta cuando activemos pedidos y pagos.")}>Conocer oferta <ArrowRight size={15}/></button></div></article>)}</div>
        {filtered.length === 0 && <p className="empty">No encontramos ofertas con esa búsqueda.</p>}
      </section>

      <section className="how" id="como-funciona"><span className="section-kicker">ASÍ DE FÁCIL</span><h2>Rescatar sabe bien</h2><div className="steps"><div><span>01</span><ShoppingBag/><h3>Elige tu rescate</h3><p>Explora paquetes sorpresa y productos publicados por comercios cercanos.</p></div><div><span>02</span><Heart/><h3>Compra en línea</h3><p>Reserva tu comida de forma sencilla y segura desde la plataforma.</p></div><div><span>03</span><Leaf/><h3>Disfruta y suma</h3><p>Recibe tu pedido y descubre cuánto ayudas a evitar el desperdicio.</p></div></div></section>

      <section className="restaurant-cta" id="restaurantes"><div><span className="section-kicker">¿TIENES UN NEGOCIO DE COMIDA?</span><h2>Lo que hoy sobra, mañana puede ser la oportunidad de alguien.</h2><p>Conecta tu restaurante con nuevos clientes y dale una segunda oportunidad a tus productos aptos para consumo.</p></div><a href="mailto:hola@salvabocado.co" className="light-btn">Quiero vincular mi negocio <ArrowRight size={17}/></a></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">🥬</span><span>Salva<span className="brand-orange">Bocado</span><small>Rescata comida. Disfruta más.</small></span></a><span>Hecho con propósito en Ibagué, Colombia. <b>© 2026 SalvaBocado</b></span></footer>
    </main>
  );
}
