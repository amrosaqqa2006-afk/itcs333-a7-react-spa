export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items yet.</p>;
  }

  return (
    <ul className="items">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => onSelect(item)}>{item.name}</button>
        </li>
      ))}
    </ul>
  );
}
