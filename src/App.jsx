import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import Register from './pages/Register';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';

function AppContent() {
  const { currentUser, userType } = useApp();
  const [showRegister, setShowRegister] = useState(false);

  if (!currentUser) {
    if (showRegister) {
      return <Register onLogin={() => setShowRegister(false)} />;
    }
    return <Login onRegister={() => setShowRegister(true)} />;
  }

  if (userType === 'doctor') {
    return <DoctorDashboard />;
  }

  if (userType === 'patient') {
    return <PatientDashboard />;
  }

  if (userType === 'admin') {
    return <AdminDashboard />;
  }

  return null;
}

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
