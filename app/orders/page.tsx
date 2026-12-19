'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Order = { id: string; item: string; quantity: number; status: 'placed' | 'shipped' };

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    void fetch('/backend/orders').then(response => response.json()).then(setOrders);
  }, []);
  return <main>
    <h1>Orders</h1>
    <ul>{orders.map(order => <li key={order.id}><Link href={`/orders/${order.id}`}>{order.item} × {order.quantity}</Link> · {order.status}</li>)}</ul>
  </main>;
}
