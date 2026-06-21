import { useState } from 'react'

const RecipeCard = ({recipeName, instructions, image, idMeal}) => {
    const [isFlipped, setIsFlipped] = useState(false)
    const [isSaved, setIsSaved] = useState(false); 
    const [cardInstructions, setCardInstructions] = useState(''); 

    const toggleFlip = () => {
        setIsFlipped(!isFlipped)

        if (!isFlipped) {
            const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
            fetch (url) 
            .then((response) => response.json())
            .then((data) => {
                const fetchedInstructions = data.meals[0].strInstructions; 
                setCardInstructions(fetchedInstructions)
            })
        }
    }

    const toggleSave = (e) => {
        e.stopPropagation()
        console.log("save clicked!", idMeal)
        const url = 'http://localhost:5000/api/cookbook'
        fetch (url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'}, 
            body: JSON.stringify({ recipeId: idMeal, recipeName: recipeName, image: image })
        })
        .then((response) => response.json())
        .then((data) => 
        setIsSaved(true)
    )}
    return (
        <div className ={`recipe-card ${isFlipped ? 'flipped' : ''}`} onClick={toggleFlip}>
        <div className = "card-inner">

            <div className="card-front">
            <img src = {image} alt={recipeName} className="recipe-img" />
            <h3>{recipeName}</h3>
        </div>
        <div className="card-back">
            <h3>Instructions</h3>
            <p>{cardInstructions}</p>
            <button className= {`save-btn ${isSaved ? 'saved' : ''}`} onClick ={toggleSave}>
                {isSaved ? '❤️' : '🤍'} {isSaved ? 'Saved!' : 'Save to Cookbook'}
            </button>
            </div>
    </div>
    </div>
    )
}

export default RecipeCard