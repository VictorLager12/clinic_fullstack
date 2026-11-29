import { Navigate, Route, Routes } from "react-router-dom";
import SaveOffice from "./components/SaveOffice";
import Patient from "./pages/Patient";
import Doctor from "./pages/Doctor";
import Appointment from "./pages/Appointment";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/office" replace />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/office" element={<SaveOffice />} />
      </Route>
    </Routes>
  );
}

export default App;