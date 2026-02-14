import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'mobile-webapp-state-v1'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePage, setActivePage] = useState('home')
  const [newItem, setNewItem] = useState('')
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved).items ?? [] : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items }))
  }, [items])

  const itemCountText = useMemo(() => {
    if (items.length === 0) return 'No local items yet.'
    if (items.length === 1) return '1 item saved on this device.'
    return `${items.length} items saved on this device.`
  }, [items])

  const addItem = () => {
    const trimmed = newItem.trim()
    if (!trimmed) return
    setItems((prev) => [{ id: crypto.randomUUID(), title: trimmed }, ...prev])
    setNewItem('')
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearAll = () => {
    setItems([])
  }

  const goToPage = (page) => {
    setActivePage(page)
    setMenuOpen(false)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          className="hamburger"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="drawer-menu"
        >
          <span />
          <span />
          <span />
        </button>
        <h1>Pocket Web App</h1>
      </header>

      <aside id="drawer-menu" className={`drawer ${menuOpen ? 'open' : ''}`}>
        <button type="button" onClick={() => goToPage('home')}>
          Home
        </button>
        <button type="button" onClick={() => goToPage('data')}>
          Local Data
        </button>
        <button type="button" onClick={() => goToPage('about')}>
          Test & Deploy
        </button>
      </aside>
      {menuOpen && <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}

      <main className="content">
        {activePage === 'home' && (
          <section className="panel">
            <h2>Mobile-first starter</h2>
            <p>
              This project is built to run as a web app and keep user data on-device.
            </p>
            <p className="muted">{itemCountText}</p>
          </section>
        )}

        {activePage === 'data' && (
          <section className="panel">
            <h2>Local Data</h2>
            <div className="row">
              <input
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="Add a task or note"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addItem()
                }}
              />
              <button type="button" className="primary" onClick={addItem}>
                Add
              </button>
            </div>
            <button type="button" className="danger" onClick={clearAll}>
              Clear all
            </button>
            <ul className="list">
              {items.map((item) => (
                <li key={item.id}>
                  <span>{item.title}</span>
                  <button type="button" onClick={() => removeItem(item.id)}>
                    Delete
                  </button>
                </li>
              ))}
              {items.length === 0 && <li className="empty">No saved entries.</li>}
            </ul>
          </section>
        )}

        {activePage === 'about' && (
          <section className="panel">
            <h2>Test & Deploy</h2>
            <p>Run local test commands:</p>
            <code>npm run dev</code>
            <code>npm run build</code>
            <p>Then deploy to GitHub Pages with:</p>
            <code>npm run deploy</code>
          </section>
        )}
      </main>
      <footer className="footer">
        <small>Stored in browser localStorage only.</small>
      </footer>
    </div>
  )
}

export default App
