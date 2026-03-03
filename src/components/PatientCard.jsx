import { memo } from "react";
import "./PatientCard.css";
const PatientCard = ({ patient, handleSelect }) => {
  console.log("Child Rendered:", patient.name);

  return (
    <div className="patient-card">
      <h4>{patient.name}</h4>
      <p><strong>Email:</strong> {patient.email}</p>
      <p><strong>Phone:</strong> {patient.phone}</p>
      <p><strong>Hospital:</strong> {patient.company.name}</p>

      <button onClick={() => handleSelect(patient)}>
        Select
      </button>
    </div>
  );
};

export default memo(PatientCard);