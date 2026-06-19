import { useState } from 'react'
import './App.css'
import SearchResults from './components/searchResults'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Lively Pantry 🌿</h1>
      <div className = "search-bar"> 
      <input 
        type="text" 
        placeholder="Type ingredients you have.."
        className="search-input"
      />
      <button className="search-btn">Find Recipes</button>
      </div>
    <SearchResults />
    </div>
  )
}

export default App
