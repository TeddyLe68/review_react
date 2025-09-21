import { CheckoutHeader } from "./CheckoutHeader";
import "./CheckoutPage.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { OrdersSummary } from "./OrdersSummary";
import { PaymentsSummary } from "./PaymentsSummary";

export function CheckoutPage({ carts }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    axios
      .get("/api/delivery-options?expand=estimatedDeliveryTime")
      .then((response) => {
        setDeliveryOptions(response.data);
      });

    axios.get("/api/payment-summary").then((response) => {
      setPaymentSummary(response.data);
      console.log(response.data);
    });
  }, []);
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />
      <title>Checkout</title>
      <CheckoutHeader carts={carts} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrdersSummary carts={carts} deliveryOptions={deliveryOptions} />
          <PaymentsSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}
