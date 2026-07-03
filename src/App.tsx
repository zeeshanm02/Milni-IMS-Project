import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardPage } from "./pages/DashboardPage";
import { InventoryListPage } from "./pages/InventoryListPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { ScanPage } from "./pages/ScanPage";
import { PrintLabelsPage } from "./pages/PrintLabelsPage";
import { ItemDetailPage } from "./pages/ItemDetailPage";
import { AddEditItemPage } from "./pages/AddEditItemPage";
import { CustomersPage } from "./pages/CustomersPage";
import { CustomerDetailPage } from "./pages/CustomerDetailPage";
import { ReservationsPage } from "./pages/ReservationsPage";
import { NotificationsPage } from "./pages/NotificationsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/inventory" element={<InventoryListPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/print" element={<PrintLabelsPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/customers/:id" element={<CustomerDetailPage />} />
        <Route path="/reservations" element={<ReservationsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/item/new" element={<AddEditItemPage />} />
        <Route path="/item/:id/edit" element={<AddEditItemPage />} />
        <Route path="/item/:id" element={<ItemDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}