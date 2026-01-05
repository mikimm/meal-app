import FoodCard from "./FoodCard";
import "./App.css";
import { useState,Activity } from 'react'
function App() {
  const foods = [
    { foodName: "寿司", emoji: "🍣" },
    { foodName: "ハンバーガー", emoji: "🍔" },
    { foodName: "焼肉", emoji: "🍖" },
    { foodName: "ラーメン", emoji: "🍜" },
    { foodName: "焼き魚", emoji: "🐟" },
  ]

  const [choicedIndex, setChoicedIndex] = useState(0)
  const [newIndex, setNewIndex] = useState(1)

  const pickFood = (index) => {
    setChoicedIndex(index)
    setNewIndex(prev => prev + 1)
  }

  return (
    <div>
    <main>
      <h1>今日何食べる?</h1>

      <FoodCard
        food={foods[choicedIndex]}
        onClick={() => pickFood(choicedIndex)}
      />

      {newIndex < foods.length && (
        <>
          <p>VS</p>
          <FoodCard
            food={foods[newIndex]}
            onClick={() => pickFood(newIndex)}
          />
        </>
      )}
    </main>
    </div>
  )
}
export default App;
