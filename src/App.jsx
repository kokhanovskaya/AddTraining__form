import { useState } from "react";
import "./App.css";
import AddTrainingsForm from "./components/AddTrainingsForm";
import TrainigList from "./components/TrainingsList";

function App() {
  const [trainings, setTrainings] = useState([]);
  const handleAddTrainig = (training) => {
    setTrainings((prev) => {
      const existingIndex = prev.findIndex((t) => t.date === training.date);

      if (existingIndex !== -1) {
        const updated = prev.map((t, i) =>
          i === existingIndex
            ? {
                ...t,
                distance: Number(t.distance) + Number(training.distance),
              }
            : t
        );
        return updated.sort((a, b) => new Date(b.date) - new Date(a.date));
      }
      const updated = [...prev, training];
      return updated.sort((a, b) => new Date(b.date) - new Date(a.date));
    });
  };

  const handleDeleteTraining = (index) => {
    setTrainings(trainings.filter((_, i) => i !== index));
  };
  return (
    <div className="container">
      <AddTrainingsForm onAdd={handleAddTrainig} />
      <TrainigList trainings={trainings} onDelete={handleDeleteTraining} />
    </div>
  );
}

export default App;
