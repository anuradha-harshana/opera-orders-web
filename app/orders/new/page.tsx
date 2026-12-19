'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function NewOrderPage() {
  const router = useRouter();
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState(1);
  async function place() {
    await fetch('/backend/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item, quantity }) });
    router.push('/orders');
  }
  return <main>
    <h1>New order</h1>
    <p>New orders start as placed.</p>
    <input value={item} onChange={event => setItem(event.target.value)} placeholder="Item" />
    <input type="number" value={quantity} onChange={event => setQuantity(Number(event.target.value))} />
    <button type="button" onClick={() => void place()}>Place order</button>
  </main>;
}
