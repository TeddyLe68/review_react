import { Header } from "../../components/Header";
import axios from "axios";
import "./HomePage.css";
import { useEffect, useState } from "react";
import { ProductsGrid } from "./ProductsGrid";

export function HomePage({ carts }) {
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
  useEffect(() => {
    const fetchingProducts = async () => {
      const response = await axios.get("/api/products");
      console.log(response.data);
      setProducts(response.data);
    };
    fetchingProducts();
  }, []);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
      <title>Home</title>
      {/* Header Component */}
      <Header carts={carts} />
      {/* Home Page Content */}
      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}
