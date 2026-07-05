import React from 'react'
import Recipe from './Components/Recipe.jsx'

const App = () => {
  const recipes = [
  {
    id: 1,
    recipeName: "Classic Pancakes",
    image: "https://t3.ftcdn.net/jpg/02/48/37/02/360_F_248370257_DLEhszjnQ8bBwrLJWC4KDA2ivgRVTp3W.jpg",
    prepTime: "5 Minutes",
    cookTime: "10 Minutes",
    servings: "4 Servings",
    ingredients: [
      "1 cup flour",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "1 cup milk",
      "1 egg",
      "1 tbsp melted butter",
      "Pinch of salt"
    ],
    procedure: [
      "Mix dry ingredients.",
      "Add wet ingredients.",
      "Whisk until smooth.",
      "Pour onto a hot pan.",
      "Flip and cook until golden."
    ],
    notes: "Serve with maple syrup and fresh berries."
  },
  {
    id: 2,
    recipeName: "French Toast",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929",
    prepTime: "10 Minutes",
    cookTime: "8 Minutes",
    servings: "2 Servings",
    ingredients: [
      "4 bread slices",
      "2 eggs",
      "1/2 cup milk",
      "1 tsp vanilla",
      "Butter"
    ],
    procedure: [
      "Whisk eggs, milk, and vanilla.",
      "Dip bread slices.",
      "Cook on buttered pan.",
      "Flip until golden."
    ],
    notes: "Dust with powdered sugar."
  },
  {
    id: 3,
    recipeName: "Veggie Omelette",
    image: "https://images.unsplash.com/photo-1510693206972-df098062cb71",
    prepTime: "8 Minutes",
    cookTime: "7 Minutes",
    servings: "2 Servings",
    ingredients: [
      "3 eggs",
      "Onion",
      "Tomato",
      "Capsicum",
      "Salt",
      "Pepper"
    ],
    procedure: [
      "Beat eggs.",
      "Cook vegetables.",
      "Pour eggs.",
      "Fold omelette."
    ],
    notes: "Serve with toast."
  },
  {
    id: 4,
    recipeName: "Grilled Cheese Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
    prepTime: "5 Minutes",
    cookTime: "6 Minutes",
    servings: "2 Servings",
    ingredients: [
      "4 bread slices",
      "2 cheese slices",
      "Butter"
    ],
    procedure: [
      "Butter bread.",
      "Add cheese.",
      "Grill until crispy."
    ],
    notes: "Serve with ketchup."
  },
  {
    id: 5,
    recipeName: "Chicken Fried Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    prepTime: "15 Minutes",
    cookTime: "15 Minutes",
    servings: "3 Servings",
    ingredients: [
      "Cooked rice",
      "Chicken",
      "Egg",
      "Carrot",
      "Peas",
      "Soy sauce"
    ],
    procedure: [
      "Cook chicken.",
      "Scramble egg.",
      "Add vegetables.",
      "Mix rice and soy sauce."
    ],
    notes: "Use cold rice for best results."
  },
  {
    id: 6,
    recipeName: "Spaghetti Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    prepTime: "10 Minutes",
    cookTime: "20 Minutes",
    servings: "4 Servings",
    ingredients: [
      "200g spaghetti",
      "Tomato sauce",
      "Garlic",
      "Olive oil",
      "Parmesan"
    ],
    procedure: [
      "Boil spaghetti.",
      "Cook garlic.",
      "Add tomato sauce.",
      "Mix pasta."
    ],
    notes: "Top with parmesan cheese."
  },
  {
    id: 7,
    recipeName: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1",
    prepTime: "12 Minutes",
    cookTime: "0 Minutes",
    servings: "2 Servings",
    ingredients: [
      "Lettuce",
      "Croutons",
      "Parmesan",
      "Caesar dressing",
      "Chicken"
    ],
    procedure: [
      "Wash lettuce.",
      "Mix ingredients.",
      "Add dressing.",
      "Toss well."
    ],
    notes: "Serve chilled."
  },
  {
    id: 8,
    recipeName: "Chocolate Brownies",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
    prepTime: "15 Minutes",
    cookTime: "30 Minutes",
    servings: "9 Pieces",
    ingredients: [
      "Flour",
      "Cocoa powder",
      "Butter",
      "Sugar",
      "Eggs",
      "Chocolate chips"
    ],
    procedure: [
      "Mix ingredients.",
      "Pour into tray.",
      "Bake at 180°C.",
      "Cool before cutting."
    ],
    notes: "Enjoy warm with ice cream."
  },
  {
    id: 9,
    recipeName: "Fruit Smoothie",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af",
    prepTime: "5 Minutes",
    cookTime: "0 Minutes",
    servings: "2 Glasses",
    ingredients: [
      "Banana",
      "Strawberries",
      "Milk",
      "Honey",
      "Ice cubes"
    ],
    procedure: [
      "Add ingredients to blender.",
      "Blend until smooth.",
      "Serve immediately."
    ],
    notes: "Use frozen fruit for a thicker smoothie."
  },
  {
    id: 10,
    recipeName: "Chocolate Chip Cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e",
    prepTime: "15 Minutes",
    cookTime: "12 Minutes",
    servings: "20 Cookies",
    ingredients: [
      "Flour",
      "Butter",
      "Sugar",
      "Egg",
      "Chocolate chips",
      "Vanilla"
    ],
    procedure: [
      "Mix ingredients.",
      "Shape dough.",
      "Bake at 180°C.",
      "Cool before serving."
    ],
    notes: "Store in an airtight container."
  }
];
  return (
    <div className='parent'>
      {
        recipes.map((recipe)=>{

         return <Recipe recipeName={recipe.recipeName} prepTime={recipe.prepTime} cookTime={recipe.cookTime} servings={recipe.servings} ingredients={recipe.ingredients} procedure={recipe.procedure} notes={recipe.notes} image={recipe.image}/>
        })
      }
    
    </div>
  )
}

export default App