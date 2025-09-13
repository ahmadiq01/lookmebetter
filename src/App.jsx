import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ChooseGender from './pages/ChooseGender/ChooseGender';
import ChooseStyle from './pages/ChooseStyle/ChooseStyle';
import UploadPhoto from './pages/UploadPhoto/UploadPhoto';
import ChoosePackages from './pages/ChoosePackages/ChoosePackages';
import PaymentSetup from './pages/PaymentSetup/PaymentSetup'
import BuyPackage from './pages/BuyPackage/BuyPackage'
import OrderConfirm from './pages/OrderConfirm/OrderConfirm'
import Dashboard from './pages/admin/Dashboard/Dashboard';
import Orders from './pages/admin/Orders/Orders';
import OrderDetail from './pages/admin/Orders/OrderDetail';
import Editors from './pages/admin/Editors/Editors';
import EditorDetail from './pages/admin/Editors/EditorDetail';
import Compaigns from './pages/admin/Compaigns/Compaigns';
import CompaignDetail from './pages/admin/Compaigns/CompaignDetail';
import HowItWorksPage from './pages/HowItWorks/HowItWorks';
import PricingPage from './pages/Pricing/Pricing';
import FAQsPage from './pages/FAQs/FAQs';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/choose-gender" element={<ChooseGender />} />
        <Route path="/choose-style" element={<ChooseStyle />} />
        <Route path="/upload-photo" element={<UploadPhoto />} />
        <Route path="/choose-packages" element={<ChoosePackages />} />
        <Route path="/payment-setup" element={<PaymentSetup />} />
        <Route path="/buy-package" element={<BuyPackage />} />
        <Route path="/order-confirm" element={<OrderConfirm />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/orders/:orderId" element={<OrderDetail />} />
        <Route path="/admin/editors" element={<Editors />} />
        <Route path="/admin/editors/:editorId" element={<EditorDetail />} />
        <Route path="/admin/compaigns" element={<Compaigns />} />
        <Route path="/admin/compaigns/:compaignId" element={<CompaignDetail />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
