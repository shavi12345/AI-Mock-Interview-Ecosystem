# Backend Architecture Summary

## 📊 Complete Folder Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                    # MongoDB connection setup
│   │   └── cloudinary.js            # Cloudinary configuration
│   │
│   ├── controllers/
│   │   └── testController.js        # API business logic (CRUD operations)
│   │
│   ├── routes/
│   │   └── testRoutes.js            # API route definitions
│   │
│   ├── models/
│   │   └── TestModel.js             # MongoDB schema & model
│   │
│   ├── middleware/
│   │   ├── errorHandler.js          # Global error handling
│   │   └── corsMiddleware.js        # CORS configuration
│   │
│   ├── utils/
│   │   ├── logger.js                # Logging utility
│   │   └── responseHandler.js       # Response formatting
│   │
│   └── app.js                       # Main Express app setup
│
├── server.js                        # Server entry point
├── package.json                     # Project metadata & dependencies
├── .env                             # Environment variables
├── BACKEND_SETUP.md                 # This comprehensive guide
└── node_modules/                    # Installed packages
```

---

## 🔄 Request Flow Architecture

```
Browser/Frontend
    ↓
Axios HTTP Request
    ↓
Express Server (server.js)
    ↓
CORS Middleware → Route Handler
    ↓
Router (routes/) → Controller (controllers/)
    ↓
Database Model (models/) → MongoDB
Cloudinary Upload (if needed)
    ↓
Response Handler (utils/) → Format Response
    ↓
Error Handler (middleware/) → Handle Errors
    ↓
JSON Response to Frontend
```

---

## 📝 File Descriptions

### Configuration Files

**`src/config/db.js`**
- Connects to MongoDB using Mongoose
- Handles connection errors gracefully
- Returns success/failure status

**`src/config/cloudinary.js`**
- Initializes Cloudinary API
- Sets up cloud storage credentials
- Ready for file uploads

### Middleware

**`src/middleware/errorHandler.js`**
- Global error handling middleware
- Catches all errors and formats response
- 404 handler for undefined routes

**`src/middleware/corsMiddleware.js`**
- Enables cross-origin requests
- Whitelists frontend URLs
- Configures allowed HTTP methods and headers

### Utilities

**`src/utils/logger.js`**
- Colored console logging
- Info, success, warn, error levels
- Timestamped messages

**`src/utils/responseHandler.js`**
- Standardized response formatting
- `sendResponse()` - success responses
- `sendErrorResponse()` - error responses

### Controllers & Routes

**`src/controllers/testController.js`**
- `healthCheck()` - Server status
- `getAllTestItems()` - Fetch all items
- `createTestItem()` - Create new item
- `getTestItemById()` - Get single item
- `updateTestItem()` - Update item
- `deleteTestItem()` - Delete item

**`src/routes/testRoutes.js`**
- Maps HTTP methods to controller functions
- Example: `GET /api/test-items` → `getAllTestItems()`

### Models

**`src/models/TestModel.js`**
- MongoDB schema with fields: title, description, status
- Timestamps: createdAt, updatedAt
- Ready for adaptation to your business entities

---

## 🚀 Quick Start Commands

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

---

## 🔌 API Endpoints Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Check backend status |
| GET | `/api/test-items` | Get all items |
| POST | `/api/test-items` | Create new item |
| GET | `/api/test-items/:id` | Get item by ID |
| PUT | `/api/test-items/:id` | Update item |
| DELETE | `/api/test-items/:id` | Delete item |

---

## 💻 Frontend Integration Pattern

```javascript
// 1. Create API service
import axios from 'axios';
const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// 2. Create hook for data fetching
export const useTestItems = () => {
  const [items, setItems] = useState([]);
  
  const fetchItems = async () => {
    const { data } = await api.get('/test-items');
    setItems(data.data);
  };
  
  return { items, fetchItems };
};

// 3. Use in component
const { items, fetchItems } = useTestItems();
useEffect(() => fetchItems(), []);
```

---

## ✨ Key Features

| Feature | Implementation |
|---------|-----------------|
| **Express Server** | Minimal setup, production-ready |
| **MongoDB Integration** | Mongoose for schema management |
| **Cloudinary Ready** | Configured but not used in demo |
| **CORS Enabled** | Frontend can connect safely |
| **Error Handling** | Global middleware for error catching |
| **Response Format** | Consistent JSON structure |
| **Logging** | Custom utility for debugging |
| **Environment Config** | Dotenv for sensitive data |
| **Modular Architecture** | Separation of concerns |
| **CRUD Operations** | Complete example for reference |

---

## 🛠️ Extending the Backend

### Add New Endpoint

1. **Create Controller** (`src/controllers/userController.js`)
```javascript
export const getUser = async (req, res) => {
  try {
    // Your logic here
  } catch (error) {
    sendErrorResponse(res, 500, 'Error message', error);
  }
};
```

2. **Create Route** (`src/routes/userRoutes.js`)
```javascript
router.get('/users/:id', getUser);
```

3. **Register Route** in `src/app.js`
```javascript
app.use('/api', userRoutes);
```

### Add New Model

```javascript
// src/models/User.js
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, enum: ['admin', 'user'] }
});
export const User = mongoose.model('User', userSchema);
```

---

## 📦 Dependencies Included

```json
{
  "express": "Web framework",
  "cors": "Cross-origin requests",
  "mongoose": "MongoDB ODM",
  "cloudinary": "Cloud storage",
  "dotenv": "Environment variables"
}
```

---

## 🔒 Environment Variables Template

```env
# MongoDB
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

# Server
PORT=3000
NODE_ENV=development
```

---

## ⚡ Performance Considerations

- ✅ JSON parsing limit: 50MB
- ✅ URL encoding limit: 50MB
- ✅ Error stack traces in development only
- ✅ Timestamps on all API responses
- ✅ Graceful database connection errors

---

## 📚 File Size Reference

```
src/app.js                    ~150 lines
src/config/db.js             ~20 lines
src/config/cloudinary.js     ~20 lines
src/controllers/test.js      ~100 lines
src/routes/test.js           ~20 lines
src/models/TestModel.js      ~20 lines
src/middleware/error.js      ~30 lines
src/middleware/cors.js       ~20 lines
src/utils/logger.js          ~20 lines
src/utils/response.js        ~20 lines
server.js                    ~15 lines
```

**Total Code: ~435 lines of clean, maintainable code**

---

## 🎯 Development Workflow

1. **Define Requirements** → Write API endpoint specs
2. **Create Model** → Define MongoDB schema
3. **Create Controller** → Write business logic
4. **Create Route** → Map HTTP methods
5. **Register Route** → Add to app.js
6. **Test Endpoint** → Use Postman/Thunder Client
7. **Connect Frontend** → Integrate with Axios

---

**Last Updated**: 2026-06-09
**Status**: Production Ready (Demo Mode)
