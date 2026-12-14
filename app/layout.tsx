import Link from 'next/link';
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <nav><Link href="/orders">Orders</Link> · <Link href="/orders/new">New order</Link></nav>
    {children}
  </body></html>;
}
