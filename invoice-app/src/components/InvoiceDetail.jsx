import React from 'react';
import { X, Edit, Check, Clock, FileText } from 'lucide-react';

const InvoiceDetail = ({ invoice, onClose, onEdit, onStatusChange }) => {
  if (!invoice) return null;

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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'draft':
        return <FileText size={16} />;
      case 'pending':
        return <Clock size={16} />;
      case 'paid':
        return <Check size={16} />;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const canMarkAsPaid = invoice.status === 'pending';
  const canEdit = invoice.status === 'draft' || invoice.status === 'pending';

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            Invoice {invoice.id}
          </h2>
          <button
            onClick={onClose}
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

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '32px'
        }}>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Client
            </div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '4px' }}>
              {invoice.clientName}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              {invoice.clientEmail}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span className={`status-badge ${getStatusClass(invoice.status)}`} style={{ marginBottom: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              {getStatusIcon(invoice.status)}
              {invoice.status}
            </span>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              ${invoice.amount.toLocaleString()}
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          marginBottom: '32px'
        }}>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Created Date
            </div>
            <div style={{ fontSize: '16px', color: 'var(--text-primary)' }}>
              {formatDate(invoice.createdAt)}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Due Date
            </div>
            <div style={{ fontSize: '16px', color: 'var(--text-primary)' }}>
              {formatDate(invoice.dueDate)}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '16px' }}>
            Invoice Items
          </h3>
          <div style={{
            backgroundColor: 'var(--bg-tertiary)',
            borderRadius: '8px',
            padding: '16px'
          }}>
            {invoice.items.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: index < invoice.items.length - 1 ? '1px solid var(--border)' : 'none'
              }}>
                <div style={{ flex: 2 }}>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                    {item.description}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Qty: {item.quantity} × ${item.price.toLocaleString()}
                  </div>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  ${(item.quantity * item.price).toLocaleString()}
                </div>
              </div>
            ))}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 0 0',
              borderTop: '2px solid var(--border)',
              marginTop: '8px'
            }}>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                Total
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent)' }}>
                ${invoice.amount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {invoice.notes && (
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '12px' }}>
              Notes
            </h3>
            <div style={{
              backgroundColor: 'var(--bg-tertiary)',
              borderRadius: '8px',
              padding: '16px',
              fontSize: '14px',
              color: 'var(--text-secondary)',
              lineHeight: '1.6'
            }}>
              {invoice.notes}
            </div>
          </div>
        )}

        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end',
          paddingTop: '24px',
          borderTop: '1px solid var(--border)'
        }}>
          {canEdit && (
            <button
              onClick={() => onEdit(invoice.id)}
              className="btn btn-secondary"
            >
              <Edit size={16} style={{ marginRight: '8px' }} />
              Edit Invoice
            </button>
          )}

          {canMarkAsPaid && (
            <button
              onClick={() => onStatusChange(invoice.id, 'paid')}
              className="btn btn-success"
            >
              <Check size={16} style={{ marginRight: '8px' }} />
              Mark as Paid
            </button>
          )}

          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetail;
