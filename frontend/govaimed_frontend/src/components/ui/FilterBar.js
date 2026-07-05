// src/components/ui/FilterBar.js
import React from 'react';

/**
 * Composant conteneur pour grouper et structurer des barres de filtres.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Éléments de filtre (dropdowns, boutons).
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const FilterBar = ({ children, className = '' }) => {
  return (
    <div className={`filter-bar ${className}`}>
      {children}
    </div>
  );
};

export default FilterBar;
export { FilterBar };
