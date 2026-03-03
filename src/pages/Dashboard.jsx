import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  use
} from "react";
import PatientCard from "../components/PatientCard";
import api from "../services/api";
import "./Dashboard.css";
const Dashboard = () => {

  // State
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  // const [counter, setCounter] = useState(0);
  const [random, setRandom] = useState(0);

  // Ref
  const topRef = useRef(null);
  const searchRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  // Callback

  const fetchPatients = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/users");
      setPatients(response.data);
    } catch (error) {
      console.error("Error fetching patients", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSelect = useCallback((patient) => {
    console.log("Selected:", patient.name);
  }, []);

  // without useCallback
  // un comment me to see useCallback in action
  // const handleSelect = (patient) => {
  //   console.log("Selected:", patient.name);
  // }



  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // for testing parent re-render and useCallback
  useEffect(() => {
    console.log("Random value changed:", random);
  }, [random]);

  // useEffect(() => {
  //   console.log("Counter changed:", counter);
  // }, [counter]);

  
// Memo
  const filteredPatients = useMemo(() => {
    console.log("Filtering patients...");
    return patients.filter((patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);


  // without useMemo
//   const filteredPatients = patients.filter((patient) => {
//   console.log("Filtering patients...");
//   return (
//     patient.name.toLowerCase().includes(search.toLowerCase()) ||
//     patient.email.toLowerCase().includes(search.toLowerCase())
//   );
// });

  const totalPatients = useMemo(() => {
    console.log("Calculating total...");
    return filteredPatients.length;
  }, [filteredPatients]);

  const patientCount = totalPatients;

  //   const totalPatients = () => {
  //   console.log("Calculating total...");
  //   return filteredPatients.length;
  // }

  // const patientCount = totalPatients();


  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div ref={topRef}></div>
        <h2>Healthcare Patient Dashboard</h2>

        {/* Section 1 */}
        <div className="section controls">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search Patient..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={fetchPatients}>
            Refresh Patients
          </button>
          {/* <button onClick={() => setCounter((prev) => prev + 1)}>
        Force Re-render
        </button> */}
        <button onClick={() => setRandom(Math.random())}>
  Force Parent Re-render
</button>

          <p>Render Count: {renderCount.current}</p>
        </div>

        {/* Section 2 */}
        <div className="section">
          <h4>Total Patients: {patientCount}</h4>
        </div>

        {/* Section 3 */}
        <div className="patient-grid">
          {loading ? (
            <p>Loading...</p>
          ) : (
            filteredPatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                handleSelect={handleSelect}
              />
            ))
          )}
        </div>

        {/* Section 4 */}
        <div className="section" >
          <button
            onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
          >
            Scroll To Top
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;