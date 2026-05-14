import { useState } from 'react'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('tshirts')
  const [cart, setCart] = useState([])

  const products = {
    tshirts: [
      { id: 1, name: 'Classic LRS Tee', price: '$29.99', image: '👕' },
      { id: 2, name: 'Oversized LRS Tee', price: '$34.99', image: '👕' },
      { id: 3, name: 'Striped LRS Tee', price: '$31.99', image: '👕' },
    ],
    hoodies: [
      { id: 4, name: 'LRS Hoodie Black', price: '$59.99', image: '🧥' },
      { id: 5, name: 'LRS Zip Hoodie', price: '$64.99', image: '🧥' },
      { id: 6, name: 'Oversized LRS Hoodie', price: '$69.99', image: '🧥' },
    ],
    sweatpants: [
      { id: 7, name: 'LRS Sweatpants', price: '$49.99', image: '👖' },
      { id: 8, name: 'Tapered LRS Sweatpants', price: '$54.99', image: '👖' },
      { id: 9, name: 'Baggy LRS Sweatpants', price: '$59.99', image: '👖' },
    ],
    shorts: [
      { id: 10, name: 'LRS Basketball Shorts', price: '$39.99', image: '🩳' },
      { id: 11, name: 'Mesh LRS Shorts', price: '$44.99', image: '🩳' },
      { id: 12, name: 'Oversized LRS Shorts', price: '$49.99', image: '🩳' },
    ],
  }

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">LRS</h1>
          <div className="nav-links">
            <a href="#home">HOME</a>
            <a href="#story">STORY</a>
            <a href="#shop">SHOP</a>
            <a href="#contact">CONTACT</a>
          </div>
          <div className="cart-icon">
            🛒 <span className="cart-count">{cart.length}</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">LRS</h1>
          <p className="hero-subtitle">MADE IT OUT THE HOOD</p>
          <p className="hero-tagline">Never Broke Again</p>
          <button className="cta-button">SHOP NOW</button>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="story">
        <div className="story-container">
          <h2>OUR STORY</h2>
          <div className="story-content">
            <p>
              We are <strong>Lucas</strong> and <strong>KRS</strong>. We made it out the hood and never wanted to be broke again.
            </p>
            <p>
              That's why we created <strong>LRS</strong> – a clothing brand for the fam. Every piece represents our journey, our hustle, and our commitment to staying on top.
            </p>
            <p>
              LRS isn't just clothing. It's a movement. It's a statement. It's for everyone who's grinding, who's got dreams, and who refuses to go back.
            </p>
            <p className="story-motto">
              <em>"From the Hood to the World – LRS Forever"</em>
            </p>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="shop">
        <h2>SHOP</h2>
        
        {/* Category Tabs */}
        <div className="category-tabs">
          <button 
            className={`tab ${selectedCategory === 'tshirts' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('tshirts')}
          >
            T-SHIRTS
          </button>
          <button 
            className={`tab ${selectedCategory === 'hoodies' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('hoodies')}
          >
            HOODIES
          </button>
          <button 
            className={`tab ${selectedCategory === 'sweatpants' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('sweatpants')}
          >
            SWEATPANTS
          </button>
          <button 
            className={`tab ${selectedCategory === 'shorts' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('shorts')}
          >
            BASKETBALL SHORTS
          </button>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {products[selectedCategory].map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">{product.image}</div>
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <button 
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                ADD TO CART
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>GET IN TOUCH</h2>
        <div className="contact-content">
          <p>Email: <strong>info@lrsclothing.com</strong></p>
          <p>Instagram: <strong>@LRSClothing</strong></p>
          <p>Twitter: <strong>@LRSClothing</strong></p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 LRS Clothing. All Rights Reserved.</p>
        <p>Made it out the hood. Never broke again.</p>
      </footer>
    </div>
  )
}

export default App
