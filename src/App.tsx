import { BrowserRouter, Routes, Route } from "react-router-dom";
import { InventoryListPage } from "./pages/InventoryListPage";
import { ItemDetailPage } from "./pages/ItemDetailPage";
import { AddEditItemPage } from "./pages/AddEditItemPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<InventoryListPage />} />
        <Route path="/item/new" element={<AddEditItemPage />} />
        <Route path="/item/:id/edit" element={<AddEditItemPage />} />
        <Route path="/item/:id" element={<ItemDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
