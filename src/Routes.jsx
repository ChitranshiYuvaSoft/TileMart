import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Router } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import Billing from './pages/billing';
import InventoryManagement from './pages/inventory-management';
import Login from './pages/login';
import PurchaseManagement from './pages/purchase-management';
import CustomerLedger from './pages/customer-ledger';
import ProductMaster from './pages/product-master';
import Register from "pages/register";
import ProtectRoute from "components/ProtectRoute";
import PublicRoute from "components/PublicRoute";
import OwnerManager from "pages/owner-manager";
import BranchManager from "pages/branch-manager";
import CategoryMaster from "pages/categories";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Public Route */}
        <Route element={<PublicRoute />}>
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />
        </Route>

        {/* Private Route */}
        <Route element={<ProtectRoute/>}>
        <Route path="/owner-manager" element={<OwnerManager/>}/>
        <Route path="/branch-manager" element={<BranchManager/>}/>
        <Route path="/category-master" element={<CategoryMaster/>}/>
        <Route path="/billing" element={<Billing />} />
        <Route path="/inventory-management" element={<InventoryManagement />} />
        <Route path="/purchase-management" element={<PurchaseManagement />} />
        <Route path="/customer-ledger" element={<CustomerLedger />} />
        <Route path="/product-master" element={<ProductMaster />} />
        <Route path="*" element={<NotFound />} />
        </Route>
       
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
