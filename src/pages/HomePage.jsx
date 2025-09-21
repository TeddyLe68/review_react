import { Header } from "../components/Header";
import axios from "axios";
import "./HomePage.css";
import { useEffect, useState } from "react";

export function HomePage() {
  // fetch chính là việc mà gửi request cho server để lấy dữ liệu về (API), nó sẽ trả về 1 promise chứa response vì việc lấy dữ liệu từ server là bất đồng bộ nên ta phải dùng promise để xử lý, khi ta lấy được response rồi thì ta sẽ dùng hàm .json() để chuyển đổi response đó thành định dạng JSON, hàm .json() này cũng trả về 1 promise nên ta lại dùng .then() để xử lý tiếp, trong .then() này ta sẽ có dữ liệu ở định dạng JSON và ta có thể sử dụng nó.
  // fetch("http://localhost:3000/api/products")
  //   .then((response) => {
  //     return response.json();
  //   })
  //   .then((data) => {
  //     console.log(data);
  //   });

  // axios là 1 thư viện giúp ta gửi request cho server để lấy dữ liệu về (API), nó cũng trả về 1 promise chứa response vì việc lấy dữ liệu từ server là bất đồng bộ nên ta phải dùng promise để xử lý, khi ta lấy được response rồi thì ta có thể sử dụng nó luôn mà không cần phải chuyển đổi gì cả vì axios đã làm việc đó giúp ta rồi.
  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((response) => {
      setProducts(response.data);
      console.log(response.data);
    });
    axios.get("http://localhost:3000/api/cart-items").then((response) => {
      setCarts(response.data);
      console.log(response.data);
    });
  }, []);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
      <title>Home</title>
      {/* Header Component */}
      <Header carts={carts} />
      {/* Home Page Content */}
      <div className="home-page">
        <div className="products-grid">
          {products
            ? products.map((product) => {
                return (
                  <div className="product-container" key={product.id}>
                    <div className="product-image-container">
                      <img className="product-image" src={product.image} />
                    </div>

                    <div className="product-name limit-text-to-2-lines">
                      {product.name}
                    </div>

                    <div className="product-rating-container">
                      <img
                        className="product-rating-stars"
                        src={`images/ratings/rating-${
                          product.rating.stars * 10
                        }.png`}
                      />
                      <div className="product-rating-count link-primary">
                        {product.rating.count}
                      </div>
                    </div>

                    <div className="product-price">
                      $ {(product.priceCents / 100).toFixed(2)}
                    </div>

                    <div className="product-quantity-container">
                      <select>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                      </select>
                    </div>

                    <div className="product-spacer"></div>

                    <div className="added-to-cart">
                      <img src="images/icons/checkmark.png" />
                      Added
                    </div>

                    <button className="add-to-cart-button button-primary">
                      Add to Cart
                    </button>
                  </div>
                );
              })
            : ""}
        </div>
      </div>
    </>
  );
}
