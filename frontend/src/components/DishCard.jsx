function DishCard({ dish }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge bg-dark">{dish.category}</span>
          {dish.dietary_label && (
            <span className="badge bg-success-subtle text-success border border-success-subtle">
              {dish.dietary_label}
            </span>
          )}
        </div>

        <h5 className="card-title fw-bold mb-2">{dish.name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {dish.description}
        </p>

        <div className="d-flex justify-content-between align-items-center pt-2 border-top mt-3">
          <span className="fs-5 fw-bold text-dark">
            €{Number(dish.price).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default DishCard;
