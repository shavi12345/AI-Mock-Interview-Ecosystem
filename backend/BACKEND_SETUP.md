# Backend Setup Guide

## 📋 Project Overview
This is a professional, modular Node.js + Express backend with:
- ✅ MongoDB integration with Mongoose
- ✅ Cloudinary configuration
- ✅ CORS enabled for frontend communication
- ✅ JSON body parsing
- ✅ Error handling middleware
- ✅ Health check and test APIs
- ✅ Consistent response formatting
- ✅ Environment-based configuration

---

## 🚀 Installation & Setup

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Verify `.env` File
Make sure `.env` contains:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=3000
NODE_ENV=development
```

### Step 3: Start the Server
```bash
npm run dev
# or
npm start
```

**Expected Output:**
```
✅ [SUCCESS] 2026-06-09T... - Server running on http://localhost:3000
ℹ️  [INFO] 2026-06-09T... - API Base: http://localhost:3000/api
✅ MongoDB connected successfully
✅ Cloudinary configured successfully
```

---

## 📁 Final Folder Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # MongoDB connection
│   │   └── cloudinary.js         # Cloudinary setup
│   ├── controllers/
│   │   └── testController.js     # Sample API logic
│   ├── routes/
│   │   └── testRoutes.js         # API routes
│   ├── models/
│   │   └── TestModel.js          # Sample MongoDB schema
│   ├── middleware/
│   │   ├── errorHandler.js       # Error handling
│   │   └── corsMiddleware.js     # CORS configuration
│   ├── utils/
│   │   ├── logger.js             # Logging utility
│   │   └── responseHandler.js    # Response formatting
│   └── app.js                    # Express app setup
├── server.js                     # Entry point
├── package.json                  # Dependencies
├── .env                          # Environment variables
└── node_modules/
```

---

## 📡 API Endpoints

### 1. Health Check
**Test server connectivity**

```http
GET http://localhost:3000/api/health
```

**Response:**
```json
{
  "success": true,
  "message": "Backend is running smoothly",
  "data": {
    "timestamp": "2026-06-09T...",
    "environment": "development"
  },
  "timestamp": "2026-06-09T..."
}
```

### 2. Get All Test Items
**Retrieve all test data**

```http
GET http://localhost:3000/api/test-items
```

**Response:**
```json
{
  "success": true,
  "message": "Test items fetched successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Sample Item",
      "description": "Test description",
      "status": "active",
      "createdAt": "2026-06-09T...",
      "updatedAt": "2026-06-09T..."
    }
  ],
  "timestamp": "2026-06-09T..."
}
```

### 3. Create Test Item
**Add new test data**

```http
POST http://localhost:3000/api/test-items
Content-Type: application/json

{
  "title": "New Test Item",
  "description": "Item description",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Test item created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "New Test Item",
    "description": "Item description",
    "status": "active",
    "createdAt": "2026-06-09T...",
    "updatedAt": "2026-06-09T..."
  },
  "timestamp": "2026-06-09T..."
}
```

### 4. Get Test Item by ID
**Retrieve a specific item**

```http
GET http://localhost:3000/api/test-items/507f1f77bcf86cd799439012
```

### 5. Update Test Item
**Modify existing item**

```http
PUT http://localhost:3000/api/test-items/507f1f77bcf86cd799439012
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "inactive"
}
```

### 6. Delete Test Item
**Remove an item**

```http
DELETE http://localhost:3000/api/test-items/507f1f77bcf86cd799439012
```

---

## 🔗 Frontend Integration (Axios)

### Setup Axios Instance
Create `src/services/api.js` in your frontend:

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
```

### Example 1: Health Check
```javascript
import api from '@/services/api';

