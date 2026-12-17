import { useState } from "react";
import DishCard from "../components/DishCard";

const menuItems = [
  {
    id: 1,
    name: "Bruschetta Trio",
    category: "Starters",
    price: 9.5,
    dietary_label: "Vegetarian",
    description: "Toasted sourdough topped with tomato, basil, and olive oil.",
  },
  {
    id: 2,
    name: "Lentil & Lemon Soup",
    category: "Starters",
    price: 7.5,
    dietary_label: "Vegan",
    description: "Warm red lentil soup seasoned with cumin and fresh lemon.",
  },
  {
    id: 3,
    name: "Grilled Mediterranean Sea Bass",
    category: "Main Course",
    price: 22.5,
    dietary_label: "Gluten-Free",
    description:
      "Fresh sea bass grilled with lemon, herbs, and roasted vegetables.",
  },
  {
    id: 4,
    name: "Truffle Mushroom Risotto",
    category: "Main Course",
    price: 17.9,
    dietary_label: "Vegetarian",
    description:
      "Creamy arborio rice with wild mushrooms, parmesan, and truffle oil.",
  },
  {
    id: 5,
    name: "Warm Pistachio Baklava",
    category: "Dessert",
    price: 8.5,
    dietary_label: "Vegetarian",
    description: "Crisp layered pastry filled with roasted pistachios.",
  },
  {
    id: 6,
    name: "Fresh Mint Lemonade",
    category: "Drinks",
    price: 4.5,
    dietary_label: "Vegan",
    description: "Chilled homemade lemonade with fresh mint leaves.",
  },
];

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredDishes =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((dish) => dish.category === selectedCategory);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1">Our Menu</h1>
          <p className="text-muted mb-0">Browse our dishes by category</p>
        </div>

        <select
          className="form-select w-auto"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Starters">Starters</option>
          <option value="Main Course">Main Course</option>
          <option value="Dessert">Dessert</option>
          <option value="Drinks">Drinks</option>
        </select>
      </div>

      <div className="row g-4">
        {filteredDishes.map((dish) => (
          <div className="col-md-4" key={dish.id}>
            <DishCard dish={dish} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
