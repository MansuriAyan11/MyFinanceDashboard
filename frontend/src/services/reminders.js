// frontend/src/services/reminders.js

// ✅ FIX: globalAxiosInstance ko import karein
import { globalAxiosInstance } from '../context/AuthContext'; 

// Ab api.js ki zaroorat nahi, kyunki globalAxiosInstance mein baseURL set hai
// export const listReminders = () => api.get("/reminders/").then(r => r.data);
// export const createReminder = (payload) => api.post("/api/reminders/", payload).then(r => r.data);
// export const updateReminder = (id, payload) => api.put(`/api/reminders/${id}/`, payload).then(r => r.data);
// export const deleteReminder = (id) => api.delete(`/api/reminders/${id}/`);

export const listReminders = async () => {
    // ✅ FIX: Use globalAxiosInstance instead of api
    const response = await globalAxiosInstance.get("/reminders/");
    return response.data;
};

export const createReminder = async (payload) => {
    // ✅ FIX: Use globalAxiosInstance and correct path (baseURL already handles /api/)
    const response = await globalAxiosInstance.post("/reminders/", payload);
    return response.data;
};

export const updateReminder = async (id, payload) => {
    // ✅ FIX: Use globalAxiosInstance and correct path
    const response = await globalAxiosInstance.put(`/reminders/${id}/`, payload);
    return response.data;
};

export const deleteReminder = async (id) => {
    // ✅ FIX: Use globalAxiosInstance and correct path
    const response = await globalAxiosInstance.delete(`/reminders/${id}/`);
    return response.data; // Optionally return data if backend sends any on delete
};
