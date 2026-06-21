import RecipeCard from './recipeCard'


const SearchResults = ({results}) => {
    
    return (
        <div className="results-grid">
            {results.map((recipe, index) => ( 
            <RecipeCard
            key={index}
            recipeName = {recipe.recipeName}
            instructions = {recipe.instructions}
            image= {recipe.image}
            idMeal = {recipe.idMeal}
            />
            ))}
            
        </div>
    )
}

export default SearchResults