import { getQuadrant } from '../utils/defaultDomains';
import './DomainList.css';

const DomainList = ({ domains, onEditDomain, onDeleteDomain }) => {
  return (
    <div className="domain-list">
      <div className="domain-list-header">
        <h3>Your Domains ({domains.length})</h3>
      </div>
      
      {domains.length === 0 ? (
        <p className="empty-state">No domains yet. Add your first domain to get started!</p>
      ) : (
        <div className="domains-table">
          <table>
            <thead>
              <tr>
                <th>Domain</th>
                <th>Description</th>
                <th>Position</th>
                <th>Quadrant</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {domains.map(domain => {
                const quadrant = getQuadrant(domain.x, domain.y);
                return (
                  <tr key={domain.id}>
                    <td className="domain-name">{domain.name}</td>
                    <td className="domain-description">{domain.description || '-'}</td>
                    <td className="domain-position">
                      ({domain.x.toFixed(1)}, {domain.y.toFixed(1)})
                    </td>
                    <td className="domain-quadrant">
                      {quadrant && (
                        <span 
                          className="quadrant-badge"
                          style={{ backgroundColor: quadrant.color }}
                        >
                          {quadrant.name}
                        </span>
                      )}
                    </td>
                    <td className="domain-actions">
                      <button
                        onClick={() => onEditDomain(domain)}
                        className="action-btn edit-btn"
                        title="Edit domain"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => onDeleteDomain(domain.id)}
                        className="action-btn delete-btn"
                        title="Delete domain"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DomainList;

