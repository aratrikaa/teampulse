# TeamDash - Code Snippets & Recipes

This file contains common code snippets and recipes for extending TeamDash.

## Table of Contents
1. [Adding New Redux Slices](#adding-new-redux-slices)
2. [Creating New Components](#creating-new-components)
3. [API Integration](#api-integration)
4. [Custom Hooks](#custom-hooks)
5. [Form Validation](#form-validation)
6. [Error Handling](#error-handling)

---

## Adding New Redux Slices

### 1. Create a New Slice

**File: `src/redux/slices/notificationSlice.js`**

```javascript
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
  loading: false,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.notifications.push({
        id: Math.random().toString(),
        ...action.payload,
        timestamp: new Date(),
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
  },
});

export const { addNotification, removeNotification, clearNotifications } =
  notificationSlice.actions;

export default notificationSlice.reducer;
```

### 2. Register in Store

**File: `src/redux/store.js`**

```javascript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import teamReducer from './slices/teamSlice';
import notificationReducer from './slices/notificationSlice'; // Add this

export const store = configureStore({
  reducer: {
    auth: authReducer,
    team: teamReducer,
    notifications: notificationReducer, // Add this
  },
});
```

### 3. Use in Component

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { addNotification } from '../redux/slices/notificationSlice';

function MyComponent() {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications.notifications);

  const handleAction = () => {
    dispatch(addNotification({
      message: 'Success!',
      type: 'success',
    }));
  };

  return <button onClick={handleAction}>Trigger Notification</button>;
}
```

---

## Creating New Components

### 1. Functional Component Template

**File: `src/components/MyComponent.jsx`**

```javascript
import React from 'react';
import { Card, CardContent, Box } from '@mui/material';

/**
 * MyComponent - Description of what this does
 * 
 * @param {object} props - Component props
 * @returns {JSX.Element}
 */
const MyComponent = ({ title, children }) => {
  return (
    <Card sx={{
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      '&:hover': {
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      },
      transition: 'all 0.3s ease',
    }}>
      <CardContent>
        <Box>
          {title && <h2>{title}</h2>}
          {children}
        </Box>
      </CardContent>
    </Card>
  );
};

export default MyComponent;
```

### 2. Component with Redux

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { someAction } from '../redux/slices/someSlice';

function MyReduxComponent() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.someSlice.data);

  const handleAction = () => {
    dispatch(someAction(payload));
  };

  return (
    <div>
      {/* Your component JSX */}
    </div>
  );
}
```

---

## API Integration

### 1. Create API Service

**File: `src/utils/api.js`**

```javascript
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const teamAPI = {
  getTeams: () => apiClient.get('/teams'),
  getTeam: (id) => apiClient.get(`/teams/${id}`),
  createTeam: (data) => apiClient.post('/teams', data),
  updateTeam: (id, data) => apiClient.put(`/teams/${id}`, data),
  deleteTeam: (id) => apiClient.delete(`/teams/${id}`),
};

export const taskAPI = {
  getTasks: () => apiClient.get('/tasks'),
  createTask: (data) => apiClient.post('/tasks', data),
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),
};

export default apiClient;
```

### 2. Create Async Thunk

**File: `src/redux/slices/teamSlice.js`** (add this)

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { teamAPI } from '../../utils/api';

export const fetchTeams = createAsyncThunk(
  'team/fetchTeams',
  async (_, { rejectWithValue }) => {
    try {
      const response = await teamAPI.getTeams();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const teamSlice = createSlice({
  name: 'team',
  initialState: {
    teams: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.loading = false;
        state.teams = action.payload;
      })
      .addCase(fetchTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default teamSlice.reducer;
```

### 3. Use in Component

```javascript
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTeams } from '../redux/slices/teamSlice';

function TeamsComponent() {
  const dispatch = useDispatch();
  const { teams, loading, error } = useSelector((state) => state.team);

  useEffect(() => {
    dispatch(fetchTeams());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {teams.map((team) => (
        <div key={team.id}>{team.name}</div>
      ))}
    </div>
  );
}
```

---

## Custom Hooks

### 1. useLocalStorage Hook

**File: `src/hooks/useLocalStorage.js`**

```javascript
import { useState, useEffect } from 'react';

/**
 * Custom hook for localStorage
 */
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
```

### 2. useFetch Hook

**File: `src/hooks/useFetch.js`**

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

/**
 * Custom hook for fetching data
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
```

### 3. useAsync Hook

**File: `src/hooks/useAsync.js`**

```javascript
import { useState, useCallback } from 'react';

/**
 * Custom hook for handling async operations
 */
function useAsync(asyncFunction, immediate = true) {
  const [status, setStatus] = useState('idle');
  const [value, setValue] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...params) => {
    setStatus('pending');
    setValue(null);
    setError(null);

    try {
      const response = await asyncFunction(...params);
      setValue(response);
      setStatus('success');
      return response;
    } catch (error) {
      setError(error);
      setStatus('error');
      throw error;
    }
  }, [asyncFunction]);

  return { execute, status, value, error };
}

export default useAsync;
```

---

## Form Validation

### 1. Form Validation Utils

**File: `src/utils/validation.js`**

```javascript
/**
 * Email validation
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Password validation (min 8 chars, 1 uppercase, 1 number)
 */
export const isValidPassword = (password) => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Validate form data
 */
export const validateForm = (formData, rules) => {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const value = formData[field];
    const fieldRules = rules[field];

    if (fieldRules.required && !value) {
      errors[field] = `${field} is required`;
    }

    if (fieldRules.email && !isValidEmail(value)) {
      errors[field] = 'Invalid email';
    }

    if (fieldRules.minLength && value?.length < fieldRules.minLength) {
      errors[field] = `Minimum ${fieldRules.minLength} characters`;
    }

    if (fieldRules.maxLength && value?.length > fieldRules.maxLength) {
      errors[field] = `Maximum ${fieldRules.maxLength} characters`;
    }
  });

  return errors;
};
```

### 2. Form Component with Validation

```javascript
import { validateForm, isValidEmail } from '../utils/validation';

function MyForm() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
  });
  const [errors, setErrors] = useState({});

  const validationRules = {
    email: { required: true, email: true },
    name: { required: true, minLength: 3 },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm(formData, validationRules);

    if (Object.keys(newErrors).length === 0) {
      // Form is valid, submit
      console.log('Form submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email}</span>}

      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      {errors.name && <span>{errors.name}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Error Handling

### 1. Error Boundary Component

**File: `src/components/ErrorBoundary.jsx`**

```javascript
import React from 'react';
import { Box, Typography, Button } from '@mui/material';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{
          p: 4,
          textAlign: 'center',
          bgcolor: '#ffebee',
          borderRadius: '12px',
        }}>
          <Typography variant="h5" color="error" sx={{ mb: 2 }}>
            Something went wrong
          </Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>
            {this.state.error?.message}
          </Typography>
          <Button
            variant="contained"
            color="error"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### 2. API Error Handling

```javascript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message;

    // Handle specific status codes
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      // Forbidden
      console.error('Access denied');
    } else if (error.response?.status === 500) {
      // Server error
      console.error('Server error');
    }

    // Return error with message
    return Promise.reject({
      status: error.response?.status,
      message,
      originalError: error,
    });
  }
);

export default apiClient;
```

---

## Tips & Best Practices

### Component Organization
```
components/
├── Common/              (Reusable components)
│   ├── Button.jsx
│   ├── Card.jsx
│   └── Modal.jsx
├── Features/            (Feature-specific components)
│   ├── TeamManagement/
│   ├── TaskManagement/
│   └── Dashboard/
└── Layout/              (Layout components)
    ├── Header.jsx
    ├── Sidebar.jsx
    └── Footer.jsx
```

### Redux Best Practices
- Keep state normalized
- Use selectors for derived state
- Separate sync and async logic
- Use immer for immutable updates
- Name actions descriptively

### Performance Optimization
```javascript
// Use React.memo for expensive components
const MyComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});

// Use useMemo for expensive calculations
const expensiveValue = useMemo(() => {
  return heavyComputation(data);
}, [data]);

// Use useCallback for memoized callbacks
const handleClick = useCallback(() => {
  dispatch(action());
}, [dispatch]);
```

---

## More Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Hooks Docs](https://react.dev/reference/react/hooks)
- [Material-UI Docs](https://mui.com/)
- [Axios Docs](https://axios-http.com/)

Happy coding! 🚀
