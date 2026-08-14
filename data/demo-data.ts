export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  emoji: string
  category: 'Mais pedidos' | 'Hambúrgueres' | 'Acompanhamentos'
}

export const restaurant = {
  name: 'Burguer da Vila',
  subtitle: 'Smash burgers artesanais',
  deliveryFee: 5,
  deliveryTime: '30–45 min',
}

export const menuItems: MenuItem[] = [
  { id: 'vila-smash', name: 'Vila Smash', description: 'Pão brioche, smash de 120g, queijo e molho da casa.', price: 27.9, emoji: '🍔', category: 'Mais pedidos' },
  { id: 'duplo', name: 'Duplo da Vila', description: 'Dois smashs, cheddar cremoso, cebola caramelizada.', price: 34.9, emoji: '🍔', category: 'Mais pedidos' },
  { id: 'frango', name: 'Crispy Chicken', description: 'Frango crocante, salada fresca e maionese de ervas.', price: 29.9, emoji: '🍗', category: 'Hambúrgueres' },
  { id: 'batata', name: 'Batata da casa', description: 'Batata crocante com páprica e ervas.', price: 12.9, emoji: '🍟', category: 'Acompanhamentos' },
]

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
