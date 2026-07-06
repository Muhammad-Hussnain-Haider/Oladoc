import { Routes, Route } from "react-router-dom";
import Layout from "../Layout/Layout.jsx";
import LayoutAdmin from "../Layout/LayoutAdmin.jsx";
import LayoutPatient from "../Layout/LayoutPatient.jsx";
import Home from "../pages/Home/Home";
import Laboratory from "../pages/LaboratoryTest/Laboratory.jsx";
import SBC_Modal from "../pages/Home/SBC_Modal.jsx";
import JAD from "../pages/JAD/JAD.jsx";
import PAS from "../pages/ProceduresAndSurguries/PAS.jsx";
import Medicines from "../pages/Medicines/Medicines.jsx";
import CityDoctor from "../pages/City_Doctors/CityDoctor.jsx";
import Admin from "../components/pages/dashboards/admin/admin.jsx";
import Patient from "../pages/dashboards/admin/Patient.jsx";
import AdminLogin from "../pages/dashboards/admin/AdminLogin.jsx";
import AdminSignup from "../pages/dashboards/admin/AdminSignup.jsx";
import Appointment from "../pages/dashboards/admin/Appointment.jsx";
import PatientLogin from "../pages/dashboards/patient/PatientLogin.jsx";
//import PatientSignup from "../pages/dashboards/patient/PatientSignup.jsx";
import PatientDashboard from "../pages/dashboards/patient/PatientDashboard.jsx";
import PatientAppointment from "../pages/dashboards/patient/PatientAppointment.jsx";
import DoctorDashboard from "../pages/dashboards/doctor/DoctorDashboard.jsx";
const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/laboratory" element={<Laboratory />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/SBC_modal" element={<SBC_Modal />} />
        <Route path="/for-doctors" element={<JAD />} />
        <Route path="/surgeries" element={<PAS />} />
        <Route path="/bestdermatologistinlahore" element={<CityDoctor />} />
        <Route path="/bestgynecologistinlahore" element={<CityDoctor />} />
        <Route path="/besturologistinlahore" element={<CityDoctor />} />
        <Route path="/bestsexologistinlahore" element={<CityDoctor />} />
        <Route
          path="/bestinternalmedicinespecialistinlahore"
          element={<CityDoctor />}
        />
        <Route path="/bestchildspecialistinlahore" element={<CityDoctor />} />
        <Route path="/bestorthopedicsurgeoninlahore" element={<CityDoctor />} />
        <Route path="/besteyespecialistinlahore" element={<CityDoctor />} />
        <Route path="/bestentspecialistinlahore" element={<CityDoctor />} />
        <Route path="/bestcardiologistinlahore" element={<CityDoctor />} />
        <Route path="/bestneurologistinlahore" element={<CityDoctor />} />
        <Route path="/bestpsychiatristinlahore" element={<CityDoctor />} />
        <Route path="/bestpsychologistinlahore" element={<CityDoctor />} />
        <Route path="/bestdentistinlahore" element={<CityDoctor />} />
        <Route path="/bestpulmonologistinlahore" element={<CityDoctor />} />
        <Route
          path="/bestgastroenterologistinlahore"
          element={<CityDoctor />}
        />
        <Route path="/bestdermatologistinkarachi" element={<CityDoctor />} />
        <Route path="/bestgynecologistinkarachi" element={<CityDoctor />} />
        <Route path="/besturologistinkarachi" element={<CityDoctor />} />
        <Route path="/bestsexologistinkarachi" element={<CityDoctor />} />
        <Route
          path="/bestinternalmedicinespecialistinkarachi"
          element={<CityDoctor />}
        />
        <Route path="/bestchildspecialistinkarachi" element={<CityDoctor />} />
        <Route
          path="/bestorthopedicsurgeoninkarachi"
          element={<CityDoctor />}
        />
        <Route path="/besteyespecialistinkarachi" element={<CityDoctor />} />
        <Route path="/bestentspecialistinkarachi" element={<CityDoctor />} />
        <Route path="/bestcardiologistinkarachi" element={<CityDoctor />} />
        <Route path="/bestneurologistinkarachi" element={<CityDoctor />} />
        <Route path="/bestpsychiatristinkarachi" element={<CityDoctor />} />
        <Route path="/bestpsychologistinkarachi" element={<CityDoctor />} />
        <Route path="/bestdentistinkarachi" element={<CityDoctor />} />
        <Route path="/bestpulmonologistinkarachi" element={<CityDoctor />} />
        <Route
          path="/bestgastroenterologistinkarachi"
          element={<CityDoctor />}
        />
        <Route path="/bestdermatologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestgynecologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/besturologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestsexologistinfaisalabad" element={<CityDoctor />} />
        <Route
          path="/bestinternalmedicinespecialistinfaisalabad"
          element={<CityDoctor />}
        />
        <Route
          path="/bestchildspecialistinfaisalabad"
          element={<CityDoctor />}
        />
        <Route
          path="/bestorthopedicsurgeoninfaisalabad"
          element={<CityDoctor />}
        />
        <Route path="/besteyespecialistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestentspecialistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestcardiologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestneurologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestpsychiatristinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestpsychologistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestdentistinfaisalabad" element={<CityDoctor />} />
        <Route path="/bestpulmonologistinfaisalabad" element={<CityDoctor />} />
        <Route
          path="/bestgastroenterologistinfaisalabad"
          element={<CityDoctor />}
        />
        <Route path="/bestdermatologistinislamabad" element={<CityDoctor />} />
        <Route path="/bestgynecologistinislamabad" element={<CityDoctor />} />
        <Route path="/besturologistinislamabad" element={<CityDoctor />} />
        <Route path="/bestsexologistinislamabad" element={<CityDoctor />} />
        <Route
          path="/bestinternalmedicinespecialistinislamabad"
          element={<CityDoctor />}
        />
        <Route
          path="/bestchildspecialistinislamabad"
          element={<CityDoctor />}
        />
        <Route
          path="/bestorthopedicsurgeoninislamabad"
          element={<CityDoctor />}
        />
        <Route path="/besteyespecialistinislamabad" element={<CityDoctor />} />
        <Route path="/bestentspecialistinislamabad" element={<CityDoctor />} />
        <Route path="/bestcardiologistinislamabad" element={<CityDoctor />} />
        <Route path="/bestneurologistinislamabad" element={<CityDoctor />} />
        <Route path="/bestpsychiatristinislamabad" element={<CityDoctor />} />
        <Route path="/bestpsychologistinislamabad" element={<CityDoctor />} />
        <Route path="/bestdentistinislamabad" element={<CityDoctor />} />
        <Route path="/bestpulmonologistinislamabad" element={<CityDoctor />} />
        <Route
          path="/bestgastroenterologistinislamabad"
          element={<CityDoctor />}
        />
      </Route>
      <Route path="/admin/adminlogin" element={<AdminLogin />} />
      <Route path="/admin/adminsignup" element={<AdminSignup />} />
      <Route path="/admin" element={<LayoutAdmin />}>
        <Route index element={<Admin />} />
     <Route path="/admin/admindashboard" element={<Admin />} />
        <Route path="/admin/patient" element={<Patient />} />
        <Route path="/admin/appointment" element={<Appointment />} />
      </Route>

      <Route path="/patient/patientlogin" element={<PatientLogin />} />
      <Route path="/patient" element={<LayoutPatient />}>
        <Route index element={<PatientDashboard />} />
        <Route path="/patient/patientdashboard" element={<PatientDashboard />} />
        <Route path="/patient/patientdashboard" element={<PatientDashboard />} />
        <Route path="/patient/patientappointments" element={<PatientAppointment />} />
      </Route>

  
      <Route path="/doctordashboard" element={<DoctorDashboard/>}/>
  

    </Routes>
  );
};

export default AppRoutes;
