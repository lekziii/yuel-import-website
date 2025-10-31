import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = () => {
  const location = useLocation();
  
  // Don't show breadcrumb on home page
  if (location.pathname === '/') {
    return null;
  }

  const pathnames = location.pathname.split('/').filter(x => x);

  const getDisplayName = (path) => {
    const names = {
      'products': 'Products',
      'about': 'About Us',
      'contact': 'Contact',
      'shipping': 'Shipping Info',
      'returns': 'Returns & Exchanges',
      'faq': 'FAQ',
      'contact-support': 'Contact Support',
      'size-guide': 'Size Guide'
    };
    return names[path] || path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <nav className="breadcrumb">
      <div className="container">
        <Link to="/" className="breadcrumb-link">Home</Link>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const displayName = getDisplayName(name);
          
          return (
            <span key={name} className="breadcrumb-item">
              <span className="breadcrumb-separator">/</span>
              {isLast ? (
                <span className="breadcrumb-current">{displayName}</span>
              ) : (
                <Link to={routeTo} className="breadcrumb-link">
                  {displayName}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumb;