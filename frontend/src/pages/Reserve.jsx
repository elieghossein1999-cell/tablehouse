import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const timeSlots = ["12:00", "14:00", "18:00", "20:00"];

function Reserve() {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("18:00");
  const [guests, setGuests] = useState(2);
  const [tableId, setTableId] = useState("");
  const [tables, setTables] = useState([]);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!date) {
      setTables([]);
      setTableId("");
      return;
    }

    const fetchAvailableTables = async () => {
      setError("");
      try {
        const res = await axios.get(
          `http://localhost:5000/api/tables?date=${date}&time_slot=${timeSlot}&guests=${guests}`,
        );
        setTables(res.data);
        setTableId("");
      } catch (err) {
        setError("Could not load available tables.");
      }
    };

    fetchAvailableTables();
  }, [date, timeSlot, guests]);

  const handleReserve = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login first to reserve a table.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/reservations",
        {
          table_id: Number(tableId),
          date,
          time_slot: timeSlot,
          guests: Number(guests),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      navigate("/reservations");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not complete reservation.",
      );
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold text-center mb-2">Reserve a Table</h2>
              <p className="text-muted text-center mb-4">
                Choose your date, time slot, party size, and table
              </p>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleReserve}>
                <div className="mb-3">
                  <label
                    htmlFor="reserveDate"
                    className="form-label fw-semibold"
                  >
                    Date
                  </label>
                  <input
                    id="reserveDate"
                    type="date"
                    className="form-control"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="reserveTime"
                    className="form-label fw-semibold"
                  >
                    Time Slot
                  </label>
                  <select
                    id="reserveTime"
                    className="form-select"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="reserveGuests"
                    className="form-label fw-semibold"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="reserveGuests"
                    type="number"
                    min="1"
                    max="8"
                    className="form-control"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="reserveTable"
                    className="form-label fw-semibold"
                  >
                    Available Table
                  </label>
                  <select
                    id="reserveTable"
                    className="form-select"
                    value={tableId}
                    onChange={(e) => setTableId(e.target.value)}
                    disabled={!date || tables.length === 0}
                    required
                  >
                    <option value="">
                      {!date
                        ? "Select a date first"
                        : tables.length === 0
                          ? "No tables available for this slot"
                          : "Select a table"}
                    </option>
                    {tables.map((table) => (
                      <option key={table.id} value={table.id}>
                        Table {table.table_number} (Up to {table.capacity}{" "}
                        guests)
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-warning w-100 py-2 fw-semibold"
                  disabled={!tableId}
                >
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reserve;
