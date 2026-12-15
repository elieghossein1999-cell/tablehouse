import { Link } from "react-router-dom";
import DishCard from "../components/DishCard";

const featuredDishes = [
  {
    id: 1,
    name: "Grilled Mediterranean Sea Bass",
    category: "Main Course",
    price: 22.5,
    dietary_label: "Gluten-Free",
    description:
      "Fresh sea bass grilled with lemon, herbs, and roasted seasonal vegetables.",
  },
  {
    id: 2,
    name: "Truffle Mushroom Risotto",
    category: "Main Course",
    price: 17.9,
    dietary_label: "Vegetarian",
    description:
      "Creamy arborio rice finished with wild mushrooms, parmesan, and truffle oil.",
  },
  {
    id: 3,
    name: "Warm Pistachio Baklava",
    category: "Dessert",
    price: 8.5,
    dietary_label: "Vegetarian",
    description:
      "Crisp layered pastry filled with roasted pistachios and light orange blossom syrup.",
  },
];

function Home() {
  return (
    <div>
      <section className="bg-dark text-white py-5">
        <div className="container py-4 text-center">
          <span className="badge bg-warning text-dark mb-3 px-3 py-2">
            Fresh Ingredients • Fixed Dining Slots
          </span>
          <h1 className="display-4 fw-bold mb-3">Welcome to TableHouse</h1>
          <p
            className="lead text-light opacity-75 mx-auto mb-4"
            style={{ maxWidth: "640px" }}
          >
            Enjoy modern Mediterranean dining in the heart of Duisburg. Browse
            our seasonal menu and reserve your table online in seconds.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link
              to="/reserve"
              className="btn btn-warning btn-lg fw-semibold px-4"
            >
              Reserve a Table
            </Link>
            <Link to="/menu" className="btn btn-outline-light btn-lg px-4">
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white border-bottom">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4 rounded bg-light h-100">
                <h5 className="fw-bold mb-2">Opening Hours</h5>
                <p className="text-muted mb-1">Monday – Sunday</p>
                <p className="fw-semibold mb-0">12:00 – 22:00</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 rounded bg-light h-100">
                <h5 className="fw-bold mb-2">Location</h5>
                <p className="text-muted mb-1">Königstraße 45</p>
                <p className="fw-semibold mb-0">47051 Duisburg, Germany</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 rounded bg-light h-100">
                <h5 className="fw-bold mb-2">Dining Slots</h5>
                <p className="text-muted mb-1">Fixed two-hour seatings</p>
                <p className="fw-semibold mb-0">
                  12:00 • 14:00 • 18:00 • 20:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">Chef&apos;s Highlights</h2>
              <p className="text-muted mb-0">
                A preview of our guest favorites
              </p>
            </div>
            <Link to="/menu" className="btn btn-outline-dark btn-sm">
              Full Menu
            </Link>
          </div>

          <div className="row g-4">
            {featuredDishes.map((dish) => (
              <div className="col-md-4" key={dish.id}>
                <DishCard dish={dish} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
