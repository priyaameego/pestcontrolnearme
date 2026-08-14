import React from 'react';
import { Link, useLocation } from '@tanstack/react-router';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Do not render breadcrumbs on home page
  if (pathnames.length === 0) return null;

  return (
    <div className="breadcrumb-wrapper" style={{ backgroundColor: '#f0f9ff', padding: '0.5rem 0', borderBottom: '1px solid #e0f2fe', fontSize: '0.82rem', fontWeight: '500' }}>
      <div className="container">
        <Link to="/" style={{ color: '#0ea5e9', textDecoration: 'none' }}>Home</Link>
        {pathnames.map((value, index) => {
          const isLast = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          
          let displayName = value.replace(/-/g, ' ');
          displayName = displayName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
          
          if (value === 'pest-control-in') {
            displayName = 'Locations';
          }

          return (
            <span key={to}>
              <span style={{ color: '#94a3b8', margin: '0 8px' }}>›</span>
              {isLast ? (
                <span style={{ color: '#475569' }}>{displayName}</span>
              ) : (
                <Link to={to} style={{ color: '#0ea5e9', textDecoration: 'none' }}>{displayName}</Link>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
