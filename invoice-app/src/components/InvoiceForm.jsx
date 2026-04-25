import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

const InvoiceForm = ({ invoice, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    dueDate: '',
    status: 'draft',
    notes: '',
    items: [{ description: '', quantity: 1, price: 0 }]
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (invoice) {
      setFormData({
        clientName: invoice.clientName || '',
        clientEmail: invoice.clientEmail || '',
        dueDate: invoice.dueDate || '',
        status: invoice.status || 'draft',
        notes: invoice.notes || '',
        items: invoice.items || [{ description: '', quantity: 1, price: 0 }]
      });
    }
  }, [invoice]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = 'Client name is required';
    }

    if (!formData.clientEmail.trim()) {
      newErrors.clientEmail = 'Client email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail)) {
      newErrors.clientEmail = 'Please enter a valid email address';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    formData.items.forEach((item, index) => {
      if (!item.description.trim()) {
        newErrors[`item_${index}_description`] = 'Item description is required';
      }
      if (item.quantity <= 0) {
        newErrors[`item_${index}_quantity`] = 'Quantity must be greater than 0';
      }
      if (item.price <= 0) {
        newErrors[`item_${index}_price`] = 'Price must be greater than 0';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const updateItem = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const total = formData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            {invoice ? 'Edit Invoice' : 'Create New Invoice'}
          </h2>
          <button
            onClick={onCancel}
            className="btn btn-secondary"
            style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="clientName">
                Client Name *
              </label>
              <input
                type="text"
                id="clientName"
                className={`form-input ${errors.clientName ? 'error' : ''}`}
                value={formData.clientName}
                onChange={(e) => setFormData(prev => ({ ...prev, clientName: e.target.value }))}
                placeholder="Enter client name"
              />
              {errors.clientName && <div className="error-message">{errors.clientName}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="clientEmail">
                Client Email *
              </label>
              <input
                type="email"
                id="clientEmail"
                className={`form-input ${errors.clientEmail ? 'error' : ''}`}
                value={formData.clientEmail}
                onChange={(e) => setFormData(prev => ({ ...prev, clientEmail: e.target.value }))}
                placeholder="client@example.com"
              />
              {errors.clientEmail && <div className="error-message">{errors.clientEmail}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="dueDate">
                Due Date *
              </label>
              <input
                type="date"
                id="dueDate"
                className={`form-input ${errors.dueDate ? 'error' : ''}`}
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
              />
              {errors.dueDate && <div className="error-message">{errors.dueDate}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">
                Status
              </label>
              <select
                id="status"
                className="form-input"
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
              >
                <option value="draft">Draft</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <label className="form-label">Items *</label>
              <button
                type="button"
                onClick={addItem}
                className="btn btn-secondary"
                style={{
                  padding: '6px 12px',
                  fontSize: '12px'
                }}
              >
                <Plus size={14} style={{ marginRight: '4px' }} />
                Add Item
              </button>
            </div>

            {formData.items.map((item, index) => (
              <div key={index} style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr auto',
                gap: '12px',
                marginBottom: '12px',
                padding: '16px',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: '8px'
              }}>
                <div>
                  <input
                    type="text"
                    className={`form-input ${errors[`item_${index}_description`] ? 'error' : ''}`}
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    placeholder="Item description"
                  />
                  {errors[`item_${index}_description`] && (
                    <div className="error-message">{errors[`item_${index}_description`]}</div>
                  )}
                </div>

                <div>
                  <input
                    type="number"
                    className={`form-input ${errors[`item_${index}_quantity`] ? 'error' : ''}`}
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                    placeholder="Qty"
                    min="1"
                  />
                  {errors[`item_${index}_quantity`] && (
                    <div className="error-message">{errors[`item_${index}_quantity`]}</div>
                  )}
                </div>

                <div>
                  <input
                    type="number"
                    className={`form-input ${errors[`item_${index}_price`] ? 'error' : ''}`}
                    value={item.price}
                    onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                    placeholder="Price"
                    min="0"
                    step="0.01"
                  />
                  {errors[`item_${index}_price`] && (
                    <div className="error-message">{errors[`item_${index}_price`]}</div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {formData.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="btn btn-danger"
                      style={{
                        padding: '6px',
                        borderRadius: '6px'
                      }}
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="notes">
              Notes
            </label>
            <textarea
              id="notes"
              className="form-input"
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Add any notes or payment terms..."
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 0',
            borderTop: '1px solid var(--border)',
            marginTop: '24px'
          }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              Total: ${total.toLocaleString()}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                {invoice ? 'Update Invoice' : 'Create Invoice'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceForm;
