// ITCS333 A7 — root component. Holds the state and decides which view to show.
import { useEffect, useState } from 'react';
import { createItem, fetchItems } from './api.js';
import ErrorMessage from './components/ErrorMessage.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import Loading from './components/Loading.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [selectedItem, setSelectedItem] = useState(null);
  const [attempt, setAttempt] = useState(0); // changing it makes the effect fetch again

  useEffect(() => {
    let ignore = false; // set by the cleanup, so an old response cannot update the state

    setStatus('loading');
    fetchItems()
      .then((data) => {
        if (ignore) return;
        setItems(data);
        setStatus('ready');
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    // Add what the server saved (it includes the new id); React then redraws the list.
    setItems((current) => [...current, created]);
  }

  let view;
  if (status === 'loading') {
    view = <Loading />;
  } else if (status === 'error') {
    view = <ErrorMessage onRetry={() => setAttempt((n) => n + 1)} />;
  } else if (selectedItem) {
    view = <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
  } else {
    view = (
      <>
        <ItemList items={items} onSelect={setSelectedItem} />
        <ItemForm onAdd={handleAdd} />
      </>
    );
  }

  return (
    <main>
      <h1>Items</h1>
      {view}
    </main>
  );
}
