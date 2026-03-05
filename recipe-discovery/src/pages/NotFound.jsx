import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1>Page not found</h1>
      <Link to="/">Go home</Link>
    </div>
  );
}