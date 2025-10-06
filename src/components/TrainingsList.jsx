import Training from "./Training";

export default function TrainigList({ trainings, onDelete }) {
  return (
    <table className="training-container list">
      <thead>
        <tr className="list__nameOfTable">
          <td>Дата</td>
          <td>Пройдено км</td>
          <td>Действия</td>
        </tr>
      </thead>
      <tbody>
        {trainings.map((t, index) => (
          <Training
            key={index}
            date={t.date}
            distance={t.distance}
            onDelete={() => onDelete(index)}
          />
        ))}
      </tbody>
    </table>
  );
}
