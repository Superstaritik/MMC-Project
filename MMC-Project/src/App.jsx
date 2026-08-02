import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import CustomerSignup from "./pages/CustomerSignup";
import ProviderSignup from "./pages/ProviderSignup";
import CarDetail from "./pages/Customer/CarDetail";
import Home from "./pages/Home";
import SetupProfile from "./pages/Customer/SetupProfile";
import ProviderSetupProfile from "./pages/Provider/ProviderSetupProfile";
import ProviderServiceSelection from "./pages/Provider/ProviderServiceSelection";
import CustomerDashboard from "./pages/Customer/CustomerDashboard";
import SmartServices from "./pages/Customer/Services/SmartServices";
import Modifications from "./pages/Customer/Services/Modifications";
import TyreFitter from "./pages/Customer/Services/TyreFitter";
import ChauffeurService from "./pages/Customer/Services/ChauffeurService/ChauffeurService";
import BookValet from "./pages/Customer/Services/BookValet";
import CarHire from "./pages/Customer/Services/CarHire/CarHire";
import CarDetails from "./pages/Customer/Services/CarHire/CarDetails";
import ScheduleBooking from "./pages/Customer/ScheduleBooking";
import CarSchedule from "./pages/Customer/Services/CarHire/CarSchedule";
import Message from "./pages/Customer/Messages";
import Profile from "./pages/Customer/Profile";
import BookingUpcoming from "./components/Sidebar/Booking/BookingUpcoming";
import ChauffeurSearch from "./pages/Customer/Services/ChauffeurService/ChauffeurSearch";
import ChauffeurBooking from "./pages/Customer/Services/ChauffeurService/ChauffeurBooking";
import Emergency from "./components/Sidebar/Emergency";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/sign-up/customer"
          element={
            <PublicRoute>
              <CustomerSignup />
            </PublicRoute>
          }
        />

        <Route
          path="/sign-up/provider"
          element={
            <PublicRoute>
              <ProviderSignup />
            </PublicRoute>
          }
        />

        <Route
          path="/setup-profile"
          element={
            <ProtectedRoute>
              <SetupProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/provider/setup-profile"
          element={
            <ProtectedRoute>
              <ProviderSetupProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/provider/service-selection"
          element={
            <ProtectedRoute>
              <ProviderServiceSelection />
            </ProtectedRoute>
          }
        />

        <Route
          path="/car-details"
          element={
            <ProtectedRoute>
              <CarDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/smart-services"
          element={
            <ProtectedRoute>
              <SmartServices />
            </ProtectedRoute>
          }
        />

        <Route
          path="/modifications"
          element={
            <ProtectedRoute>
              <Modifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tyre-fitter"
          element={
            <ProtectedRoute>
              <TyreFitter />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chauffeur"
          element={
            <ProtectedRoute>
              <ChauffeurService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-valet"
          element={
            <ProtectedRoute>
              <BookValet />
            </ProtectedRoute>
          }
        />

        <Route
          path="/car-hire"
          element={
            <ProtectedRoute>
              <CarHire />
            </ProtectedRoute>
          }
        />

        <Route
          path="/schedule-booking"
          element={
            <ProtectedRoute>
              <ScheduleBooking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/car-hire/:id"
          element={
            <ProtectedRoute>
              <CarDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/car-schedule"
          element={
            <ProtectedRoute>
              <CarSchedule />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <Message />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <BookingUpcoming />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chauffer-search"
          element={
            <ProtectedRoute>
              <ChauffeurSearch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chauffer-booking"
          element={
            <ProtectedRoute>
              <ChauffeurBooking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/emergency"
          element={
            <ProtectedRoute>
              <Emergency />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;