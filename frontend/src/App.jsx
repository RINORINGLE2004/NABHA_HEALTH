import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import ReportIssue from './pages/ReportIssue';

import GuardianDashboard from './pages/GuardianDashboard';
import VillageDashboard from './pages/VillageDashboard';
import SymptomReport from './pages/SymptomReport';
import Alerts from './pages/Alerts';
import DoctorRegister from './pages/DoctorRegister';
import PatientBooking from './pages/PatientBooking';
import MedicalCamps from './pages/MedicalCamps';
import Schools from './pages/Schools';
import EducationSchedule from './pages/EducationSchedule';
import PharmacyDashboard from './pages/PharmacyDashboard';
import MedicineDonate from './pages/MedicineDonate';
import MedicineRequest from './pages/MedicineRequest';
import Donate from './pages/Donate';
import Payment from './pages/Payment';
import Rewards from './pages/Rewards';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="guardian" element={<GuardianDashboard />} />
          <Route path="doctors" element={<PatientBooking />} />
          <Route path="doctor-register" element={<DoctorRegister />} />
          <Route path="camps" element={<MedicalCamps />} />
          <Route path="schools" element={<Schools />} />
          <Route path="education" element={<EducationSchedule />} />
          <Route path="pharmacy" element={<PharmacyDashboard />} />
          <Route path="medicine-donate" element={<MedicineDonate />} />
          <Route path="donate" element={<Donate />} />
          <Route path="payment" element={<Payment />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="report" element={<SymptomReport />} />
          <Route path="report" element={<SymptomReport />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="about" element={<About />} />
          <Route path="report-issue" element={<ReportIssue />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
