import "./FoodCard.css";
function FoodCard({ food, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <div>{food.foodName}</div>
      <div>{food.emoji}</div>
    </div>
  )
}
export default FoodCard;