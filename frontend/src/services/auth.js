// frontend/src/services/auth.js

// ✅ FIX: Use globalAxiosInstance from AuthContext
import { globalAxiosInstance } from '../context/AuthContext';

export async function login(email, password) {
  try {
    // ✅ FIX: Use globalAxiosInstance and correct field names
    const { data } = await globalAxiosInstance.post(`auth/login/`, { email, password });
    // ✅ FIX: Don't store tokens here - AuthContext handles that
    return data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
}

export async function register(userData) {
  try {
    // ✅ FIX: Use globalAxiosInstance for consistency
    const response = await globalAxiosInstance.post("auth/registration/", userData);
    return response.data;
  } catch (error) {
    // Extract meaningful error message
    const errorMsg = error.response?.data?.error || error.response?.data?.message || "Registration failed. Please try again.";
    
    console.error("Registration error:", errorMsg);
    throw new Error(errorMsg);  
  }
}

export function logout() {
  // ✅ FIX: Don't handle token removal here - AuthContext handles that
  // This function can be used for any additional logout logic if needed
}