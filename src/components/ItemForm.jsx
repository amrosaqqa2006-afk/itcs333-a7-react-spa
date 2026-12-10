import { useState } from 'react';

export default function ItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (saving) return; // ignore a second click while the first is still saving

    const trimmedName = name.trim();
    if (trimmedName === '') {
      setMessage('Please enter a name.');
      return;
    }
    if (price !== '' && !(Number(price) >= 0)) {
      setMessage('Price must be zero or more.');
      return;
    }

    const newItem = { name: trimmedName };
    if (price !== '') {
      newItem.price = Number(price);
    }

    setMessage('');
    setSaving(true);
    try {
      await onAdd(newItem);
      setName('');
      setPrice('');
    } catch {
      setMessage('Could not save the item. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  // noValidate: our own messages are shown instead of the browser's pop-ups.
  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <label htmlFor="item-name">Name</label>
      <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />

      <label htmlFor="item-price">Price (optional)</label>
      <input
        id="item-price"
        type="number"
        min="0"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {message && <p role="alert" className="error">{message}</p>}
      <button type="submit">Add item</button>
    </form>
  );
}
