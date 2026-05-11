'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {

  const pathname = usePathname()

  return (

    <nav className="bg-black text-white p-4">

      <ul className="flex gap-8">

        <li>
          <Link
            href="/"
            className={
              pathname === '/'
                ? 'border-b-2 border-yellow-400'
                : ''
            }
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/historico"
            className={
              pathname === '/historico'
                ? 'border-b-2 border-yellow-400'
                : ''
            }
          >
            Histórico
          </Link>
        </li>

      </ul>

    </nav>

  )
}