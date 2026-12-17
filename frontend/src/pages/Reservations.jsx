import { useState } from "react";
import { Link } from "react-router-dom";

const initialReservations = [
  {
    id: 1,
    table_number: "T2",
    date: "2026-12-20",
    time_slot: "18:00",
    guests: 4,
  },
  {
    id: 2,
    table_number: "T4",
    date: "2026-12-22",
    time_slot: "20:00",
    guests: 5,
  },
];

function Reservations() {
  const [reservations, setReservations] = useState(initialReservations);

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this reservation?",
    );
    if (!confirmed) return;

    setReservations(reservations.filter((item) => item.id !== id));
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold mb-1">My Reservations</h1>
          <p className="text-muted mb-0">View or cancel your booked tables</p>
        </div>
        <Link to="/reserve" className="btn btn-warning fw-semibold">
          New Reservation
        </Link>
      </div>

      {reservations.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          You have no reservations yet.
        </div>
      ) : (
        <div className="row g-3">
          {reservations.map((res) => (
            <div className="col-md-6" key={res.id}>
              <div className="card border-0 shadow-sm">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="fw-bold mb-1">Table {res.table_number}</h5>
                    <p className="mb-1 text-muted small">
                      Date: {res.date} • Time: {res.time_slot}
                    </p>
                    <span className="badge bg-dark">{res.guests} Guests</span>
                  </div>

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleCancel(res.id)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reservations;
