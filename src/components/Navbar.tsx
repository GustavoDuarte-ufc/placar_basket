'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark glass-panel mx-4 mt-4 px-4 py-3 border-bottom-0">
      <div className="container-fluid">
        <Link className="navbar-brand text-neon-blue fw-bolder font-mono d-flex align-items-center gap-2" href="/">
          <span>BASKET PRO</span>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto gap-4">
            <li className="nav-item">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={`nav-link fw-bold text-uppercase ${
                  pathname === '/' ? 'text-neon-purple border-bottom border-2 border-primary' : 'text-light'
                }`}
              >
                Placar ao Vivo
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/historico"
                onClick={() => setIsOpen(false)}
                className={`nav-link fw-bold text-uppercase ${
                  pathname === '/historico' ? 'text-neon-purple border-bottom border-2 border-primary' : 'text-light'
                }`}
              >
                Histórico
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/estatisticas"
                onClick={() => setIsOpen(false)}
                className={`nav-link fw-bold text-uppercase ${
                  pathname === '/estatisticas' ? 'text-neon-purple border-bottom border-2 border-primary' : 'text-light'
                }`}
              >
                Estatísticas
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}