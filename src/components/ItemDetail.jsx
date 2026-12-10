export default function ItemDetail({ item, onBack }) {
  // An item added without a price has no number to format.
  const price = typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : 'not set';

  return (
    <article>
      <h2>{item.name}</h2>
      <p>Price: {price}</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </article>
  );
}
