import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Store from "./pages/Store";
import Details from "./pages/Details";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Pharmacists from "./pages/Pharmacists";
import FaqPage from "./pages/FaqPage";
import ShippingPolicyPage from "./pages/ShippingPolicyPage";
import ReturnsPage from "./pages/ReturnsPage";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          toastOptions={{
            style: {
              borderRadius: "20px",
              background: "#333",
              color: "#fff",
              fontWeight: "bold",
              padding: "16px 24px",
            },
            success: {
              theme: {
                primary: "#3b82f6",
              },
            },
          }}
        />

        <Router>
          <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/store" element={<Store />} />
                <Route path="/medicine/:id" element={<Details />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/pharmacists" element={<Pharmacists />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route
                  path="/shipping-policy"
                  element={<ShippingPolicyPage />}
                />
                <Route path="/returns" element={<ReturnsPage />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
