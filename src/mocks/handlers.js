// Pretend API used by `npm run dev`, because this assignment has no real backend.
import { http, HttpResponse } from 'msw';

const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 }
];

export const handlers = [
  http.get('/api/items', () => HttpResponse.json(items)),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    const item = { id: items.length + 1, ...body };
    items.push(item);
    return HttpResponse.json(item, { status: 201 });
  })
];
