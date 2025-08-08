import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const pages = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Abroad', href: '/abroad' },
    { name: 'Plan', href: '/plan' },
  ];

  const location = useLocation(); // to highlight active link

  return (
    <nav className="bg-white-800 text-black p-4 flex space-x-6 justify-center">
      {pages.map((page) => (
        <Link
          key={page.name}
          to={page.href}
          className={`hover:text-yellow-300 transition ${
            location.pathname === page.href ? 'font-bold underline' : ''
          }`}
        >
          {page.name}
        </Link>
      ))}
    </nav>
  );
}
