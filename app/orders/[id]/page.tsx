'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

type Order = { id: string; item: string; quantity: number; status: 'placed' | 'shipped' };

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    void fetch(`/backend/orders/${id}`).then(response => response.json()).then(setOrder);
  }, [id]);
  return <main>{order ? <><h1>{order.item} × {order.quantity}</h1><p>Status: {order.status}</p></> : <p>Loading…</p>}</main>;
}
