// Debug utility for tracking API calls and component lifecycle
export const debug = {
  log: (component: string, message: string, data?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] 🟦 [${component}] ${message}`, data || '');
  },
  
  error: (component: string, message: string, error?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.error(`[${timestamp}] 🔴 [${component}] ${message}`, error || '');
  },
  
  api: (endpoint: string, method: string, payload?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] 🟡 [API CALL] ${method} ${endpoint}`, payload || '');
  },
  
  apiSuccess: (endpoint: string, response: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] 🟢 [API SUCCESS] ${endpoint}`, response);
  },
  
  apiError: (endpoint: string, error: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.error(`[${timestamp}] 🔴 [API ERROR] ${endpoint}`, error);
  },
};

// Timeout wrapper for fetch calls
export const fetchWithTimeout = async (
  url: string, 
  options: RequestInit = {}, 
  timeoutMs: number = 5000
) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};
