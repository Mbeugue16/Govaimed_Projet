// src/components/ui/SkeletonTable.js
import React from 'react';

/**
 * Composant de chargement squelette pour les tableaux de données.
 * @param {Object} props
 * @param {number} [props.rows] - Nombre de lignes à générer.
 * @param {number} [props.cols] - Nombre de colonnes à générer.
 */
const SkeletonTable = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="skeleton-table-wrapper" aria-hidden="true">
      <table className="skeleton-table">
        <thead>
          <tr>
            {Array.from({ length: cols }).map((_, colIndex) => (
              <th key={`th-${colIndex}`}>
                <div className="skeleton-line skeleton-header-cell" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={`tr-${rowIndex}`}>
              {Array.from({ length: cols }).map((_, colIndex) => (
                <td key={`td-${rowIndex}-${colIndex}`}>
                  <div className="skeleton-line skeleton-cell" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonTable;
