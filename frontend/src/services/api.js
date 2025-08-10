// ✅ FIX: Use globalAxiosInstance from AuthContext instead of creating separate instance
// This ensures all services use the same axios instance with proper authentication

// Export the globalAxiosInstance for services to use
// The actual instance will be imported from AuthContext in each service file
export { globalAxiosInstance } from '../context/AuthContext';

// Keep a fallback for backward compatibility
import axios from 'axios';

const baseURL = `${import.meta.env.VITE_API_URL}/api`;

// Fallback instance (should not be used, but kept for safety)
const fallbackApi = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default fallbackApi;
