import { createContext, useState, useEffect, useRef } from "react";
import jwt_decode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { toast } from 'sonner';

export const AuthContext = createContext();

// ✅ FIX: globalAxiosInstance ko globally define aur export karein
// Isse any service file ise import kar sakti hai
export const globalAxiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api/',
  headers: {
    "Content-Type": "application/json",
  },
});

const AuthProvider = ({ children }) => {
  const [authTokens, setAuthTokens] = useState(null); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 

  const navigate = useNavigate();

  // ✅ FIX: Set up interceptors immediately when the component mounts
  useEffect(() => {
    const currentAxiosInstance = globalAxiosInstance;

    // ✅ FIX: Set up request interceptor immediately
    currentAxiosInstance.__requestInterceptorId = currentAxiosInstance.interceptors.request.use(
      (config) => {
        const token = authTokens?.access;
        console.log("Auth interceptor - token:", token); // Debug log
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log("Auth interceptor - headers:", config.headers); // Debug log
        } else {
          console.log("Auth interceptor - no token found"); // Debug log
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // ✅ FIX: Set up response interceptor immediately
    currentAxiosInstance.__responseInterceptorId = currentAxiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.log("401 Unauthorized - clearing tokens");
          setAuthTokens(null);
          setUser(null);
          localStorage.removeItem("authTokens");
          navigate("/login");
        }
        return Promise.reject(error);
      }
    );

    // Cleanup function
    return () => {
        if (currentAxiosInstance.__requestInterceptorId !== undefined) {
            currentAxiosInstance.interceptors.request.eject(currentAxiosInstance.__requestInterceptorId);
            currentAxiosInstance.__requestInterceptorId = undefined;
        }
        if (currentAxiosInstance.__responseInterceptorId !== undefined) {
            currentAxiosInstance.interceptors.response.eject(currentAxiosInstance.__responseInterceptorId);
            currentAxiosInstance.__responseInterceptorId = undefined;
        }
    };
  }, []); // ✅ FIX: Run only once on mount

  // ✅ FIX: Update interceptor when authTokens change
  useEffect(() => {
    const currentAxiosInstance = globalAxiosInstance;
    
    // Update the request interceptor to use current authTokens
    if (currentAxiosInstance.__requestInterceptorId !== undefined) {
      // Remove old interceptor
      currentAxiosInstance.interceptors.request.eject(currentAxiosInstance.__requestInterceptorId);
      
      // Add new interceptor with current authTokens
      currentAxiosInstance.__requestInterceptorId = currentAxiosInstance.interceptors.request.use(
        (config) => {
          const token = authTokens?.access;
          console.log("Auth interceptor - token:", token); // Debug log
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log("Auth interceptor - headers:", config.headers); // Debug log
          } else {
            console.log("Auth interceptor - no token found"); // Debug log
          }
          return config;
        },
        (error) => Promise.reject(error)
      );
    }
  }, [authTokens]); // ✅ FIX: Update when authTokens change

  // ✅ FIX: Initial authentication state ko load karne ke liye useEffect
  useEffect(() => {
    const storedTokens = localStorage.getItem("authTokens");
    console.log("Initial stored tokens:", storedTokens); // Debug log
    if (storedTokens) {
      try {
        const parsedTokens = JSON.parse(storedTokens);
        console.log("Parsed tokens:", parsedTokens); // Debug log
        setAuthTokens(parsedTokens);
      } catch (e) {
        console.error("Error parsing stored authTokens from localStorage:", e);
        localStorage.removeItem("authTokens"); // Corrupted token clear karein
      }
    }
    setLoading(false); // Set loading to false after initial check
  }, []); 

  const loginUser = async (email, password) => {
    try {
      const response = await globalAxiosInstance.post("auth/login/", { // ✅ globalAxiosInstance use karein
        email,
        password,
      });

      const data = response.data;
      console.log("Login response data:", data); // Debug log

      setAuthTokens(data); 
      localStorage.setItem("authTokens", JSON.stringify(data));
      console.log("Stored tokens:", localStorage.getItem("authTokens")); // Debug log
      
      toast.success("Login successful!");
      navigate("/dashboard");

    } catch (error) {
      console.error("Login failed:", error);
      const errorMessage = error.response?.data?.detail || error.message || "Login failed. Please try again.";
      toast.error(errorMessage);
      throw error;
    }
  };

  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem("authTokens");
    navigate("/login");
  };

  const contextData = {
    user,
    authTokens,
    loginUser,
    logoutUser,
    axiosInstance: globalAxiosInstance, // ✅ Global instance provide karein
    loading 
  };

  // ✅ FIX: Yeh useEffect user ko decode karega aur final loading state ko set karega
  useEffect(() => {
    if (authTokens && authTokens.access) { 
      try {
        const decodedUser = jwt_decode(authTokens.access);
        setUser(decodedUser);
      } catch (e) {
        console.error("Error decoding access token:", e);
        setUser(null);
        localStorage.removeItem("authTokens");
        navigate("/login");
      }
    } else {
      setUser(null); 
    }
  }, [authTokens, navigate]);

  return (
    <AuthContext.Provider value={contextData}>
      {loading ? null : children} 
    </AuthContext.Provider>
  );
};

export default AuthProvider;
