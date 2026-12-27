import { useState, useEffect } from "react";
import axios from "axios";
import DishCard from "../components/DishCard";

function Menu() {
  const [dishes, setDishes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      setError("");
      try {
        const url =
          selectedCategory === "All"
            ? "http://localhost:5000/api/menu"
            : `http://localhost:5000/api/menu?category=${selectedCategory}`;
        const res = await axios.get(url);
        setDishes(res.data);
      } catch (err) {
        setError("Could not load menu items.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [selectedCategory]);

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

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-muted">Loading menu...</p>
      ) : dishes.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          No dishes found in this category.
        </div>
      ) : (
        <div className="row g-4">
          {dishes.map((dish) => (
            <div className="col-md-4" key={dish.id}>
              <DishCard dish={dish} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
