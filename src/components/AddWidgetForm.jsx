import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addWidget, toggleAddWidgetModal } from '../features/dashboard/dashboardSlice';

const AddWidgetForm = () => {
  const dispatch = useDispatch();
  const { showAddWidgetModal, selectedCategoryId, categories } = useSelector(state => state.dashboard);
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'text',
    chartType: 'line',
    content: {
      text: '',
      data: []
    }
  });

  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);

  const handleClose = () => {
    dispatch(toggleAddWidgetModal(false));
    setFormData({
      name: '',
      type: 'text',
      chartType: 'line',
      content: {
        text: '',
        data: []
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter a widget name');
      return;
    }

    if (formData.type === 'text' && !formData.content.text.trim()) {
      alert('Please enter text content');
      return;
    }

    if (formData.type === 'chart') {
      // Generate sample data based on chart type
      let sampleData;
      
      if (formData.chartType === 'pie') {
        sampleData = [
          { name: 'Desktop', value: 45 },
          { name: 'Mobile', value: 35 },
          { name: 'Tablet', value: 20 }
        ];
      } else {
        sampleData = [
          { name: 'Jan', value: Math.floor(Math.random() * 1000) + 100 },
          { name: 'Feb', value: Math.floor(Math.random() * 1000) + 100 },
          { name: 'Mar', value: Math.floor(Math.random() * 1000) + 100 },
          { name: 'Apr', value: Math.floor(Math.random() * 1000) + 100 },
          { name: 'May', value: Math.floor(Math.random() * 1000) + 100 },
          { name: 'Jun', value: Math.floor(Math.random() * 1000) + 100 },
        ];
      }
      formData.content.data = sampleData;
    }

    dispatch(addWidget({
      categoryId: selectedCategoryId,
      widget: formData
    }));

    handleClose();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') {
      setFormData(prev => ({
        ...prev,
        type: value,
        content: value === 'chart' ? { data: [] } : { text: '' }
      }));
    } else if (name === 'chartType') {
      setFormData(prev => ({
        ...prev,
        chartType: value
      }));
    } else if (name === 'text') {
      setFormData(prev => ({
        ...prev,
        content: { ...prev.content, text: value }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  if (!showAddWidgetModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Add Widget to {selectedCategory?.name}
              </h3>
              <p className="text-sm text-gray-500">Create a new widget for your dashboard</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Widget Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Widget Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter widget name"
                required
              />
            </div>

            {/* Widget Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-3">
                🎯 Widget Type
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white font-medium"
              >
                <option value="text">📝 Text Widget - Display text content</option>
                <option value="chart">📊 Chart Widget - Visualize data with charts</option>
              </select>
            </div>

            {/* Chart Type (only show if chart is selected) */}
            {formData.type === 'chart' && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-blue-300 transform transition-all duration-300 scale-100">
                <label htmlFor="chartType" className="block text-sm font-semibold text-blue-800 mb-3">
                  📊 Chart Type Selection
                </label>
                <select
                  id="chartType"
                  name="chartType"
                  value={formData.chartType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white font-medium shadow-sm hover:shadow-md transition-shadow"
                >
                  <option value="line">📈 Line Chart - Perfect for trends</option>
                  <option value="bar">📊 Bar Chart - Great for comparisons</option>
                  <option value="area">📉 Area Chart - Ideal for cumulative data</option>
                  <option value="pie">🥧 Pie Chart - Perfect for proportions</option>
                  <option value="scatter">🔵 Scatter Chart - Excellent for correlations</option>
                </select>
                <p className="text-xs text-blue-600 mt-2 font-medium">
                  ✨ Choose the chart type that best represents your data
                </p>
              </div>
            )}

            {/* Content based on type */}
            {formData.type === 'text' && (
              <div>
                <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-2">
                  Text Content
                </label>
                <textarea
                  id="text"
                  name="text"
                  value={formData.content.text}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter text content"
                  required
                />
              </div>
            )}

            {formData.type === 'chart' && (
              <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {formData.chartType} Chart Preview
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Your {formData.chartType} chart will display sample data automatically. 
                  {formData.chartType === 'pie' ? ' Perfect for showing proportions and percentages.' : ' Great for visualizing trends and comparisons.'}
                </p>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 mt-8 p-6 bg-gray-50 rounded-b-2xl">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Add Widget</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWidgetForm;
