import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import SalesManagement from "./pages/SalesManagement";
import PurchaseManagement from "./pages/PurchaseManagement";
import InventoryModule from "./pages/InventoryModule";
import HRModule from "./pages/HRModule";
import EmployeeManagement from "./pages/EmployeeManagement";
import ReportsSection from "./pages/ReportsSection";
import LoginPage from "./pages/LoginPage";
import Sidebar from "./layout/Sidebar";
import Navbar from "./layout/Navbar";
import GSTCalculation from "./pages/sales/GSTCalculation";
import DiscountSystem from "./pages/sales/DiscountSystem";
import PaymentStatus from "./pages/sales/PaymentStatus";

// Purchase Sub-components
import VendorList from "./pages/purchase/VendorList";
import PurchaseOrder from "./pages/purchase/PurchaseOrder";
import SupplierPayments from "./pages/purchase/SupplierPayments";

// Employee Sub-components
import AddEmployee from "./pages/employee/AddEmployee";
import SalaryRecords from "./pages/employee/SalaryRecords";
import AttendanceTracking from "./pages/employee/AttendanceTracking";
import LeaveManagement from "./pages/employee/LeaveManagement";

// HR Sub-components
import ManageEmployees from "./pages/hr/ManageEmployees";
import ManageDepartments from "./pages/hr/ManageDepartments";

// Reports Sub-components
import SalesReports from "./pages/reports/SalesReports";
import PurchaseReports from "./pages/reports/PurchaseReports";
import ProfitLoss from "./pages/reports/ProfitLoss";
import DownloadReports from "./pages/reports/DownloadReports";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />
        {children}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/sales" element={
            <ProtectedRoute>
              <SalesManagement />
            </ProtectedRoute>
          } />
          <Route path="/sales/gst" element={
            <ProtectedRoute>
              <GSTCalculation />
            </ProtectedRoute>
          } />
          <Route path="/sales/discount" element={
            <ProtectedRoute>
              <DiscountSystem />
            </ProtectedRoute>
          } />
          <Route path="/sales/payment" element={
            <ProtectedRoute>
              <PaymentStatus />
            </ProtectedRoute>
          } />
          <Route path="/purchase" element={
            <ProtectedRoute>
              <PurchaseManagement />
            </ProtectedRoute>
          } />
          <Route path="/purchase/vendors" element={
            <ProtectedRoute>
              <VendorList />
            </ProtectedRoute>
          } />
          <Route path="/purchase/orders" element={
            <ProtectedRoute>
              <PurchaseOrder />
            </ProtectedRoute>
          } />
          <Route path="/purchase/payments" element={
            <ProtectedRoute>
              <SupplierPayments />
            </ProtectedRoute>
          } />

          <Route path="/inventory" element={
            <ProtectedRoute>
              <InventoryModule />
            </ProtectedRoute>
          } />

          <Route path="/hr/employees" element={
            <ProtectedRoute>
              <ManageEmployees />
            </ProtectedRoute>
          } />
          <Route path="/hr/departments" element={
            <ProtectedRoute>
              <ManageDepartments />
            </ProtectedRoute>
          } />

          <Route path="/employees" element={
            <ProtectedRoute>
              <EmployeeManagement />
            </ProtectedRoute>
          } />
          <Route path="/employees/add" element={
            <ProtectedRoute>
              <AddEmployee />
            </ProtectedRoute>
          } />
          <Route path="/employees/salary" element={
            <ProtectedRoute>
              <SalaryRecords />
            </ProtectedRoute>
          } />
          <Route path="/employees/attendance" element={
            <ProtectedRoute>
              <AttendanceTracking />
            </ProtectedRoute>
          } />
          <Route path="/employees/leave" element={
            <ProtectedRoute>
              <LeaveManagement />
            </ProtectedRoute>
          } />

          <Route path="/reports" element={
            <ProtectedRoute>
              <ReportsSection />
            </ProtectedRoute>
          } />
          <Route path="/reports/sales" element={
            <ProtectedRoute>
              <SalesReports />
            </ProtectedRoute>
          } />
          <Route path="/reports/purchase" element={
            <ProtectedRoute>
              <PurchaseReports />
            </ProtectedRoute>
          } />
          <Route path="/reports/profit-loss" element={
            <ProtectedRoute>
              <ProfitLoss />
            </ProtectedRoute>
          } />
          <Route path="/reports/download" element={
            <ProtectedRoute>
              <DownloadReports />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}