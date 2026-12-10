export default function ErrorMessage({ onRetry }) {
  return (
    <div role="alert">
      <p className="error">Something went wrong while getting the items.</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
