'use client'

import { useMemo, useState } from 'react'
import { formatCurrency, menuItems, restaurant, type MenuItem } from '@/data/demo-data'

type Cart = Record<string, number>

export function DemoExperience() {
  const [cart, setCart] = useState<Cart>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [adminTab, setAdminTab] = useState<'pedidos' | 'cardapio'>('pedidos')
  const quantity = (id: string) => cart[id] ?? 0
  const add = (item: MenuItem) => setCart((current) => ({ ...current, [item.id]: quantity(item.id) + 1 }))
  const remove = (item: MenuItem) => setCart((current) => {
    const next = { ...current }
    if (quantity(item.id) <= 1) delete next[item.id]
    else next[item.id] -= 1
    return next
  })
  const selected = menuItems.filter((item) => quantity(item.id) > 0)
  const subtotal = selected.reduce((total, item) => total + item.price * quantity(item.id), 0)
  const total = subtotal ? subtotal + restaurant.deliveryFee : 0
  const orderCount = selected.reduce((total, item) => total + quantity(item.id), 0)
  const finishOrder = () => {
    if (!orderCount) return
    setNotice('Pedido de demonstração confirmado! Nenhum dado foi enviado nem pagamento realizado.')
    setCart({})
  }

  const categories = useMemo(() => [...new Set(menuItems.map((item) => item.category))], [])

  return (
    <main className="demo-shell">
      <header className="topbar">
        <a className="wordmark" href="#inicio"><span>Online</span>Food</a>
        <nav aria-label="Navegação da demonstração"><a href="#cardapio">Cardápio</a><a href="#admin">Painel lojista</a></nav>
        <span className="demo-badge">DEMO DE PORTFÓLIO</span>
      </header>

      <section id="inicio" className="hero">
        <div><p className="eyebrow">Experiência de pedido</p><h1>Uma vitrine de delivery feita para vender direto.</h1><p className="lead">Explore um fluxo completo com dados inteiramente fictícios. A demo não possui login, banco de dados ou pagamentos.</p><a className="primary-button" href="#cardapio">Ver cardápio fictício</a></div>
        <div className="hero-card"><span className="hero-emoji">🍔</span><p>Pedido simples, rápido e claro.</p><div><b>30–45 min</b><span> entrega estimada</span></div></div>
      </section>

      <section id="cardapio" className="menu-section">
        <div className="section-heading"><div><p className="eyebrow">Cardápio público</p><h2>{restaurant.name}</h2><p>{restaurant.subtitle} · {restaurant.deliveryTime} · taxa fictícia de {formatCurrency(restaurant.deliveryFee)}</p></div><div className="cart-count">🛍️ {orderCount} {orderCount === 1 ? 'item' : 'itens'}</div></div>
        {categories.map((category) => <div key={category} className="menu-group"><h3>{category}</h3><div className="menu-grid">{menuItems.filter((item) => item.category === category).map((item) => <article className="food-card" key={item.id}><span className="food-emoji">{item.emoji}</span><div><h4>{item.name}</h4><p>{item.description}</p><strong>{formatCurrency(item.price)}</strong></div><div className="quantity"><button aria-label={`Remover ${item.name}`} onClick={() => remove(item)}>−</button><span>{quantity(item.id)}</span><button aria-label={`Adicionar ${item.name}`} onClick={() => add(item)}>+</button></div></article>)}</div></div>)}
        <aside className="cart-panel"><div><p className="eyebrow">Sacola</p><h3>{orderCount ? `${orderCount} item(ns) selecionado(s)` : 'Sua sacola está vazia'}</h3>{selected.map((item) => <p className="cart-row" key={item.id}><span>{quantity(item.id)}× {item.name}</span><b>{formatCurrency(item.price * quantity(item.id))}</b></p>)}</div><div className="cart-total"><p><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></p><p><span>Entrega</span><span>{formatCurrency(subtotal ? restaurant.deliveryFee : 0)}</span></p><strong><span>Total</span><span>{formatCurrency(total)}</span></strong><button className="primary-button" disabled={!orderCount} onClick={finishOrder}>Finalizar pedido simulado</button></div></aside>
        {notice && <p className="success-note" role="status">✓ {notice}</p>}
      </section>

      <section id="admin" className="admin-showcase"><div className="section-heading"><div><p className="eyebrow">Painel do lojista</p><h2>Operação visível em poucos segundos.</h2><p>Interface estática para demonstrar hierarquia, filas e gestão de cardápio.</p></div><div className="demo-badge">SEM ACESSO REAL</div></div><div className="admin-window"><aside><b>OF</b><a className="active">Visão geral</a><a>Pedidos</a><a>Cardápio</a><a>Clientes</a></aside><div className="admin-content"><header><div><p>Bom dia, Burguer da Vila</p><h3>Visão geral</h3></div><span className="live-dot">Ao vivo</span></header><div className="tabs"><button className={adminTab === 'pedidos' ? 'selected' : ''} onClick={() => setAdminTab('pedidos')}>Pedidos</button><button className={adminTab === 'cardapio' ? 'selected' : ''} onClick={() => setAdminTab('cardapio')}>Cardápio</button></div>{adminTab === 'pedidos' ? <div className="order-grid">{[['Novos', '2'], ['Em preparo', '3'], ['Saiu para entrega', '1']].map(([label, value]) => <article key={label}><p>{label}</p><strong>{value}</strong><span>dados fictícios</span></article>)}</div> : <div className="inventory"><p><b>Vila Smash</b><span>Disponível · {formatCurrency(27.9)}</span></p><p><b>Duplo da Vila</b><span>Disponível · {formatCurrency(34.9)}</span></p><p><b>Batata da casa</b><span>Disponível · {formatCurrency(12.9)}</span></p></div>}</div></div></section>
      <footer>Projeto demonstrativo criado para portfólio. Nenhuma marca, pedido, pessoa ou integração exibida representa dados operacionais.</footer>
    </main>
  )
}
