import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchReservations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reservations", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReservations(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load reservations.");
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [token]);

  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this reservation?",
    );
    if (!confirmed) return;

    try {
      await axios.delete(`http://localhost:5000/api/reservations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations(reservations.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not cancel reservation.");
    }
  };

  if (!token) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning mx-auto col-md-6">
          Please login to view and manage your reservations.
        </div>
        <Link to="/login" className="btn btn-dark mt-2">
          Go to Login
        </Link>
      </div>
    );
  }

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

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-muted">Loading reservations...</p>
      ) : reservations.length === 0 ? (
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
