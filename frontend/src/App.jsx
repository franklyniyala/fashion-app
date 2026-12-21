import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react'
import { products as sampleProducts } from './data'

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

const categories = ['All pieces', 'Tailoring', 'Knitwear', 'Shirts', 'Trousers', 'Outerwear', 'Dresses', 'Shoes']
const money = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)

function App() {
  const [gender, setGender] = useState('women')
  const [category, setCategory] = useState('All pieces')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('Featured')
  const [sortOpen, setSortOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [wishlist, setWishlist] = useState([])
  const [cart, setCart] = useState([])
  const [toast, setToast] = useState('')
  const [apiProducts, setApiProducts] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE_URL}/api/products?gender=${gender}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('API unavailable')))
      .then((data) => setApiProducts(data))
      .catch(() => setApiProducts(null))
    return () => controller.abort()
  }, [gender])

  const availableProducts = apiProducts?.length ? apiProducts : sampleProducts
  const visibleProducts = useMemo(() => {
    let results = availableProducts.filter((product) => product.gender === gender || product.gender === 'unisex')
    if (category !== 'All pieces') results = results.filter((product) => product.category === category)
    if (query.trim()) results = results.filter((product) => `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'Price: low to high') results = [...results].sort((a, b) => a.price - b.price)
    if (sort === 'Price: high to low') results = [...results].sort((a, b) => b.price - a.price)
    return results
  }, [availableProducts, category, gender, query, sort])

  const notify = (message) => {
    setToast(message)
    window.clearTimeout(notify.timeout)
    notify.timeout = window.setTimeout(() => setToast(''), 2200)
  }
  const toggleWish = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const addToBag = (product) => { setCart((current) => [...current, product]); notify(`${product.name} added to your bag`) }

  return (
    <div className="site-shell">
      <div className="announcement"><span>Complimentary shipping on orders over $150</span><ArrowRight size={13} /><span className="announcement-extra">A little more considered, every day.</span></div>
      <header className="header">
        <button className="icon-button mobile-menu-button" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button>
        <a className="wordmark" href="#top" aria-label="Atelier home">atelier<span>.</span></a>
        <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#collection" onClick={() => { setGender('women'); setMobileMenu(false) }}>Women</a>
          <a href="#collection" onClick={() => { setGender('men'); setMobileMenu(false) }}>Men</a>
          <a href="#story">Our approach</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="header-actions">
          <label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces" aria-label="Search pieces" />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={14} /></button>}</label>
          <button className="icon-button wishlist-header" aria-label={`${wishlist.length} saved items`} onClick={() => notify(`${wishlist.length} saved ${wishlist.length === 1 ? 'piece' : 'pieces'}`)}><Heart size={20} /><span className="action-count">{wishlist.length || ''}</span></button>
          <button className="icon-button bag-button" aria-label={`${cart.length} items in bag`} onClick={() => notify(cart.length ? `${cart.length} ${cart.length === 1 ? 'piece' : 'pieces'} in your bag` : 'Your bag is looking lovely and empty')}><ShoppingBag size={20} /><span className="action-count">{cart.length || ''}</span></button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE NEW SEASON — 2025</div>
            <h1>Wear what<br />feels <em>like you.</em></h1>
            <p>Thoughtful essentials. Considered details.<br className="desktop-break" /> A wardrobe that makes getting dressed feel easy.</p>
            <a className="button button-dark" href="#collection">Explore the collection <ArrowUpRight size={16} /></a>
            <div className="hero-note"><span>01 / 04</span><div className="hero-progress"><i /></div><span>THE EVERYDAY EDIT</span></div>
          </div>
          <div className="hero-image-wrap">
            <img className="hero-image" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1500&q=90" alt="Friends in effortless modern outfits on a city walk" />
            <div className="hero-image-shade" />
            <div className="hero-image-caption"><span>THE ART OF GETTING DRESSED</span><ArrowDownRight size={18} /></div>
            <div className="hero-stamp"><span>MADE TO</span><strong>LIVE<br />IN</strong><span>EST. 2018</span></div>
          </div>
          <div className="hero-side-label">A MORE PERSONAL KIND OF STYLE&nbsp; · &nbsp;A MORE PERSONAL KIND OF STYLE</div>
        </section>

        <section className="values-strip" id="story">
          <div><span className="value-index">01</span><span>Designed for real life</span></div><div><span className="value-index">02</span><span>Better materials, always</span></div><div><span className="value-index">03</span><span>Fewer, finer things</span></div><a href="#journal">Our point of view <ArrowUpRight size={14} /></a>
        </section>

        <section className="collection section-wrap" id="collection">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> A GOOD PLACE TO START</div><h2>The pieces you'll<br className="mobile-break" /> <em>reach for.</em></h2></div>
            <p>Easy to wear, a pleasure to keep.<br />Meet the new-season signatures.</p>
          </div>
          <div className="collection-toolbar">
            <div className="gender-switch" role="tablist" aria-label="Shop by collection">
              <button className={gender === 'women' ? 'active' : ''} onClick={() => { setGender('women'); setCategory('All pieces') }} role="tab" aria-selected={gender === 'women'}>For her</button>
              <button className={gender === 'men' ? 'active' : ''} onClick={() => { setGender('men'); setCategory('All pieces') }} role="tab" aria-selected={gender === 'men'}>For him</button>
            </div>
            <div className="category-list" aria-label="Filter by category">
              {categories.map((item) => <button key={item} className={category === item ? 'category-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div className="sort-wrap">
              <button className="sort-button" onClick={() => setSortOpen(!sortOpen)}><SlidersHorizontal size={15} /><span>Sort: {sort}</span><ChevronDown size={14} /></button>
              {sortOpen && <div className="sort-menu">{['Featured', 'Price: low to high', 'Price: high to low'].map((option) => <button key={option} onClick={() => { setSort(option); setSortOpen(false) }}>{option}{sort === option && <Check size={14} />}</button>)}</div>}
            </div>
          </div>
          <div className="result-line"><span>{visibleProducts.length} considered pieces</span><span>Showing {gender === 'women' ? "the women's" : "the men's"} edit</span></div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-image-wrap"><img src={product.image} alt={product.name} style={{ objectPosition: product.imagePosition || product.image_position || 'center' }} loading="lazy" />{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`heart-button ${wishlist.includes(product.id) ? 'is-saved' : ''}`} onClick={() => toggleWish(product.id)} aria-label={wishlist.includes(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button><button className="quick-add" onClick={() => addToBag(product)}>Quick add <ArrowRight size={15} /></button></div>
              <div className="product-meta"><div><h3>{product.name}</h3><span>{product.color}</span></div><strong>{money(product.price)}</strong></div>
              <div className="product-category">{product.category}</div>
            </article>)}
          </div> : <div className="empty-state"><Search size={24} /><h3>No pieces found</h3><p>Try a different search or category.</p><button onClick={() => { setQuery(''); setCategory('All pieces') }}>Clear filters <ArrowRight size={14} /></button></div>}
          <div className="collection-footer"><span>Made for the long run. Not just the scroll.</span><a href="#journal">See everything <ArrowDown size={15} /></a></div>
        </section>

        <section className="story-banner" id="journal">
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85" alt="A considered look from the Atelier journal" loading="lazy" />
          <div className="story-overlay"><span className="eyebrow">A NOTE ON GETTING DRESSED</span><h2>Less, but<br /><em>so much better.</em></h2><a href="#collection">Read our journal <ArrowUpRight size={15} /></a></div>
          <span className="story-index">THE ATELIER JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;VOL. 08</span>
        </section>

        <section className="newsletter"><div><span className="eyebrow"><span className="eyebrow-line" /> A LETTER, OCCASIONALLY</span><h2>A little good<br /><em>in your inbox.</em></h2><p>New things, thoughtful notes, and first looks.<br />No noise. We promise.</p></div><form onSubmit={(event) => { event.preventDefault(); notify('You’re on the list. Talk soon!'); event.currentTarget.reset() }}><label htmlFor="email">Your email address</label><div className="email-field"><input id="email" type="email" required placeholder="you@example.com" /><button aria-label="Subscribe"><ArrowRight size={19} /></button></div><small>By subscribing, you agree to our Privacy Policy.</small></form></section>
      </main>

      <footer className="footer"><a className="wordmark" href="#top">atelier<span>.</span></a><span>Good clothes. Good days.</span><div><a href="#collection">Instagram</a><a href="#story">Our story</a><a href="#top">Shipping & returns</a></div><small>© 2025 Atelier Studio</small></footer>
      {toast && <div className="toast" role="status"><Check size={16} />{toast}</div>}
    </div>
  )
}

export default App
