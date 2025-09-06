import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Sample data structure
const initialState = {
  categories: [
    {
      id: 'cat-3',
      name: 'Visualization',
      widgets: [
        {
          id: 'widget-5',
          name: 'Traffic Sources',
          type: 'chart',
          chartType: 'pie',
          content: {
            data: [
              { name: 'Desktop', value: 45 },
              { name: 'Mobile', value: 35 },
              { name: 'Tablet', value: 20 }
            ]
          }
        },
        {
          id: 'widget-6',
          name: 'Growth Trends',
          type: 'chart',
          chartType: 'area',
          content: {
            data: [
              { name: 'Q1', value: 400 },
              { name: 'Q2', value: 600 },
              { name: 'Q3', value: 800 },
              { name: 'Q4', value: 1200 },
            ]
          }
        },
        {
          id: 'widget-7',
          name: 'Data Points',
          type: 'chart',
          chartType: 'scatter',
          content: {
            data: [
              { name: 'Point 1', value: 100 },
              { name: 'Point 2', value: 200 },
              { name: 'Point 3', value: 150 },
              { name: 'Point 4', value: 300 },
              { name: 'Point 5', value: 250 },
            ]
          }
        }
      ]
    },
    {
      id: 'cat-1',
      name: 'Analytics',
      widgets: [
        {
          id: 'widget-1',
          name: 'Sales Overview',
          type: 'chart',
          chartType: 'line',
          content: {
            data: [
              { name: 'Jan', value: 400 },
              { name: 'Feb', value: 300 },
              { name: 'Mar', value: 600 },
              { name: 'Apr', value: 800 },
              { name: 'May', value: 500 },
              { name: 'Jun', value: 700 },
            ]
          }
        },
        {
          id: 'widget-2',
          name: 'User Activity',
          type: 'text',
          content: {
            text: 'User activity has increased by 25% this month compared to last month. The peak hours are between 2-4 PM.'
          }
        }
      ]
    },
    {
      id: 'cat-2',
      name: 'Performance',
      widgets: [
        {
          id: 'widget-3',
          name: 'Server Status',
          type: 'text',
          content: {
            text: 'All servers are running optimally. Uptime: 99.9%. Response time: 120ms average.'
          }
        },
        {
          id: 'widget-4',
          name: 'Response Time',
          type: 'chart',
          chartType: 'bar',
          content: {
            data: [
              { name: 'Mon', value: 120 },
              { name: 'Tue', value: 95 },
              { name: 'Wed', value: 110 },
              { name: 'Thu', value: 85 },
              { name: 'Fri', value: 105 },
              { name: 'Sat', value: 90 },
              { name: 'Sun', value: 115 },
            ]
          }
        }
      ]
    }
  ],
  searchTerm: '',
  showAddWidgetModal: false,
  selectedCategoryId: null
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets.push({
          id: uuidv4(),
          ...widget
        });
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(widget => widget.id !== widgetId);
      }
    },
    toggleAddWidgetModal: (state, action) => {
      state.showAddWidgetModal = action.payload;
    },
    setSelectedCategoryId: (state, action) => {
      state.selectedCategoryId = action.payload;
    }
  }
});

export const {
  setSearchTerm,
  addWidget,
  removeWidget,
  toggleAddWidgetModal,
  setSelectedCategoryId
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
