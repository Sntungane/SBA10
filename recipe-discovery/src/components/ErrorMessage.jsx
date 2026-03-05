export default function ErrorMessage({ message }) {
  return (
    <div style={{ padding: 16, background: "#d7d7d7ff", borderRadius: 8 }}>
      <strong>Error:</strong> {message}
    </div>
  );
}