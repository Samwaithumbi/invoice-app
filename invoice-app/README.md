# Invoice Management Application

A modern, responsive invoice management application built with React that allows users to create, read, update, and delete invoices with advanced filtering and theming capabilities.

## Features

### Core Functionality
- ✅ **CRUD Operations**: Create, read, update, and delete invoices
- ✅ **Form Validation**: Comprehensive validation with error messages
- ✅ **Status Management**: Draft, Pending, and Paid invoice statuses
- ✅ **Filtering**: Filter invoices by status (All, Draft, Pending, Paid)
- ✅ **Dark/Light Mode**: Toggle between themes with persistence
- ✅ **Responsive Design**: Optimized for mobile, tablet, and desktop
- ✅ **Data Persistence**: LocalStorage integration for data retention

### Advanced Features
- Real-time invoice total calculation
- Dynamic item management in invoices
- Confirmation modals for destructive actions
- Keyboard navigation support
- Hover states and micro-interactions
- WCAG accessibility compliance

## Architecture

### Technology Stack
- **Frontend**: React 18 with hooks
- **Styling**: CSS with CSS custom properties
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Build Tool**: Vite

### Project Structure
```
src/
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── Header.jsx            # Top navigation bar
│   ├── InvoiceList.jsx       # Invoice list display
│   ├── InvoiceForm.jsx       # Create/edit form
│   ├── InvoiceDetail.jsx     # Invoice detail view
│   ├── StatusFilter.jsx      # Status filter component
│   └── DeleteModal.jsx       # Delete confirmation modal
├── contexts/
│   ├── ThemeContext.jsx      # Theme management
│   └── InvoiceContext.jsx    # Invoice state management
├── styles/
│   └── responsive.css        # Responsive design styles
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

### State Management
- **Theme Context**: Manages light/dark theme with LocalStorage persistence
- **Invoice Context**: Handles all invoice CRUD operations with LocalStorage

## Installation and Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd invoice-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Usage

### Creating an Invoice
1. Click the "New Invoice" button in the header
2. Fill in required client information (name, email)
3. Set due date and status
4. Add invoice items with descriptions, quantities, and prices
5. Add optional notes
6. Save the invoice

### Managing Invoices
- **View**: Click the eye icon to see full invoice details
- **Edit**: Click the edit icon to modify invoice information
- **Delete**: Click the trash icon with confirmation modal
- **Mark as Paid**: Use the "Mark as Paid" button in detail view for pending invoices

### Filtering
- Use the status filter buttons to view invoices by status
- Filters update the list in real-time
- Empty states display when no invoices match the filter

### Theme Toggle
- Click the theme toggle button in the header
- Preference is saved and persists across sessions
- All components adapt to the selected theme

## Data Model

### Invoice Structure
```javascript
{
  id: "INV-001",
  clientName: "Client Name",
  clientEmail: "client@example.com",
  dueDate: "2024-01-15",
  amount: 2500,
  status: "pending", // draft, pending, paid
  items: [
    {
      description: "Service Description",
      quantity: 1,
      price: 1500
    }
  ],
  createdAt: "2024-01-01",
  notes: "Optional notes"
}
```

## Accessibility Features

### WCAG 2.1 AA Compliance
- Semantic HTML5 structure
- Proper heading hierarchy
- Form labels and descriptions
- ARIA labels and roles
- Keyboard navigation support
- Focus management in modals
- Screen reader compatibility

### Keyboard Navigation
- Tab navigation through all interactive elements
- Escape key to close modals
- Enter key to activate buttons and forms
- Focus trapping within modals

## Responsive Design

### Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

### Features
- Collapsible sidebar on mobile
- Touch-friendly button sizes (44px minimum)
- Responsive grid layouts
- Optimized form layouts
- Adaptive typography

## Browser Support

### Modern Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features Used
- CSS Custom Properties
- CSS Grid and Flexbox
- ES6+ JavaScript
- LocalStorage API

## Performance Optimizations

### Implementation
- Component memoization where appropriate
- Efficient state management
- Optimized re-renders
- Minimal bundle size
- Lazy loading capabilities

### Metrics
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

## Security Considerations

### Client-Side Security
- Input sanitization
- XSS prevention
- Data validation
- Secure LocalStorage usage

### Recommendations for Production
- Implement authentication
- Add server-side validation
- Use HTTPS
- Implement CORS policies
- Add rate limiting

## Future Enhancements

### Planned Features
- [ ] PDF invoice generation
- [ ] Email invoice sending
- [ ] Advanced reporting
- [ ] Multi-currency support
- [ ] Recurring invoices
- [ ] Payment integration
- [ ] Advanced search
- [ ] Bulk operations
- [ ] Data export/import
- [ ] User roles and permissions

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit testing with Jest
- [ ] E2E testing with Cypress
- [ ] PWA capabilities
- [ ] Offline support
- [ ] Real-time updates
- [ ] Database integration
- [ ] API backend
- [ ] Caching strategy
- [ ] Performance monitoring

## Contributing

### Development Guidelines
1. Follow existing code style
2. Write meaningful commit messages
3. Test all functionality
4. Update documentation
5. Ensure accessibility compliance

### Code Style
- Use functional components with hooks
- Follow React best practices
- Implement proper error handling
- Maintain consistent naming conventions
- Write clean, readable code

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions, issues, or contributions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ using React and modern web technologies**
