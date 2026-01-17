import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Products = () => {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [search, setSearch] = useState("")
console.log(search)
const [debouncedSearch, setDebouncedSearch] = useState("")

const fetchProducts = async () => {
  try {
    setLoading(true)
    const response = await axios.get("https://fakestoreapi.com/products")
    setProducts(response.data)
  } catch (err) {
    console.log("error")
  } finally {
    setLoading(false)
  }
}

useEffect(() => {
  fetchProducts()
}, [])

//Debouncing logic
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search)
  }, 500)

  return () => clearTimeout(timer)
}, [search])

if (loading) {
  return <h2>Loading...</h2>
}

const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
)
useEffect(() => {
const id = setInterval(() => {
  console.log("Running")
}, 1000)

return () => clearInterval(id)
}, [])

return (
  <>
    <input
      type="text"
      value={search}
      placeholder="Search Products..."
      onChange={(e) => setSearch(e.target.value)}
    />

    {filteredProducts.map((product) => (
      <div key={product.id}>
        <h4>{product.title}</h4>
      </div>
    ))}
  </>
)
}

export default Products
