import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { InvoiceProvider, useInvoices } from './contexts/InvoiceContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatusFilter from './components/StatusFilter';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';
import InvoiceDetail from './components/InvoiceDetail';
import DeleteModal from './components/DeleteModal';

const AppContent = () => {
  const { invoices, createInvoice, updateInvoice, deleteInvoice, getInvoice, getFilteredInvoices } = useInvoices();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [viewingInvoice, setViewingInvoice] = useState(null);
  const [deletingInvoice, setDeletingInvoice] = useState(null);

  const filteredInvoices = getFilteredInvoices(currentFilter);

  const handleNewInvoice = () => {
    setEditingInvoice(null);
    setShowForm(true);
  };

  const handleEditInvoice = (id) => {
    const invoice = getInvoice(id);
    if (invoice) {
      setEditingInvoice(invoice);
      setShowForm(true);
    }
  };

  const handleViewInvoice = (id) => {
    const invoice = getInvoice(id);
    if (invoice) {
      setViewingInvoice(invoice);
    }
  };

  const handleDeleteInvoice = (id) => {
    setDeletingInvoice(id);
  };

  const handleConfirmDelete = () => {
    if (deletingInvoice) {
      deleteInvoice(deletingInvoice);
      setDeletingInvoice(null);
    }
  };

  const handleSaveInvoice = (invoiceData) => {
    if (editingInvoice) {
      updateInvoice(editingInvoice.id, invoiceData);
    } else {
      createInvoice(invoiceData);
    }
    setShowForm(false);
    setEditingInvoice(null);
  };

  const handleStatusChange = (id, newStatus) => {
    updateInvoice(id, { status: newStatus });
    if (viewingInvoice && viewingInvoice.id === id) {
      setViewingInvoice(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingInvoice(null);
  };

  const handleCloseDetail = () => {
    setViewingInvoice(null);
  };

  const handleCloseDelete = () => {
    setDeletingInvoice(null);
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Header onNewInvoice={handleNewInvoice} />
        
        <main style={{ 
          flex: 1, 
          padding: '32px',
          backgroundColor: 'var(--bg-primary)',
          overflowY: 'auto'
        }}>
          <div className="container">
            <StatusFilter 
              currentFilter={currentFilter} 
              onFilterChange={setCurrentFilter} 
            />
            
            <InvoiceList
              invoices={filteredInvoices}
              onView={handleViewInvoice}
              onEdit={handleEditInvoice}
              onDelete={handleDeleteInvoice}
            />
          </div>
        </main>
      </div>

      {showForm && (
        <InvoiceForm
          invoice={editingInvoice}
          onSave={handleSaveInvoice}
          onCancel={handleCloseForm}
        />
      )}

      {viewingInvoice && (
        <InvoiceDetail
          invoice={viewingInvoice}
          onClose={handleCloseDetail}
          onEdit={handleEditInvoice}
          onStatusChange={handleStatusChange}
        />
      )}

      {deletingInvoice && (
        <DeleteModal
          invoiceId={deletingInvoice}
          onConfirm={handleConfirmDelete}
          onCancel={handleCloseDelete}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <InvoiceProvider>
        <AppContent />
      </InvoiceProvider>
    </ThemeProvider>
  );
}

export default App;
