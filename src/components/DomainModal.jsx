import { useState, useEffect } from 'react';
import './DomainModal.css';

const DomainModal = ({ isOpen, onClose, onSave, editingDomain, onDelete }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingDomain) {
      setName(editingDomain.name);
      setDescription(editingDomain.description || '');
    } else {
      setName('');
      setDescription('');
    }
  }, [editingDomain, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({ name, description });
    setName('');
    setDescription('');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this domain?')) {
      onDelete(editingDomain.id);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingDomain ? 'Edit Domain' : 'Add New Domain'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="domain-name">Domain Name *</label>
            <input
              type="text"
              id="domain-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Email Service"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="domain-description">Description</label>
            <textarea
              id="domain-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of what this domain includes"
              rows="3"
            />
          </div>

          <div className="modal-actions">
            <div className="modal-actions-left">
              {editingDomain && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn-delete"
                >
                  Delete Domain
                </button>
              )}
            </div>
            <div className="modal-actions-right">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingDomain ? 'Update' : 'Add Domain'}
              </button>
            </div>
          </div>
        </form>

        {!editingDomain && (
          <p className="modal-hint">
            After adding, drag the domain on the grid to position it based on complexity and differentiation.
          </p>
        )}
      </div>
    </div>
  );
};

export default DomainModal;