// Check if backend is running
const checkBackendHealth = async () => {
  try {
    const response = await api.get('/health');
    console.log('✅ Backend is healthy:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Backend connection failed:', error.message);
  }
};
```

### Example 2: Fetch All Items
```javascript
const fetchTestItems = async () => {
  try {
    const response = await api.get('/test-items');
    console.log('Items:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching items:', error.message);
  }
};
```

### Example 3: Create New Item
```javascript
const createNewItem = async (title, description) => {
  try {
    const response = await api.post('/test-items', {
      title,
      description,
      status: 'active',
    });
    console.log('✅ Item created:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('Error creating item:', error.message);
  }
};
```

### Example 4: Update Item
```javascript
const updateItem = async (itemId, title, description) => {
  try {
    const response = await api.put(`/test-items/${itemId}`, {
      title,
      description,
      status: 'active',
    });
    console.log('✅ Item updated:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('Error updating item:', error.message);
  }
};
```

### Example 5: Delete Item
```javascript
const deleteItem = async (itemId) => {
  try {
    const response = await api.delete(`/test-items/${itemId}`);
    console.log('✅ Item deleted:', response.data.data);
    return true;
  } catch (error) {
    console.error('Error deleting item:', error.message);
    return false;
  }
};
```

### Example React Hook for API Calls
```javascript
import { useState } from 'react';
import api from '@/services/api';

export const useTestItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await api.get('/test-items');
      setItems(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (title, description) => {
    try {
      const response = await api.post('/test-items', {
        title,
        description,
        status: 'active',
      });
      setItems([...items, response.data.data]);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeItem = async (itemId) => {
    try {
      await api.delete(`/test-items/${itemId}`);
      setItems(items.filter(item => item._id !== itemId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { items, loading, error, fetchItems, addItem, removeItem };
};
```

### Usage in React Component
```javascript
import { useEffect } from 'react';
import { useTestItems } from '@/hooks/useTestItems';

export default function Dashboard() {
  const { items, loading, error, fetchItems, addItem, removeItem } = useTestItems();

  useEffect(() => {
    fetchItems();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Test Items</h1>
      {items.map(item => (
        <div key={item._id}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <button onClick={() => removeItem(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
```

---

## 🧪 Postman Testing Examples

### 1. Import Collection
Create a new Postman Collection named "Backend API"

### 2. Health Check Test
```
Name: Health Check
Method: GET
URL: http://localhost:3000/api/health

Tests:
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
pm.test("Response is successful", function () {
    pm.expect(pm.response.json().success).to.equal(true);
});
```

### 3. Create Item Test
```
Name: Create Test Item
Method: POST
URL: http://localhost:3000/api/test-items

Body (raw JSON):
{
  "title": "Sample Item from Postman",
  "description": "Testing backend API",
  "status": "active"
}

Tests:
pm.test("Item created successfully", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
    pm.expect(pm.response.json().success).to.equal(true);
});

pm.test("Response has item ID", function () {
    pm.expect(pm.response.json().data._id).to.exist;
});

// Store ID for future requests
pm.environment.set("item_id", pm.response.json().data._id);
```

### 4. Get All Items Test
```
Name: Get All Items
Method: GET
URL: http://localhost:3000/api/test-items

Tests:
pm.test("Fetch items successfully", function () {
    pm.expect(pm.response.code).to.equal(200);
    pm.expect(pm.response.json().data).to.be.an('array');
});
```

### 5. Get Item by ID Test
```
Name: Get Item by ID
Method: GET
URL: http://localhost:3000/api/test-items/{{item_id}}

Tests:
pm.test("Item fetched successfully", function () {
    pm.expect(pm.response.code).to.equal(200);
    pm.expect(pm.response.json().data.title).to.exist;
});
```

### 6. Update Item Test
```
Name: Update Item
Method: PUT
URL: http://localhost:3000/api/test-items/{{item_id}}

Body (raw JSON):
{
  "title": "Updated Item Title",
  "description": "Updated description",
  "status": "inactive"
}

Tests:
pm.test("Item updated successfully", function () {
    pm.expect(pm.response.code).to.equal(200);
    pm.expect(pm.response.json().data.title).to.equal("Updated Item Title");
});
```

### 7. Delete Item Test
```
Name: Delete Item
Method: DELETE
URL: http://localhost:3000/api/test-items/{{item_id}}

Tests:
pm.test("Item deleted successfully", function () {
    pm.expect(pm.response.code).to.equal(200);
});
```

### Postman Environment Variables
```json
{
  "name": "Backend API",
  "values": [
    {
      "key": "base_url",
      "value": "http://localhost:3000/api",
      "type": "string"
    },
    {
      "key": "item_id",
      "value": "",
      "type": "string"
    }
  ]
}
```

---

## 🔧 Key Features Explained

### CORS Configuration
Frontend can connect from these URLs:
- `http://localhost:3000` (backend)
- `http://localhost:5173`, `5174`, `5175` (Vite dev servers)
- `http://127.0.0.1:5173`, `5174`, `5175`

### Error Handling
All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "timestamp": "2026-06-09T..."
}
```

### Response Consistency
All successful responses follow:
```json
{
  "success": true,
  "message": "Action completed",
  "data": { /* actual data */ },
  "timestamp": "2026-06-09T..."
}
```

### Logging
The backend uses a custom logger with:
- ✅ Success messages
- ℹ️ Info messages
- ⚠️ Warning messages
- ❌ Error messages

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env or environment variable
PORT=3001 npm run dev
```

### MongoDB Connection Failed
- Check `.env` has correct `MONGO_URI`
- Verify MongoDB Atlas IP whitelist includes your IP
- Check internet connection

### CORS Errors
- Verify frontend URL is in `corsOptions` in `src/middleware/corsMiddleware.js`
- Ensure `Content-Type: application/json` header is set

### Cloudinary Configuration
- Verify credentials in `.env`
- Check API key and secret are correct

---

## 📚 Next Steps

1. **Add Authentication** - Implement JWT tokens in middleware
2. **Database Models** - Create models for your business logic
3. **Upload Handler** - Add file upload functionality with Cloudinary
4. **API Versioning** - Organize routes as `/api/v1/`, `/api/v2/`
5. **Rate Limiting** - Add express-rate-limit
6. **Validation** - Use joi or yup for input validation
7. **Testing** - Add Jest or Mocha for unit tests

---

## 📖 Useful Resources
- [Express Docs](https://expressjs.com/)
- [MongoDB/Mongoose Docs](https://mongoosejs.com/)
- [Cloudinary API Docs](https://cloudinary.com/documentation)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

Created: 2026-06-09
