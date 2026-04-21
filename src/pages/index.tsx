import { useState } from 'react'
import { ProductCard } from '../components/ProductCard/ProductCard'
import { Cart } from '../components/Cart/Cart'
import { CheckoutForm } from '../components/CheckoutForm/CheckoutForm'
import { products } from '../data/products'
import { CartItem, CheckoutData } from '../types'

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [submitted, setSubmitted] = useState(false)

  const totalValue = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  )

  function handleAddToCart(productId: number) {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === productId)
      if (existing) {
        return prev.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  function handleRemove(productId: number) {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  function handleCheckout(data: CheckoutData) {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="container-store">
        <div className="card" style={{ textAlign: 'center', marginTop: '4rem' }}>
          <h1>Pedido realizado com sucesso!</h1>
          <button className="btn" onClick={() => setSubmitted(false)} style={{ maxWidth: '200px', margin: '2rem auto' }}>
            Voltar para a Loja
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="container-store">
      <header>
        <h1>Mini Loja</h1>
      </header>

      <section>
        <h2>Produtos</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>{product.description}</p>
              </div>

              <div className="action-area">
                <span className="price-tag">R$ {product.price.toFixed(2)}</span>
                <button className="btn" onClick={() => handleAddToCart(product.id)}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="checkout-container">
        <section className="card">
          <h2>Carrinho</h2>
          <div className="cart-list">
            {cartItems.length === 0 ? (
              <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>O carrinho está vazio.</p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div key={item.product.id} className="cart-item">
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>{item.product.name}</span>
                      <span style={{ color: 'var(--pink-600)', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        {item.quantity}x - R$ {item.product.price.toFixed(2)}
                      </span>
                    </div>
                    <button className="btn-remove" onClick={() => handleRemove(item.product.id)}>
                      Remover
                    </button>
                  </div>
                ))}
                
                <div className="action-area">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '700' }}>Total da compra:</span>
                    <span className="total-price">R$ {totalValue.toFixed(2)}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="card">
          <h2>Finalizar Compra</h2>
        
          <CheckoutForm onSubmit={handleCheckout} />

          <div className="action-area">
            <div style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
               Valor total: <strong>R$ {totalValue.toFixed(2)}</strong>
            </div>
          
            <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>
              Preencha os dados acima para finalizar.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}