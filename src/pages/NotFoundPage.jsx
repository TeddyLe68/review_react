import { Header } from "../components/Header";
import "./NotFoundPage.css";
export function NotFoundPage({ carts }) {
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
      <title>404 Not Found</title>
      <Header carts={carts} />
      <div className="not-found-container">
        <h1>Page Not Found</h1>
      </div>
    </>
  );
}
