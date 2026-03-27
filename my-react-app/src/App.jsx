import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';

// Auth
import LoginPage from './pages/auth/LoginPage';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPartner from './pages/admin/AdminPartner';
import AdminReturns from './pages/admin/AdminReturns';
import AdminSustainability from './pages/admin/Adminsustainability ';
import AdminFinancial from './pages/admin/Adminfinancial ';

// Business / Customer pages
import BusinessDashboard from './pages/business/Businessdashboard';
import BusinessAnalytics from './pages/business/Businessanalytics';
import CustomerDashboard from './pages/business/Customerdashboard';
import CustomerImpact from './pages/business/Customerimpact';
import InitiateReturn from './pages/business/Initiatereturn';
import MyReturns from './pages/business/Myreturns';
import PickupTracking from './pages/business/Pickuptracking';
import RefundStatus from './pages/business/Refundstatus';
import PartnerDashboard from './pages/business/Partnerdashboard';
import PartnerPickups from './pages/business/Partnerpickups';
import RepairTasks from './pages/business/Repairtasks';
import ProductInspection from './pages/business/Productinspection';
import LogisticsDashboard from './pages/business/Logisticsdashboard';
import LogisticsAnalytics from './pages/business/Logisticsanalytics';
import LogisticsPerformance from './pages/business/Logisticsperformance';
import HubCoordination from './pages/business/Hubcoordination';
import ShipmentTracking from './pages/business/Shipmenttracking';

function ProtectedRoute({ children, allowedRole }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { user } = useApp();

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={user ? <Navigate to={`/${user.role}`} replace /> : <LoginPage />} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/partners" element={<ProtectedRoute allowedRole="admin"><AdminPartner /></ProtectedRoute>} />
      <Route path="/admin/returns" element={<ProtectedRoute allowedRole="admin"><AdminReturns /></ProtectedRoute>} />
      <Route path="/admin/sustainability" element={<ProtectedRoute allowedRole="admin"><AdminSustainability /></ProtectedRoute>} />
      <Route path="/admin/financial" element={<ProtectedRoute allowedRole="admin"><AdminFinancial /></ProtectedRoute>} />

      {/* Business */}
      <Route path="/business" element={<ProtectedRoute allowedRole="business"><BusinessDashboard /></ProtectedRoute>} />
      <Route path="/business/returns" element={<ProtectedRoute allowedRole="business"><MyReturns /></ProtectedRoute>} />
      <Route path="/business/analytics" element={<ProtectedRoute allowedRole="business"><BusinessAnalytics /></ProtectedRoute>} />
      <Route path="/business/financial" element={<ProtectedRoute allowedRole="business"><RefundStatus /></ProtectedRoute>} />

      {/* Customer */}
      <Route path="/customer" element={<ProtectedRoute allowedRole="customer"><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/customer/returns" element={<ProtectedRoute allowedRole="customer"><MyReturns /></ProtectedRoute>} />
      <Route path="/customer/initiate" element={<ProtectedRoute allowedRole="customer"><InitiateReturn /></ProtectedRoute>} />
      <Route path="/customer/tracking" element={<ProtectedRoute allowedRole="customer"><PickupTracking /></ProtectedRoute>} />
      <Route path="/customer/refunds" element={<ProtectedRoute allowedRole="customer"><RefundStatus /></ProtectedRoute>} />
      <Route path="/customer/impact" element={<ProtectedRoute allowedRole="customer"><CustomerImpact /></ProtectedRoute>} />

      {/* Partner */}
      <Route path="/partner" element={<ProtectedRoute allowedRole="partner"><PartnerDashboard /></ProtectedRoute>} />
      <Route path="/partner/repair" element={<ProtectedRoute allowedRole="partner"><RepairTasks /></ProtectedRoute>} />
      <Route path="/partner/inspection" element={<ProtectedRoute allowedRole="partner"><ProductInspection /></ProtectedRoute>} />
      <Route path="/partner/pickups" element={<ProtectedRoute allowedRole="partner"><PartnerPickups /></ProtectedRoute>} />

      {/* Logistics */}
      <Route path="/logistics" element={<ProtectedRoute allowedRole="logistics"><LogisticsDashboard /></ProtectedRoute>} />
      <Route path="/logistics/hub" element={<ProtectedRoute allowedRole="logistics"><HubCoordination /></ProtectedRoute>} />
      <Route path="/logistics/shipments" element={<ProtectedRoute allowedRole="logistics"><ShipmentTracking /></ProtectedRoute>} />
      <Route path="/logistics/analytics" element={<ProtectedRoute allowedRole="logistics"><LogisticsAnalytics /></ProtectedRoute>} />
      <Route path="/logistics/performance" element={<ProtectedRoute allowedRole="logistics"><LogisticsPerformance /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
