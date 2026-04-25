import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import NotFound from "../pages/NotFound";
import Login from "../pages/Login/Login";
import ResetPassword from "../pages/Login/resetPassword";
import AapisAndRehbars from "../Components/aapisandrahbar/AapisandRahbar";
import FollowUpTable from "../Components/followUpTable/FollowUpTable";
import ClinicsandUc from "../Components/clinics/ClinicsandUc";
import HouseHolds from "../Components/households/HouseHolds";
import Referrals from "../Components/referrals/referrals";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
  const token = Cookies.get("Authorization");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/login" element={<Login />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* PROTECTED */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AapisAndRehbars />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/households"
        element={
          <ProtectedRoute>
            <MainLayout>
              <HouseHolds />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/clinics"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ClinicsandUc />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/follow-up"
        element={
          <ProtectedRoute>
            <MainLayout>
              <FollowUpTable />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/referrals"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Referrals />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* CATCH ALL */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
