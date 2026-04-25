import React from 'react';
import { Eye, Edit, Trash2 } from 'lucide-react';

const InvoiceList = ({ invoices, onView, onEdit, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'draft':
        return 'status-draft';
      case 'pending':
        return 'status-pending';
      case 'paid':
        return 'status-paid';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (invoices.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
        <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
          No invoices found
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
          Create your first invoice to get started
        </div>
      </div>
    );
  }

  return (
    <div className="invoice-list">
      {invoices.map(invoice => (
        <div
          key={invoice.id}
          className="card"
          style={{
            marginBottom: '16px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 24px var(--shadow)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 8px var(--shadow)';
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '4px' }}>
                {invoice.id}
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Due {formatDate(invoice.dueDate)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '8px' }}>
                ${invoice.amount.toLocaleString()}
              </div>
              <span className={`status-badge ${getStatusClass(invoice.status)}`}>
                {invoice.status}
              </span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '16px',
            borderTop: '1px solid var(--border)'
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                {invoice.clientName}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {invoice.clientEmail}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onView(invoice.id);
                }}
                className="btn btn-secondary"
                style={{
                  padding: '6px 12px',
                  fontSize: '12px'
                }}
                aria-label={`View invoice ${invoice.id}`}
              >
                <Eye size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(invoice.id);
                }}
                className="btn btn-secondary"
                style={{
                  padding: '6px 12px',
                  fontSize: '12px'
                }}
                aria-label={`Edit invoice ${invoice.id}`}
              >
                <Edit size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(invoice.id);
                }}
                className="btn btn-danger"
                style={{
                  padding: '6px 12px',
                  fontSize: '12px'
                }}
                aria-label={`Delete invoice ${invoice.id}`}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InvoiceList;
