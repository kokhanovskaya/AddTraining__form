export default function Training({ date, distance, onDelete }) {
  const formatDate = (isoDate) => {
    if (!isoDate) return "—";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;

    const [year, month, day] = parts;
    return `${day}.${month}.${year}`;
  };

  return (
    <tr className="added-training">
      <td>{formatDate(date)}</td>
      <td>{distance}</td>
      <td>
        <button onClick={onDelete} className="added-training__button">
          ×
        </button>
      </td>
    </tr>
  );
}
