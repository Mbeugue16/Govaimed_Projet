// src/components/ui/SearchBar.js
import React from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

/**
 * Composant de barre de recherche instantanée.
 * @param {Object} props
 * @param {string} props.value - Valeur actuelle de la recherche.
 * @param {Function} props.onChange - Handler de modification.
 * @param {string} [props.placeholder] - Texte indicatif (placeholder).
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const SearchBar = ({ value, onChange, placeholder = 'Rechercher...', className = '' }) => {
  return (
    <div className={`search-bar-wrapper ${className}`}>
      <FiSearch className="search-bar-icon" aria-hidden="true" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-bar-input"
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
