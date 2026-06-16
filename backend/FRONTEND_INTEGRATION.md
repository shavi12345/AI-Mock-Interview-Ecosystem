# Frontend Integration Examples

## 📦 Setup Axios Service

Create this file in your frontend: `frontend/src/services/api.js`

```javascript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

export default api;
```

Add to `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:3000/api
```

---

## 🎣 React Hook for API Calls

Create: `frontend/src/hooks/useTestItems.js`

```javascript
import { useState, useCallback } from 'react';
import api from '@/services/api';

export const useTestItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all items
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/test-items');
      setItems(response.data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new item
  const createItem = useCallback(async (title, description) => {
    try {
      const response = await api.post('/test-items', {
        title,
        description,
        status: 'active',
      });
      setItems((prev) => [...prev, response.data]);
      return response.data;
    } catch (err) {
      console.error('Failed to create item:', err);
      throw err;
    }
  }, []);

  // Update item
  const updateItem = useCallback(async (id, title, description, status) => {
    try {
      const response = await api.put(`/test-items/${id}`, {
        title,
        description,
        status,
      });
      setItems((prev) =>
        prev.map((item) => (item._id === id ? response.data : item))
      );
      return response.data;
    } catch (err) {
      console.error('Failed to update item:', err);
      throw err;
    }
  }, []);

  // Delete item
  const deleteItem = useCallback(async (id) => {
    try {
      await api.delete(`/test-items/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error('Failed to delete item:', err);
      throw err;
    }
  }, []);

  return {
    items,
    loading,
    error,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
  };
};
```

---

## 💻 React Component Example

Create: `frontend/src/pages/BackendTest.jsx`

```javascript
import { useEffect } from 'react';
import { useTestItems } from '@/hooks/useTestItems';
import toast from 'react-hot-toast';

export default function BackendTest() {
  const { items, loading, error, fetchItems, createItem, deleteItem } = useTestItems();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleCreateItem = async () => {
    try {
      const title = prompt('Enter item title:');
      const description = prompt('Enter item description:');
      
      if (title && description) {
        await createItem(title, description);
        toast.success('Item created successfully!');
      }
    } catch (err) {
      toast.error('Failed to create item');
    }
  };

  const handleDeleteItem = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await deleteItem(id);
        toast.success('Item deleted successfully!');
      } catch (err) {
        toast.error('Failed to delete item');
      }
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Backend Connection Test</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
          Error: {error}
        </div>
      )}

      {/* Status */}
      <div className="mb-6 p-4 bg-blue-100 rounded">
        <p className="text-blue-900">
          {loading ? 'Loading...' : `${items.length} items loaded`}
        </p>
      </div>

      {/* Create Button */}
      <button
        onClick={handleCreateItem}
        className="mb-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        + Create Item
      </button>

      {/* Items List */}
      <div className="grid gap-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="p-4 border rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="px-2 py-1 bg-gray-200 rounded">
                {item.status}
              </span>
              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
            <button
              onClick={() => handleDeleteItem(item._id)}
              className="mt-2 px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && !loading && (
        <p className="text-center text-gray-500 py-8">No items found. Create one!</p>
      )}
    </div>
  );
}
```

---

## 🔍 Health Check Service

Create: `frontend/src/services/healthService.js`

```javascript
import api from './api';

export const checkBackendHealth = async () => {
  try {
    const response = await api.get('/health');
    return {
      isHealthy: response.success,
      message: response.message,
      timestamp: response.timestamp,
    };
  } catch (error) {
    return {
      isHealthy: false,
      message: 'Backend connection failed',
      error: error.message,
    };
  }
};
```

Usage:
```javascript
import { checkBackendHealth } from '@/services/healthService';

useEffect(() => {
  checkBackendHealth().then((health) => {
    if (health.isHealthy) {
      console.log('✅ Backend is healthy');
    } else {
      console.log('❌ Backend connection failed');
    }
  });
}, []);
```

---

## 🎯 Fetch Data on Component Mount

```javascript
import { useEffect, useState } from 'react';
import api from '@/services/api';

export default function DataDisplay() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/test-items');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {data?.map((item) => (
        <div key={item._id}>{item.title}</div>
      ))}
    </div>
  );
}
```

---

## 📝 Form Submission Example

```javascript
import { useState } from 'react';
import api from '@/services/api';
import toast from 'react-hot-toast';

export default function CreateItemForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/test-items', {
        title,
        description,
        status: 'active',
      });

      toast.success('Item created successfully!');
      setTitle('');
      setDescription('');
      
      // Optionally refetch items here
    } catch (error) {
      toast.error('Failed to create item');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4">
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          rows="3"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create Item'}
      </button>
    </form>
  );
}
```

---

## 🚨 Error Handling Pattern

```javascript
const handleApiCall = async () => {
  try {
    // API call
    const response = await api.post('/test-items', data);
    return response;
  } catch (error) {
    // Handle different error types
    if (error.response?.status === 400) {
      console.error('Validation error:', error.response.data.message);
    } else if (error.response?.status === 401) {
      console.error('Unauthorized');
    } else if (error.response?.status === 500) {
      console.error('Server error');
    } else {
      console.error('Network error:', error.message);
    }
    
    throw error;
  }
};
```

---

## 🔐 Error Boundary (React 16.8+)

```javascript
import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Backend Connection Failed. Please refresh.</h2>;
    }

    return this.props.children;
  }
}
```

Usage:
```javascript
<ErrorBoundary>
  <BackendTest />
</ErrorBoundary>
```

---

## 📊 State Management with Context

Create: `frontend/src/context/DataContext.jsx`

```javascript
import { createContext, useContext, useState } from 'react';
import api from '@/services/api';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await api.get('/test-items');
      setItems(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DataContext.Provider value={{ items, loading, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
```

Usage:
```javascript
import { useData } from '@/context/DataContext';

function MyComponent() {
  const { items, loading, fetchItems } = useData();
  
  useEffect(() => {
    fetchItems();
  }, []);

  return <div>{items.map((item) => ...)}</div>;
}
```

---

## ✅ Testing API Integration

Create: `frontend/src/components/BackendTester.jsx`

```javascript
import { useState, useEffect } from 'react';
import api from '@/services/api';

export default function BackendTester() {
  const [health, setHealth] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const test = async () => {
      try {
        const response = await api.get('/health');
        setHealth(response);
        setConnected(true);
      } catch (error) {
        setConnected(false);
      }
    };
    test();
  }, []);

  return (
    <div className="p-4 border rounded">
      <h3 className="font-bold mb-2">Backend Status</h3>
      <div className={`text-sm ${connected ? 'text-green-600' : 'text-red-600'}`}>
        {connected ? '✅ Connected' : '❌ Disconnected'}
      </div>
      {health && (
        <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">
          {JSON.stringify(health, null, 2)}
        </pre>
      )}
    </div>
  );
}
```

---

## 📚 TypeScript Support

Create: `frontend/src/types/api.ts`

```typescript
export interface TestItem {
  _id: string;
  title: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface CreateItemPayload {
  title: string;
  description: string;
  status?: 'active' | 'inactive';
}
```

Usage:
```typescript
import type { TestItem, ApiResponse } from '@/types/api';

const response: ApiResponse<TestItem[]> = await api.get('/test-items');
```

---

**Last Updated**: 2026-06-09
