import { Fragment, useEffect, useState } from "react";
import { Header } from "../../components/Header";
import "./OrdersPage.css";
import axios from "axios";
import { OrdersGrid } from "./OrdersGrid";

export function OrdersPage({ carts }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const fetchingOrders = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchingOrders();
  }, []);
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />
      <title>Your Orders</title>
      <Header carts={carts} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} />
      </div>
    </>
  );
}
