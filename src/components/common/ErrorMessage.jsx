export default function ErrorMessage({ message = "Something went wrong." }) {
  return (
    <div className="alert alert-danger">
      <i className="bi bi-exclamation-circle me-2" />
      {message}
    </div>
  );
}