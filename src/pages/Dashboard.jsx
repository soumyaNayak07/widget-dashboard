import { useSelector } from 'react-redux';
import SearchBar from '../components/SearchBar';
import Category from '../components/Category';
import AddWidgetForm from '../components/AddWidgetForm';

const Dashboard = () => {
  const { categories, searchTerm } = useSelector(state => state.dashboard);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-2">Widget Dashboard</h1>
                <p className="text-blue-100 text-lg">Create, manage, and visualize your data</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <SearchBar />

        {/* Search Results Info */}
        {searchTerm && (
          <div className="mb-6">
            <p className="text-sm text-gray-600">
              Showing results for "{searchTerm}"
            </p>
          </div>
        )}

        {/* Categories */}
        <div className="space-y-8">
          {categories.map(category => (
            <Category
              key={category.id}
              category={category}
              searchTerm={searchTerm}
            />
          ))}
        </div>

        {/* Empty State when no categories */}
        {categories.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No categories found</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating your first category.</p>
          </div>
        )}
      </main>

      {/* Add Widget Modal */}
      <AddWidgetForm />
    </div>
  );
};

export default Dashboard;
