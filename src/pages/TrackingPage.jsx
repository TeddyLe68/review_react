import { Header } from "../components/Header";
import { Link, useParams } from "react-router";
import "./TrackingPage.css";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

export function TrackingPage({ carts }) {
  const [trackingInfo, setTrackingInfo] = useState(null);
  const { orderId, productId } = useParams();
  useEffect(() => {
    const fetchTrackingInfo = async () => {
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`
      );
      setTrackingInfo(response.data);
    };
    fetchTrackingInfo();
  }, [orderId]);

  if (!trackingInfo) {
    return null;
  }

  const orderProduct = trackingInfo.products.find((products) => {
    return products.productId === productId;
  });
  console.log(trackingInfo);
  console.log(orderProduct);

  // Tính toán phần trăm giao hàng băng cách lấy thời gian đã trôi qua chia cho tổng thời gian giao hàng
  // Thời gian đã trôi qua = thời gian hiện tại - thời gian đặt hàng
  // Tổng thời gian giao hàng = thời gian giao hàng ước tính - thời gian đặt hàng

  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - trackingInfo.orderTimeMs;
  console.log("total: ", totalDeliveryTimeMs);

  const timePassedMs = dayjs().valueOf() - trackingInfo.orderTimeMs;
  console.log("passed: ", timePassedMs);

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

  if (deliveryPercent > 100) {
    deliveryPercent = 100;
  }
  console.log(deliveryPercent);

  const isPreparing = deliveryPercent < 33;
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  const isDelivered = deliveryPercent >= 100;

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />
      <title>Order Tracking</title>
      <Header />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {deliveryPercent >= 100 ? "Delivered " : "Ariving on "}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
          </div>

          <div className="product-info">{orderProduct.product.name}</div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img className="product-image" src={orderProduct.product.image} />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${isPreparing && "current-status"}`}
            >
              Preparing
            </div>
            <div className={`progress-label ${isShipped && "current-status"}`}>
              Shipped
            </div>
            <div
              className={`progress-label ${isDelivered && "current-status"}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
