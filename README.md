# Widget Dashboard

A modern, responsive dashboard application built with React, Redux Toolkit, and Tailwind CSS. This project allows users to manage widgets across different categories with real-time search functionality and dynamic chart rendering.

## Features

- **Category-based Widget Organization**: Organize widgets into different categories
- **Dynamic Widget Types**: Support for both text and chart widgets
- **Interactive Charts**: Beautiful charts powered by Recharts library
- **Global Search**: Search widgets by name across all categories
- **Add/Remove Widgets**: Easy widget management with modal forms
- **Responsive Design**: Clean, modern UI that works on all devices
- **State Management**: Robust state management with Redux Toolkit

## Tech Stack

- **React 19** - Modern React with latest features
- **Redux Toolkit** - Predictable state management
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **Vite** - Fast build tool and development server
- **UUID** - Unique identifier generation

## Project Structure

```
src/
├── app/
│   └── store.js                 # Redux store configuration
├── components/
│   ├── Widget.jsx              # Individual widget component
│   ├── Category.jsx            # Category container component
│   ├── AddWidgetForm.jsx       # Modal form for adding widgets
│   └── SearchBar.jsx           # Global search component
├── features/
│   └── dashboard/
│       └── dashboardSlice.js   # Redux slice for dashboard state
├── pages/
│   └── Dashboard.jsx           # Main dashboard page
├── App.jsx                     # Root component with Redux Provider
└── main.jsx                    # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Adding Widgets

1. Click the "Add Widget" button in any category
2. Fill in the widget details:
   - **Name**: Enter a descriptive name for your widget
   - **Type**: Choose between "Text Widget" or "Chart Widget"
   - **Content**: For text widgets, enter your content. Chart widgets will display sample data automatically
3. Click "Add Widget" to save

### Managing Widgets

- **Remove Widgets**: Click the "X" button in the top-right corner of any widget
- **Search Widgets**: Use the search bar at the top to filter widgets by name across all categories
- **View Charts**: Chart widgets automatically display interactive line charts with sample data

### Widget Types

#### Text Widgets
- Display custom text content
- Perfect for notes, descriptions, or status updates
- Fully editable content

#### Chart Widgets
- Interactive line charts powered by Recharts
- Sample data generated automatically
- Responsive design that adapts to container size

## State Management

The application uses Redux Toolkit for state management with the following structure:

```javascript
{
  dashboard: {
    categories: [
      {
        id: 'category-id',
        name: 'Category Name',
        widgets: [
          {
            id: 'widget-id',
            name: 'Widget Name',
            type: 'text' | 'chart',
            content: { text: '...' } | { data: [...] }
          }
        ]
      }
    ],
    searchTerm: '',
    showAddWidgetModal: false,
    selectedCategoryId: null
  }
}
```

## Customization

### Adding New Widget Types

1. Update the widget type options in `AddWidgetForm.jsx`
2. Add rendering logic in `Widget.jsx`
3. Update the Redux slice if needed

### Styling

The application uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Global styles in `src/index.css`
- Component-specific styles using Tailwind classes

### Chart Customization

Charts are built with Recharts. You can customize:
- Chart types (Line, Bar, Area, etc.)
- Colors and styling
- Data formatting
- Interactive features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

---

**Happy Dashboard Building! 🚀**