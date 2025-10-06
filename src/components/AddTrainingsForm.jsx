import { useState } from "react";
import "../App.css";

export default function AddTrainingsForm({ onAdd }) {
  const [date, setDate] = useState("");
  const [distance, setDistance] = useState("");

  const handleClick = (e) => {
    e.preventDefault();

    onAdd({
      date,
      distance,
    });
    setDate("");
    setDistance("");
  };

  return (
    <form onSubmit={handleClick} className="form-container">
      <div className="form-container__date date">
        <label>Дата</label>
        <input
          className="date__input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="form-container__distance distance">
        <label>Пройдено км</label>
        <input
          className="distance__input"
          type="number"
          step="0.1"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="form-container__button"
        disabled={!distance || !date}
      >
        {" "}
        OK{" "}
      </button>
    </form>
  );
}
