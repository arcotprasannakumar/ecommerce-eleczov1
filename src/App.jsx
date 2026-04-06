// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import MyOrdersPage from "./pages/MyOrdersPage";
// import MyEnquiriesPage from "./pages/MyEnquiriesPage";
// import AccountSettingsPage from "./pages/AccountSettingsPage";
// import ConvertToB2BPage from "./pages/ConvertToB2BPage";
// import SecurityPage from "./pages/SecurityPage";
// import Footer from "./components/footer/Footer";
// import WhyChoose from "./components/ home/WhyChoose";
// import ProductListingPage from "./pages/ProductListingPage";
// import ProductDetailPage from "./pages/ProductDetailPage";
// import CartPage from "./pages/CartPage";
// import Navbar from "./components/Navbar";

// export default function App() {
//   return (
//     <>
//     <Navbar />
//     <Routes>
//       <Route path="/" element={<Home />} />
      
//       <Route path="/my-orders" element={<MyOrdersPage />} />
//        <Route path="/track-orders" element={<MyOrdersPage />} />
//       <Route path="/my-enquiries" element={<MyEnquiriesPage />} />
// <Route path="/account-settings" element={<AccountSettingsPage />} />
// <Route path="/convert-to-b2b" element={<ConvertToB2BPage />} />
// <Route path="/security" element={<SecurityPage />} />

// <Route path="/category/:categorySlug/product/:productSlug" element={<ProductListingPage />} />
// <Route path="/category/:categorySlug/related/:relatedSlug" element={<ProductDetailPage />} />

// <Route
//   path="/slider-inner/:categorySlug/:relatedSlug"
//   element={<ProductDetailPage />}
// />

// <Route path="/cart" element={<CartPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//     </Routes>
//     <WhyChoose />
//     <Footer />
//     </>
//   );
// }

import { Navigate, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhyChoose from "./components/home/WhyChoose";

import HomePage from "./pages/HomePage";
import MyOrdersPage from "./pages/MyOrdersPage";
import MyEnquiriesPage from "./pages/MyEnquiriesPage";
import NewEnquiryPage from "./pages/NewEnquiryPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import ConvertToB2BPage from "./pages/ConvertToB2BPage";
import SecurityPage from "./pages/SecurityPage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import BrandLandingPage from "./pages/BrandLandingPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/my-orders" element={<MyOrdersPage />} />
        <Route path="/track-orders" element={<MyOrdersPage />} />
        <Route path="/my-enquiries" element={<MyEnquiriesPage />} />
        <Route path="/account-settings" element={<AccountSettingsPage />} />
        <Route path="/convert-to-b2b" element={<ConvertToB2BPage />} />
        <Route path="/security" element={<SecurityPage />} />

        <Route
          path="/category/:categorySlug/product/:productSlug"
          element={<ProductListingPage />}
        />

        <Route
          path="/category/:categorySlug/related/:relatedSlug"
          element={<ProductDetailPage />}
        />

        <Route
          path="/slider-inner/:categorySlug/:relatedSlug"
          element={<ProductDetailPage />}
        />

        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/brands" element={<Navigate to="/brands/siemens" replace />} />
        <Route path="/brands/:brandSlug" element={<BrandLandingPage />} />
        <Route path="/shop-all" element={<PlaceholderPage />} />
        <Route path="/more-categories" element={<PlaceholderPage />} />
        <Route path="/search" element={<PlaceholderPage />} />
        <Route path="/industrial-automation" element={<PlaceholderPage />} />
        <Route
          path="/industrial-automation/:subcategorySlug"
          element={<PlaceholderPage />}
        />
        <Route path="/addresses" element={<PlaceholderPage />} />
        <Route path="/payment-methods" element={<PlaceholderPage />} />
        <Route path="/support" element={<PlaceholderPage />} />
        <Route path="/support/:channel" element={<PlaceholderPage />} />
        <Route path="/about" element={<PlaceholderPage />} />
        <Route path="/careers" element={<PlaceholderPage />} />
        <Route path="/blog" element={<PlaceholderPage />} />
        <Route path="/contact-us" element={<PlaceholderPage />} />
        <Route path="/privacy" element={<PlaceholderPage />} />
        <Route path="/terms" element={<PlaceholderPage />} />
        <Route path="/returns" element={<PlaceholderPage />} />
        <Route path="/shipping" element={<PlaceholderPage />} />
        <Route path="/wishlist" element={<PlaceholderPage />} />
        <Route path="/help-center" element={<PlaceholderPage />} />
        <Route path="/faqs" element={<PlaceholderPage />} />
        <Route path="/payments" element={<PlaceholderPage />} />
        <Route path="/sitemap" element={<PlaceholderPage />} />
        <Route path="/linkedin" element={<PlaceholderPage />} />
        <Route path="/instagram" element={<PlaceholderPage />} />
        <Route path="/rate-contract" element={<PlaceholderPage />} />
        <Route path="/new-enquiry" element={<NewEnquiryPage />} />
      </Routes>

      <WhyChoose />
      <Footer />
    </>
  );
}



