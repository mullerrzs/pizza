import { useState, useEffect } from 'react'
import './App.css'

const API_BASE = 'https://localhost:7242/api'

function App() {
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  
  const [newCustomerName, setNewCustomerName] = useState('')
  const [editCustomerId, setEditCustomerId] = useState(null)
  const [editCustomerName, setEditCustomerName] = useState('')
  
  const [newProductName, setNewProductName] = useState('')
  const [newProductPrice, setNewProductPrice] = useState('')
  const [editProductId, setEditProductId] = useState(null)
  const [editProductName, setEditProductName] = useState('')
  const [editProductPrice, setEditProductPrice] = useState('')

  useEffect(() => {
    loadCustomers()
    loadProducts()
    loadCart()
  }, [])

  // Customers
  const loadCustomers = async () => {
    try {
      const res = await fetch(`${API_BASE}/Customers`)
      const data = await res.json()
      setCustomers(data)
    } catch (err) {
      console.error('Error loading customers:', err)
    }
  }

  const addCustomer = async () => {
    if (!newCustomerName) return
    try {
      await fetch(`${API_BASE}/Customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCustomerName })
      })
      setNewCustomerName('')
      loadCustomers()
    } catch (err) {
      console.error('Error adding customer:', err)
    }
  }

  const updateCustomer = async (id) => {
    if (!editCustomerName) return
    try {
      await fetch(`${API_BASE}/Customers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name: editCustomerName })
      })
      setEditCustomerId(null)
      setEditCustomerName('')
      loadCustomers()
    } catch (err) {
      console.error('Error updating customer:', err)
    }
  }

  const deleteCustomer = async (id) => {
    try {
      await fetch(`${API_BASE}/Customers/${id}`, { method: 'DELETE' })
      loadCustomers()
    } catch (err) {
      console.error('Error deleting customer:', err)
    }
  }

  // Products
  const loadProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/Products`)
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      console.error('Error loading products:', err)
    }
  }

  const addProduct = async () => {
    if (!newProductName || !newProductPrice) return
    try {
      await fetch(`${API_BASE}/Products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProductName, price: parseFloat(newProductPrice) })
      })
      setNewProductName('')
      setNewProductPrice('')
      loadProducts()
    } catch (err) {
      console.error('Error adding product:', err)
    }
  }

  const updateProduct = async (id) => {
    if (!editProductName || !editProductPrice) return
    try {
      await fetch(`${API_BASE}/Products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name: editProductName, price: parseFloat(editProductPrice) })
      })
      setEditProductId(null)
      setEditProductName('')
      setEditProductPrice('')
      loadProducts()
    } catch (err) {
      console.error('Error updating product:', err)
    }
  }

  const deleteProduct = async (id) => {
    try {
      await fetch(`${API_BASE}/Products/${id}`, { method: 'DELETE' })
      loadProducts()
    } catch (err) {
      console.error('Error deleting product:', err)
    }
  }

  // Cart (csak lekérdezés)
  const loadCart = async () => {
    try {
      const res = await fetch(`${API_BASE}/Cart`)
      const data = await res.json()
      setCart(data)
    } catch (err) {
      console.error('Error loading cart:', err)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Pizza App</h1>

      <div style={{ marginBottom: '40px' }}>
        <h2>Vásárlók</h2>
        <div>
          <input 
            type="text" 
            placeholder="Név" 
            value={newCustomerName} 
            onChange={(e) => setNewCustomerName(e.target.value)} 
          />
          <button onClick={addCustomer}>Hozzáadás</button>
        </div>
        <ul>
          {customers.map(customer => (
            <li key={customer.id}>
              {editCustomerId === customer.id ? (
                <>
                  <input 
                    type="text" 
                    value={editCustomerName} 
                    onChange={(e) => setEditCustomerName(e.target.value)} 
                  />
                  <button onClick={() => updateCustomer(customer.id)}>Mentés</button>
                  <button onClick={() => setEditCustomerId(null)}>Mégse</button>
                </>
              ) : (
                <>
                  {customer.name}
                  <button onClick={() => {
                    setEditCustomerId(customer.id)
                    setEditCustomerName(customer.name)
                  }}>Szerkesztés</button>
                  <button onClick={() => deleteCustomer(customer.id)}>Törlés</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>Termékek</h2>
        <div>
          <input 
            type="text" 
            placeholder="Név" 
            value={newProductName} 
            onChange={(e) => setNewProductName(e.target.value)} 
          />
          <input 
            type="number" 
            placeholder="Ár" 
            value={newProductPrice} 
            onChange={(e) => setNewProductPrice(e.target.value)} 
          />
          <button onClick={addProduct}>Hozzáadás</button>
        </div>
        <ul>
          {products.map(product => (
            <li key={product.id}>
              {editProductId === product.id ? (
                <>
                  <input 
                    type="text" 
                    value={editProductName} 
                    onChange={(e) => setEditProductName(e.target.value)} 
                  />
                  <input 
                    type="number" 
                    value={editProductPrice} 
                    onChange={(e) => setEditProductPrice(e.target.value)} 
                  />
                  <button onClick={() => updateProduct(product.id)}>Mentés</button>
                  <button onClick={() => setEditProductId(null)}>Mégse</button>
                </>
              ) : (
                <>
                  {product.name} - {product.price} Ft
                  <button onClick={() => {
                    setEditProductId(product.id)
                    setEditProductName(product.name)
                    setEditProductPrice(product.price)
                  }}>Szerkesztés</button>
                  <button onClick={() => deleteProduct(product.id)}>Törlés</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>Kosár (csak lekérdezés)</h2>
        <button onClick={loadCart}>Frissítés</button>
        <ul>
          {cart.map(item => (
            <li key={item.id}>
              Vásárló: {item.customerName} | Termék: {item.productName} | Mennyiség: {item.quantity} | Ár: {item.price} Ft
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
