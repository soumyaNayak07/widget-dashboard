import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../features/dashboard/dashboardSlice';

const SearchBar = () => {
  const dispatch = useDispatch();
  const { searchTerm } = useSelector(state => state.dashboard);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const clearSearch = () => {
    dispatch(setSearchTerm(''));
  };

  return (
    <div className="relative max-w-2xl mx-auto mb-12">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
        className="block w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:placeholder-gray-300 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg shadow-lg hover:shadow-xl"
        placeholder="Search widgets by name across all categories..."
      />
      {searchTerm && (
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          <button
            onClick={clearSearch}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-full hover:bg-gray-100"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
