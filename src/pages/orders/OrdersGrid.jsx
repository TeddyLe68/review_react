import { OrderGridHeader } from "./OrderGridHeader";
import { OrderDetailGrid } from "./OrderDetailGrid";

export function OrdersGrid({ orders }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div className="order-container" key={order.id}>
            {/* Order Header */}
            <OrderGridHeader order={order} />

            {/* Order Details Grid */}
            <OrderDetailGrid order={order} />
          </div>
        );
      })}
    </div>
  );
}
