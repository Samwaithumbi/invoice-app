import React from 'react';
import { FileText, User } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar" style={{
      width: '250px',
      height: '100vh',
      backgroundColor: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px'
    }}>
      <div className="logo" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '48px',
        fontSize: '20px',
        fontWeight: 'bold',
        color: 'var(--text-primary)'
      }}>
        <FileText size={28} style={{ color: 'var(--accent)' }} />
        <span>InvoiceHub</span>
      </div>

      <nav style={{ flex: 1 }}>
        <div style={{
          padding: '12px 16px',
          borderRadius: '8px',
          backgroundColor: 'var(--accent)',
          color: 'white',
          marginBottom: '8px',
          cursor: 'pointer'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FileText size={20} />
            <span>Invoices</span>
          </div>
        </div>
      </nav>

      <div className="user-profile" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '16px',
        borderRadius: '8px',
        backgroundColor: 'var(--bg-tertiary)',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <User size={20} />
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
            Admin User
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            admin@invoicehub.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
