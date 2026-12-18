"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function NavBar({ home, site, navigation }: { home: boolean; site: Record<string, string>; navigation: Record<string, string>[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => {
      const scrolled = window.scrollY > 60;
      setIsScrolled(scrolled);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [home]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav aria-label="Navigation principale" className={!home || isScrolled ? 'scrolled' : ''}>
      <div className="title">
        <Link href={site.lienAccueil}><h1>{site.marque}</h1></Link>
      </div>

      <button
        className="burger"
        aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? (
          <FaTimes aria-hidden="true" focusable="false" />
        ) : (
          <FaBars aria-hidden="true" focusable="false" />
        )}
      </button>

      <div id="primary-navigation" className={`links ${isMenuOpen ? 'open' : ''}`} onClick={closeMenu}>
        <button className="mobile-close" aria-label="Fermer le menu" onClick={closeMenu}>
          <FaTimes aria-hidden="true" focusable="false" />
        </button>
        <ul onClick={(e) => e.stopPropagation()}>
          {navigation.map(({ title, buttonLink }, index) => (
            <li key={index}>
              <Link href={buttonLink} className={`nav-link ${pathname === buttonLink ? 'active' : ''}`} onClick={closeMenu}>
                {title.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
