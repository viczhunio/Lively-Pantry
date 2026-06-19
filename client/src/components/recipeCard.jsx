import { useState } from 'react'

const RecipeCard = ({recipeName, instructions, image}) => {
    const [isFlipped, setIsFlipped] = useState(false)
    const [isSaved, setIsSaved] = useState(false); 

    const toggleFlip = () => {
        setIsFlipped(!isFlipped)
    }

    const toggleSave = (e) => {
        e.stopPropagation()
        setIsSaved(!isSaved)
    }
    return (
        <div className ={`recipe-card ${isFlipped ? 'flipped' : ''}`} onClick={toggleFlip}>
        <div className = "card-inner">

            <div className="card-front">
            <img src = {image} alt={recipeName} className="recipe-img" />
            <h3>{recipeName}</h3>
        </div>
        <div className="card-back">
            <h3>Instructions</h3>
            <p>{instructions}</p>
            <button className= {`save-btn ${isSaved ? 'saved' : ''}`} onClick ={toggleSave}>
                {isSaved ? '❤️' : '🤍'} {isSaved ? 'Saved!' : 'Save to Cookbook'}
            </button>
            </div>
    </div>
    </div>
    )
}

export default RecipeCard