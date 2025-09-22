import { DeliveryOptions } from "./DeliveryOptions";
import { CartItemDetails } from "./CartItemDetails";
import { DeliveryDate } from "./DeliveryDate";

export function OrdersSummary({ deliveryOptions, carts }) {
  return (
    <div className="order-summary">
      {/* Cart Item */}
      {deliveryOptions.length > 0 &&
        carts.map((cartItem) => {
          return (
            <div className="cart-item-container" key={cartItem.productId}>
              <DeliveryDate
                deliveryOptions={deliveryOptions}
                cartItem={cartItem}
              />

              <div className="cart-item-details-grid">
                <CartItemDetails
                  cartItem={cartItem}
                  deliveryOptions={deliveryOptions}
                />
                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  cartItem={cartItem}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
}
