import React, { createContext, useContext, useEffect, useState } from 'react';

const InvoiceContext = createContext();

export const useInvoices = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoices must be used within an InvoiceProvider');
  }
  return context;
};

export const InvoiceProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(() => {
    const savedInvoices = localStorage.getItem('invoices');
    if (savedInvoices) {
      return JSON.parse(savedInvoices);
    }
    return [
      {
        id: 'INV-001',
        clientName: 'Alex Thompson',
        clientEmail: 'alex@example.com',
        dueDate: '2024-01-15',
        amount: 2500,
        status: 'paid',
        items: [
          { description: 'Web Design', quantity: 1, price: 1500 },
          { description: 'Development', quantity: 20, price: 50 }
        ],
        createdAt: '2024-01-01',
        notes: 'Payment received via bank transfer'
      },
      {
        id: 'INV-002',
        clientName: 'Sarah Chen',
        clientEmail: 'sarah@example.com',
        dueDate: '2024-01-20',
        amount: 1800,
        status: 'pending',
        items: [
          { description: 'UI/UX Design', quantity: 1, price: 1200 },
          { description: 'Consultation', quantity: 3, price: 200 }
        ],
        createdAt: '2024-01-05',
        notes: 'Payment terms: Net 15'
      },
      {
        id: 'INV-003',
        clientName: 'Mike Johnson',
        clientEmail: 'mike@example.com',
        dueDate: '2024-01-25',
        amount: 3200,
        status: 'draft',
        items: [
          { description: 'Mobile App Development', quantity: 1, price: 2500 },
          { description: 'Testing', quantity: 14, price: 50 }
        ],
        createdAt: '2024-01-10',
        notes: 'Draft - pending client approval'
      },
      {
        id: 'INV-004',
        clientName: 'Emily Davis',
        clientEmail: 'emily@example.com',
        dueDate: '2024-01-18',
        amount: 950,
        status: 'pending',
        items: [
          { description: 'Logo Design', quantity: 1, price: 750 },
          { description: 'Brand Guidelines', quantity: 1, price: 200 }
        ],
        createdAt: '2024-01-08',
        notes: '50% deposit received'
      },
      {
        id: 'INV-005',
        clientName: 'David Wilson',
        clientEmail: 'david@example.com',
        dueDate: '2024-01-22',
        amount: 4500,
        status: 'paid',
        items: [
          { description: 'E-commerce Website', quantity: 1, price: 4000 },
          { description: 'SEO Optimization', quantity: 1, price: 500 }
        ],
        createdAt: '2024-01-03',
        notes: 'Full payment completed'
      },
      {
        id: 'INV-006',
        clientName: 'Lisa Anderson',
        clientEmail: 'lisa@example.com',
        dueDate: '2024-01-28',
        amount: 2100,
        status: 'draft',
        items: [
          { description: 'Content Creation', quantity: 10, price: 150 },
          { description: 'Social Media Management', quantity: 1, price: 600 }
        ],
        createdAt: '2024-01-12',
        notes: 'Waiting for content approval'
      },
      {
        id: 'INV-007',
        clientName: 'James Taylor',
        clientEmail: 'james@example.com',
        dueDate: '2024-01-30',
        amount: 1750,
        status: 'pending',
        items: [
          { description: 'Video Production', quantity: 1, price: 1500 },
          { description: 'Editing', quantity: 5, price: 50 }
        ],
        createdAt: '2024-01-11',
        notes: 'Payment due upon completion'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices));
  }, [invoices]);

  const generateId = () => {
    const maxId = invoices.reduce((max, invoice) => {
      const num = parseInt(invoice.id.split('-')[1]);
      return num > max ? num : max;
    }, 0);
    return `INV-${String(maxId + 1).padStart(3, '0')}`;
  };

  const createInvoice = (invoiceData) => {
    const newInvoice = {
      ...invoiceData,
      id: generateId(),
      createdAt: new Date().toISOString().split('T')[0],
      amount: invoiceData.items.reduce((total, item) => total + (item.quantity * item.price), 0)
    };
    setInvoices(prev => [...prev, newInvoice]);
    return newInvoice;
  };

  const updateInvoice = (id, updatedData) => {
    setInvoices(prev => prev.map(invoice => {
      if (invoice.id === id) {
        return {
          ...invoice,
          ...updatedData,
          amount: updatedData.items?.reduce((total, item) => total + (item.quantity * item.price), 0) || invoice.amount
        };
      }
      return invoice;
    }));
  };

  const deleteInvoice = (id) => {
    setInvoices(prev => prev.filter(invoice => invoice.id !== id));
  };

  const getInvoice = (id) => {
    return invoices.find(invoice => invoice.id === id);
  };

  const getFilteredInvoices = (status) => {
    if (status === 'all') return invoices;
    return invoices.filter(invoice => invoice.status === status);
  };

  return (
    <InvoiceContext.Provider value={{
      invoices,
      createInvoice,
      updateInvoice,
      deleteInvoice,
      getInvoice,
      getFilteredInvoices
    }}>
      {children}
    </InvoiceContext.Provider>
  );
};
