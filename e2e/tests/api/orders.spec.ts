
import { test, expect } from '@playwright/test';

test.describe('Orders API', () => {

  const customerId = '202310570';

  test('creates a valid order', async ({ request }) => {
    const response = await request.post('/api/orders', {
      data: {
        customerId,
        quantity: 2,
        unitPrice: 30
      }
    });

    expect(response.status()).toBe(201);

    const order = await response.json();

    expect(order.id).toBeTruthy();
    expect(order.status).toBe('PAID');
    expect(order.total).toBe(60);
  });

  test('applies discount only above 100', async ({ request }) => {
    const response = await request.post('/api/orders', {
      data: {
        customerId,
        quantity: 10,
        unitPrice: 10
      }
    });

    expect(response.status()).toBe(201);

    const order = await response.json();
    expect(order.total).toBe(100);
  });

  test('rejects empty customer ID', async ({ request }) => {
    const response = await request.post('/api/orders', {
      data: {
        customerId: '',
        quantity: 2,
        unitPrice: 30
      }
    });

    expect(response.status()).toBe(400);
  });

  test('rejects quantity zero', async ({ request }) => {
    const response = await request.post('/api/orders', {
      data: {
        customerId,
        quantity: 0,
        unitPrice: 30
      }
    });

    expect(response.status()).toBe(400);
  });

  test('returns 404 for unknown order', async ({ request }) => {
    const response = await request.get(
      '/api/orders/unknown-order-id'
    );

    expect(response.status()).toBe(404);
  });

  test('can read a created order', async ({ request }) => {
    const createResponse = await request.post('/api/orders', {
      data: {
        customerId,
        quantity: 3,
        unitPrice: 20
      }
    });

    expect(createResponse.status()).toBe(201);

    const createdOrder = await createResponse.json();

    const getResponse = await request.get(
      `/api/orders/${createdOrder.id}`
    );

    expect(getResponse.status()).toBe(200);

    const retrievedOrder = await getResponse.json();

    expect(retrievedOrder.id).toBe(createdOrder.id);
    expect(retrievedOrder.total).toBe(60);
    expect(retrievedOrder.status).toBe('PAID');
  });

});
