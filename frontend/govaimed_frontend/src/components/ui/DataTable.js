// src/components/ui/DataTable.js
import React, { useState, useMemo } from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
import SkeletonTable from './SkeletonTable';
import EmptyState from './EmptyState';

/**
 * Composant de tableau de données robuste avec tri, pagination, recherche et états intégrés.
 * @param {Object} props
 * @param {Array<Object>} props.columns - Configuration des colonnes: { key, label, render }
 * @param {Array<Object>} props.data - Données du tableau.
 * @param {boolean} [props.loading] - État de chargement (affiche un SkeletonTable).
 * @param {string} [props.searchQuery] - Filtre global par texte.
 * @param {Array<string>} [props.searchKeys] - Propriétés des objets à tester lors de la recherche.
 * @param {number} [props.pageSize] - Nombre d'éléments par page (par défaut 10).
 * @param {React.ComponentType} [props.emptyIcon] - Icône alternative pour l'état vide.
 * @param {string} [props.emptyTitle] - Titre de l'état vide.
 * @param {string} [props.emptyMessage] - Message de l'état vide.
 */
const DataTable = ({
  columns,
  data = [],
  loading = false,
  searchQuery = '',
  searchKeys = [],
  pageSize = 10,
  emptyIcon,
  emptyTitle,
  emptyMessage,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // 1. Filtrage côté client
  const filteredData = useMemo(() => {
    if (!searchQuery || searchKeys.length === 0) return data;

    const query = searchQuery.toLowerCase().trim();
    return data.filter((item) => {
      return searchKeys.some((key) => {
        // Supporte les chemins d'accès imbriqués (ex: 'patientId.fullName')
        const val = key.split('.').reduce((acc, part) => acc?.[part], item);
        return val ? String(val).toLowerCase().includes(query) : false;
      });
    });
  }, [data, searchQuery, searchKeys]);

  // 2. Tri côté client
  const sortedData = useMemo(() => {
    const sortableData = [...filteredData];
    if (sortConfig.key !== null) {
      sortableData.sort((a, b) => {
        const aVal = sortConfig.key.split('.').reduce((acc, part) => acc?.[part], a) || '';
        const bVal = sortConfig.key.split('.').reduce((acc, part) => acc?.[part], b) || '';

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableData;
  }, [filteredData, sortConfig]);

  // Réinitialiser la page si les données filtrées changent
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // 3. Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  // Gestion du tri
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  if (loading) {
    return <SkeletonTable rows={pageSize} cols={columns.length} />;
  }

  if (sortedData.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle || 'Aucune donnée trouvée'}
        message={emptyMessage || 'Aucune correspondance n\'a été trouvée.'}
      />
    );
  }

  return (
    <div className="data-table-container">
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && requestSort(col.key)}
                  style={{ cursor: col.sortable !== false ? 'pointer' : 'default' }}
                  className={sortConfig.key === col.key ? 'sorted-header' : ''}
                >
                  <div className="table-header-cell">
                    <span>{col.label}</span>
                    {col.sortable !== false && sortConfig.key === col.key && (
                      <span className="sort-icon" aria-hidden="true">
                        {sortConfig.direction === 'asc' ? <FiChevronUp /> : <FiChevronDown />}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, rowIndex) => (
              <tr key={row._id || rowIndex}>
                {columns.map((col) => (
                  <td key={`${row._id || rowIndex}-${col.key}`}>
                    {col.render ? col.render(row) : (col.key.split('.').reduce((acc, part) => acc?.[part], row) || '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <nav className="table-pagination" aria-label="Pagination de la table">
          <button
            type="button"
            className="pagination-btn"
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            Précédent
          </button>
          <span className="pagination-info" aria-live="polite">
            Page {currentPage} sur {totalPages} ({sortedData.length} élément{sortedData.length > 1 ? 's' : ''})
          </span>
          <button
            type="button"
            className="pagination-btn"
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Suivant
          </button>
        </nav>
      )}
    </div>
  );
};

export default DataTable;
