import { useState } from 'react'
import './App.css'
import SearchResults from './components/searchResults'
import NavBar from './components/navBar'

const fakeRecipes = [
    {
        recipeName: "Veggie Stir Fry", 
        instructions: "Stir fry vegetables in a pan with soy sauce for 10 mins.", 
        image: "https://ohsweetbasil.com/wp-content/uploads/the-best-easy-stir-fry-vegetables-recipe-6.jpg"
    }, 
    {
        recipeName: "Banana Bread", 
        instructions: "Mash bananas, mix with flour, eggs and sugar. Bake at 360F for 60 minutes.", 
        image: "https://bromabakery.com/wp-content/uploads/2020/02/chocolate-chip-banana-bread.jpg"
    }
]
const App = () => {
  const [activePage, setActivePage] = useState('home'); 
  const [query, setQuery] = useState(''); 
  const [results, setResults] = useState([]); 

  const handleSearch = () => {
    console.log("button clicked!")
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`
    
    fetch(url) 
      .then((response) => response.json())
      .then((data) => {
        const transformed = data.meals.map((meals) => ({
          recipeName: meals.strMeal,
          image: meals.strMealThumb, 
          idMeal: meals.idMeal
        }))
        setResults(transformed)
      })
}
      
  return (
    <div className = "App">
      <h1>Lively Pantry 🌿</h1>
      {activePage === 'home' && (
        <div className= "home-page">
          <p className="home-subtitle">What's in your kitchen today?</p>
          <div className = "search-bar"> 
            <input 
              type="text" 
              placeholder="Type ingredients you have.."
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="search-btn" onClick={handleSearch}>Find Recipes</button>
            </div>
          <SearchResults results={results} />
          </div>
      )}

      {activePage === 'explore' && (
        <div className="explore-page">
          <p className="explore-subtitle">Discover new recipes!</p>
        </div>
      )}

      {activePage === 'cookbook' && (
        <div className="cookbook-page">
          <p className="cookbook-subtitle">Your saved recipes ❤️</p>
        </div>
      )}

      <NavBar activePage={activePage} setActivePage={setActivePage} />
      </div>
    )
  }

export default App
