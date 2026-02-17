import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Initial mock data
const initialDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    email: 'sarah@doctor.com',
    password: 'doctor123',
    specialization: 'Cardiologist',
    experience: 10,
    rating: 4.8,
    consultationFee: 150,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    isApproved: true,
    bio: 'Expert in heart diseases and cardiovascular health'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    email: 'michael@doctor.com',
    password: 'doctor123',
    specialization: 'Dermatologist',
    experience: 8,
    rating: 4.9,
    consultationFee: 120,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop',
    availableSlots: ['09:30', '10:30', '11:30', '14:30', '15:30'],
    isApproved: true,
    bio: 'Specialized in skin care and treatments'
  },
  {
    id: 3,
    name: 'Dr. Emily Williams',
    email: 'emily@doctor.com',
    password: 'doctor123',
    specialization: 'Neurologist',
    experience: 12,
    rating: 4.7,
    consultationFee: 200,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
    availableSlots: ['08:00', '09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
    isApproved: true,
    bio: 'Expert in neurological disorders and brain health'
  }
];

const initialPatients = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@patient.com',
    password: 'patient123',
    phone: '123-456-7890',
    age: 35,
    gender: 'Male',
    address: '123 Main St, City'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@patient.com',
    password: 'patient123',
    phone: '098-765-4321',
    age: 28,
    gender: 'Female',
    address: '456 Oak Ave, Town'
  }
];

const initialAppointments = [
  {
    id: 1,
    patientId: 1,
    patientName: 'John Doe',
    doctorId: 1,
    doctorName: 'Dr. Sarah Johnson',
    date: '2024-12-20',
    time: '10:00',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 150,
    symptoms: 'Chest pain and shortness of breath'
  },
  {
    id: 2,
    patientId: 2,
    patientName: 'Jane Smith',
    doctorId: 2,
    doctorName: 'Dr. Michael Chen',
    date: '2024-12-21',
    time: '11:30',
    status: 'pending',
    paymentStatus: 'pending',
    amount: 120,
    symptoms: 'Skin rash on arms'
  }
];

const initialAdmin = {
  email: 'admin@medibook.com',
  password: 'admin123'
};

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [doctors, setDoctors] = useState(() => {
    const saved = localStorage.getItem('doctors');
    return saved ? JSON.parse(saved) : initialDoctors;
  });
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('patients');
    return saved ? JSON.parse(saved) : initialPatients;
  });
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  useEffect(() => {
    localStorage.setItem('doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  const login = (email, password, type) => {
    if (type === 'admin') {
      if (email === initialAdmin.email && password === initialAdmin.password) {
        setCurrentUser({ email });
        setUserType('admin');
        return true;
      }
    } else if (type === 'doctor') {
      const doctor = doctors.find(d => d.email === email && d.password === password);
      if (doctor) {
        setCurrentUser(doctor);
        setUserType('doctor');
        return true;
      }
    } else if (type === 'patient') {
      const patient = patients.find(p => p.email === email && p.password === password);
      if (patient) {
        setCurrentUser(patient);
        setUserType('patient');
        return true;
      }
    }
    return false;
  };

  const registerPatient = (patientData) => {
    const newPatient = {
      id: patients.length + 1,
      ...patientData
    };
    setPatients([...patients, newPatient]);
    return newPatient;
  };

  const registerDoctor = (doctorData) => {
    const newDoctor = {
      id: doctors.length + 1,
      ...doctorData,
      isApproved: false,
      rating: 0,
      availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
    };
    setDoctors([...doctors, newDoctor]);
    return newDoctor;
  };

  const logout = () => {
    setCurrentUser(null);
    setUserType(null);
  };

  const updateDoctorSlots = (doctorId, slots) => {
    setDoctors(doctors.map(d => 
      d.id === doctorId ? { ...d, availableSlots: slots } : d
    ));
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    setAppointments(appointments.map(a => 
      a.id === appointmentId ? { ...a, status } : a
    ));
  };

  const bookAppointment = (appointmentData) => {
    const newAppointment = {
      id: appointments.length + 1,
      ...appointmentData,
      status: 'pending',
      paymentStatus: 'pending'
    };
    setAppointments([...appointments, newAppointment]);
    return newAppointment;
  };

  const processPayment = (appointmentId) => {
    setAppointments(appointments.map(a => 
      a.id === appointmentId ? { ...a, paymentStatus: 'paid' } : a
    ));
  };

  const approveDoctor = (doctorId) => {
    setDoctors(doctors.map(d => 
      d.id === doctorId ? { ...d, isApproved: true } : d
    ));
  };

  const rejectDoctor = (doctorId) => {
    setDoctors(doctors.filter(d => d.id !== doctorId));
  };

  const deleteUser = (userId, type) => {
    if (type === 'patient') {
      setPatients(patients.filter(p => p.id !== userId));
    } else if (type === 'doctor') {
      setDoctors(doctors.filter(d => d.id !== userId));
    }
  };

  const getAnalytics = () => {
    const totalBookings = appointments.length;
    const totalRevenue = appointments
      .filter(a => a.paymentStatus === 'paid')
      .reduce((sum, a) => sum + a.amount, 0);
    const pendingBookings = appointments.filter(a => a.status === 'pending').length;
    const confirmedBookings = appointments.filter(a => a.status === 'confirmed').length;
    const rejectedBookings = appointments.filter(a => a.status === 'rejected').length;
    
    const monthlyData = appointments.reduce((acc, a) => {
      const month = a.date.substring(0, 7);
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});

    return {
      totalBookings,
      totalRevenue,
      pendingBookings,
      confirmedBookings,
      rejectedBookings,
      monthlyData,
      totalPatients: patients.length,
      totalDoctors: doctors.filter(d => d.isApproved).length
    };
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      userType,
      doctors,
      patients,
      appointments,
      login,
      logout,
      registerPatient,
      registerDoctor,
      updateDoctorSlots,
      updateAppointmentStatus,
      bookAppointment,
      processPayment,
      approveDoctor,
      rejectDoctor,
      deleteUser,
      getAnalytics
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
