import { HomePage } from "./pages/home/HomePage";
import { Routes, Route } from "react-router";
import "./App.css";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [carts, setCarts] = useState([]);
  useEffect(() => {
    const fetchingCarts = async () => {
      const response = await axios.get("/api/cart-items?expand=product");
      setCarts(response.data);
    };
    fetchingCarts();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage carts={carts} />} />
      <Route path="/checkout" element={<CheckoutPage carts={carts} />} />
      <Route path="/orders" element={<OrdersPage carts={carts} />} />
      <Route
        path="/tracking/:orderId/:productId"
        element={<TrackingPage carts={carts} />}
      />
      <Route path="*" element={<NotFoundPage carts={carts} />} />
    </Routes>
  );
}

export default App;
