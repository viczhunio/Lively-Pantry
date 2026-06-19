import RecipeCard from './recipeCard'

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
const SearchResults = () => {
    return (
        <div className="results-grid">
            {fakeRecipes.map((recipe, index) => ( 
            <RecipeCard
            key={index}
            recipeName = {recipe.recipeName}
            instructions = {recipe.instructions}
            image= {recipe.image}
            />
            ))}
        </div>
    )
}

export default SearchResults