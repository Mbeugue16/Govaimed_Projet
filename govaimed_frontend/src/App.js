import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import Home from './components/Home';
import Login from './auth/Login';
import Register from './auth/Register';
import ForgotPassword from './auth/ForgotPassword';
import ResetPassword from './auth/ResetPassword';
import RendezVousMedecin from './pages/RendezVousMedecin';
import AdminDashboard from './admin/AdminDashboard';
import SuperAdminDashboard from './admin/SuperAdminDashboard';
import UserManagement from './admin/UserManagement';
import AdminManagement from "./admin/AdminManagement";
import MedecinDashboard from './pages/MedecinDashboard';
import CreateDossier from './pages/CreateDossier';
import MesDossiers from './pages/MesDossiers';
import PatientDashboard from './pages/Composants/PatientDashboard';
import MyDossiers from './pages/Composants/MyDossiers';
import PrivateRoute from './auth/PrivateRoute';
import PrendreRdv from './pages/PrendreRdv';
import ServiceList from './services/ServiceList';
import ServiceForm from './services/ServiceForm';
import ServicesRdv from './services/ServicesRdv';
import MedecinHopital from "./admin/medecinhopital";
import RendezVousHopital from "./admin/RendezVousHopital";
import DossiersHopital from "./admin/DossiersHopital";
import DossierDetail from "./admin/DossierDetail";
import RendezVousDetail from "./admin/RendezVousDetail";
import SuperAdminDossiers from "./admin/SuperAdminDossiers";
import SuperAdminDossierDetail from "./admin/SuperAdminDossierDetail";
import SuperAdminHopitaux from "./admin/SuperAdminHopitaux";
import SuperAdminSpecialites from "./admin/SuperAdminSpecialites";
import SuperAdminSpecialiteDetail from "./admin/SuperAdminSpecialiteDetail";
import SuperAdminStatistiques from "./admin/SuperAdminStatistiques";


function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Pages publiques */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/medecins" element={<MedecinHopital />} />

          {/* Dashboard Admin (protégé) */}
          <Route
            path="/admin"
            element={
              <PrivateRoute allowedRoles={['Admin', 'SuperAdmin']}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
<Route
  path="/superadmin"
  element={
    <PrivateRoute allowedRoles={['SuperAdmin']}>
      <SuperAdminDashboard />
    </PrivateRoute>
  }
/>
<Route
  path="/superadmin/dossiers"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <SuperAdminDossiers />
    </PrivateRoute>
  }
/>

<Route
  path="/superadmin/dossiers/:id"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <SuperAdminDossierDetail />
    </PrivateRoute>
  }
/>
<Route
  path="/superadmin/hopitaux"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <SuperAdminHopitaux />
    </PrivateRoute>
  }
/>
<Route
  path="/superadmin/specialites"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <SuperAdminSpecialites />
    </PrivateRoute>
  }
/>
<Route
  path="/superadmin/statistiques"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <SuperAdminStatistiques />
    </PrivateRoute>
  }
/>
          {/* Dashboard Médecin (protégé) */}
          <Route
            path="/medecin"
            element={
              <PrivateRoute allowedRoles={['Medecin']}>
                <MedecinDashboard />
              </PrivateRoute>
            }
          />
          <Route
  path="/superadmin/users"
  element={<UserManagement />}
/>
<Route
  path="/admin/rendezvous"
  element={
    <PrivateRoute allowedRoles={["Admin"]}>
      <RendezVousHopital />
    </PrivateRoute>
  }
/>
<Route
  path="/admin/rendezvous/:id"
  element={
    <PrivateRoute allowedRoles={["Admin", "SuperAdmin"]}>
      <RendezVousDetail />
    </PrivateRoute>
  }
/>
<Route
  path="/superadmin/admins"
  element={
    <PrivateRoute allowedRoles={["SuperAdmin"]}>
      <AdminManagement />
    </PrivateRoute>
  }
/>
<Route
  path="/admin/dossiers"
  element={
    <PrivateRoute allowedRoles={["Admin", "SuperAdmin"]}>
      <DossiersHopital />
    </PrivateRoute>
  }
/>
<Route
  path="/admin/dossiers/:id"
  element={
    <PrivateRoute allowedRoles={["Admin", "SuperAdmin"]}>
      <DossierDetail />
    </PrivateRoute>
  }
/>
          <Route
            path="/medecin/create-dossier"
            element={
              <PrivateRoute allowedRoles={['Medecin']}>
                <CreateDossier />
              </PrivateRoute>
            }
          />
          <Route
            path="/medecin/mes-dossiers"
            element={
              <PrivateRoute allowedRoles={['Medecin']}>
                <MesDossiers />
              </PrivateRoute>
            }
          />
          <Route
            path="/medecin/rendezvous"
            element={
              <PrivateRoute allowedRoles={['Medecin']}>
                <RendezVousMedecin />
              </PrivateRoute>
            }
          />

          {/* Pages Patient (protégé) */}
          <Route
            path="/patient/dashboard"
            element={
              <PrivateRoute allowedRoles={['Patient']}>
                <PatientDashboard />
              </PrivateRoute>
            }
          >
            <Route index element={""} />
            <Route path="mes-dossiers" element={<MyDossiers />} />
            <Route path="nouveau-rdv" element={<PrendreRdv />} />
          </Route>

          {/* Services (Admin) */}
          <Route
            path="/services"
            element={
              <PrivateRoute allowedRoles={['Admin', 'SuperAdmin']}>
                <ServiceList />
              </PrivateRoute>
            }
          />
          <Route
            path="/services/create"
            element={
              <PrivateRoute allowedRoles={['Admin', 'SuperAdmin']}>
                <ServiceForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/services/edit/:id"
            element={
              <PrivateRoute allowedRoles={['Admin', 'SuperAdmin']}>
                <ServiceForm />
              </PrivateRoute>
            }
          />

          {/* Services pour prise de rendez-vous (Patient/Assistant) */}
          <Route
            path="/services-rdv"
            element={
              <PrivateRoute allowedRoles={['Patient', 'Assistant']}>
                <ServicesRdv />
              </PrivateRoute>
            }
          />

          {/* Redirection par défaut */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;