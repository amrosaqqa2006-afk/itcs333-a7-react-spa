// All communication with the server lives here.
const API_URL = '/api/items';

// fetch() only rejects on network problems, so HTTP errors (404, 500...) are checked by hand.
async function readJson(response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchItems() {
  return readJson(await fetch(API_URL));
}

export async function createItem(item) {
  return readJson(
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    })
  );
}
