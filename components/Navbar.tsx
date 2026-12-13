"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: 'Accueil', href: '/' },
    { name: 'Matchs du jour', href: '/matchs-du-jour' },
    { name: 'Gratuit', href: '/pronostics-gratuits' },
    { name: 'VIP', href: '/vip' },
    { name: 'Pronos VIP', href: '/pronostics-vip' },
    { name: 'Statistiques', href: '/statistiques' },
    { name: 'Résultats', href: '/resultats-historique' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#05050A]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer z-50">
            <span className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              PRONOSTIX <span className="text-white">AI</span>
            </span>
          </Link>
          
          {/* --- MENU DESKTOP (Grands écrans uniquement) --- */}
          {/* Changement de md:flex à lg:flex */}
          <nav className="hidden lg:flex items-center space-x-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-white border border-white/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* --- BOUTON CONNEXION & MENU MOBILE --- */}
          <div className="flex items-center gap-4 z-50">
            {/* Changement de md:block à lg:block */}
            <Link 
              href="/espace-membre" 
              className="hidden lg:block px-5 py-2 rounded-full text-sm font-bold bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              Espace Membre
            </Link>

            {/* Bouton Hamburger (visible sur mobile ET tablette) */}
            {/* Changement de md:hidden à lg:hidden */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* --- MENU DÉROULANT (Mobile & Tablette) --- */}
      {/* Changement de md:hidden à lg:hidden */}
      <div 
        className={`lg:hidden absolute top-20 left-0 w-full bg-[#05050A] border-b border-white/10 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col max-h-[calc(100vh-5rem)] overflow-y-auto">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-white border border-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 mt-2 border-t border-white/10">
            <Link 
              href="/espace-membre"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-xl text-base font-bold bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              Espace Membre
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}