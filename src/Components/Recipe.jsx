import React from 'react'
import '../css/Recipe.css'

const recipe = (props) => {
    return (
        <div className='card'>
            <div className="image-container">

                <img src={props.image} alt="Pancake Recipe" className="bg-image" />


                <div className="overlay-text">
                    <h1 className="script-font">{props.recipeName}</h1>
                    {/* <h1 className="script-font recipe-text">recipe</h1> */}
                    <p className="sub-text">Made with Love <img src="../src/Assets/imgs/heart.svg" alt="" /></p>
                </div>
            </div>

            <div className='middle'>
                <div className='middle-h3'>
                    <h3 className='border-right'>Prep Time: {props.prepTime}</h3>
                    <h3 className='border-right'>Cook time: {props.cookTime}</h3>
                    <h3>Servings: {props.servings}</h3>
                </div>
            </div>
            <div className='bottom'>
                <div className='ingredients'>
                    <h2>INGREDIENTS</h2>
                    <h5>{props.ingredients}</h5>
                </div>
                <div className='procedure'>
                    <h2>PROCEDURE</h2>
                    <h5>{props.procedure}</h5>
                </div>
            </div>
            <h2 className='notes'>NOtES:</h2>
            <h5>{props.notes}</h5>

        </div>
    )
}

export default recipe
