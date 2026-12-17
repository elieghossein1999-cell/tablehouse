import { useState } from "react";
import { useNavigate } from "react-router-dom";

const tablesList = [
  { id: 1, table_number: "T1", capacity: 2 },
  { id: 2, table_number: "T2", capacity: 4 },
  { id: 3, table_number: "T3", capacity: 4 },
  { id: 4, table_number: "T4", capacity: 6 },
  { id: 5, table_number: "T5", capacity: 8 },
];

const timeSlots = ["12:00", "14:00", "18:00", "20:00"];

function Reserve() {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("18:00");
  const [guests, setGuests] = useState(2);
  const [tableId, setTableId] = useState("");

  const navigate = useNavigate();

  const availableTables = tablesList.filter(
    (table) => table.capacity >= Number(guests),
  );

  const handleReserve = (e) => {
    e.preventDefault();
    navigate("/reservations");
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
                    onChange={(e) => {
                      setGuests(e.target.value);
                      setTableId("");
                    }}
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
                    required
                  >
                    <option value="">Select a table</option>
                    {availableTables.map((table) => (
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
