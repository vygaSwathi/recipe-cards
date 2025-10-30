import React from 'react'
import CarbonaraImg from './assets/Carbonara.jpg'
import SaladImg from './assets/Salad.jpg'
import ChocolateCakeImg from './assets/ChocolateCake.jpg'
import AvacadoToastImg from './assets/AvacadoToast.jpg'
import MushroomRissotoImg from './assets/MushroomRissoto.jpg'
import Recipecard from './components/RecipeCard.jsx'

const recipes =[
  {
  name: 'Spaghetti Carbonara',
  cookingTime: 20,
  difficulty: 'Easy',
  description: 'Perfect creamy pasta dish with eggs and bacon.',
  image: CarbonaraImg,
  ingredients: ['pasta','Eggs','Bacon','Cheese'],
  dietaryTags: ['Vegetarian']
  },{
    name: 'Quinoa Salad',
    cookingTime: 15,
    difficulty: 'Medium',
    image:SaladImg,
    description: 'Healthy and filling salad bowl.',
    ingredients: ['Quinoa', 'Cucumber', 'Tomato', 'Lemon'],
    dietaryTags: ['Vegan', 'Gluten-Free']
  },  {
    name: 'Chocolate Cake',
    cookingTime: 60,
    difficulty: 'Hard',
    description: 'Rich and decadent dessert.',
    image: ChocolateCakeImg,
    ingredients: ['Flour', 'Cocoa', 'Sugar'],
    dietaryTags: ['Vegetarian']
  },  {
    name: 'Avocado Toast',
    cookingTime: 10,
    difficulty: 'Easy',
    description: 'Quick breakfast with avocado and chili flakes.',
    image: AvacadoToastImg
  },  {
    name: 'Mushroom Risotto',
    cookingTime: 35,
    difficulty: 'Medium',
    description: 'Creamy risotto with mixed mushrooms.',
    image:MushroomRissotoImg,
    ingredients: ['Arborio rice', 'Mushrooms', 'Parmesan']
  }
]

export default function App(){
  return(
    <div className='app'
    style ={{
           display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        justifyItems: 'center',
        gap: '20px',
        padding: '40px',
        minHeight: '100vh',
        backgroundColor: '#fafafa'
      
    }}
    >
      {recipes.map((r,i)=>(
        <Recipecard key={i} {...r} />
      ))}
    </div>
  )
}
