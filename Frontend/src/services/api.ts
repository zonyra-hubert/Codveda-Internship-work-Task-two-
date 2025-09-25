const API_BASE_URL = "http://localhost:3000/api";

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API request function
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    headers: getAuthHeaders(),
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Auth API functions
export const authAPI = {
  register: async (userData: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }) => {
    return apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: { email: string; password: string }) => {
    return apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: () => {
    return localStorage.getItem("token");
  },

  setAuthData: (token: string, user: any) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  },
};

// Contact API functions
export const contactAPI = {
  getContacts: async () => {
    return apiRequest("/contacts");
  },

  getContact: async (id: string) => {
    return apiRequest(`/contacts/${id}`);
  },

  createContact: async (contactData: {
    name: string;
    email: string;
    phone: string;
    address?: string;
    company?: string;
    notes?: string;
  }) => {
    return apiRequest("/contacts", {
      method: "POST",
      body: JSON.stringify(contactData),
    });
  },

  updateContact: async (
    id: string,
    contactData: Partial<{
      name: string;
      email: string;
      phone: string;
      address: string;
      company: string;
      notes: string;
    }>
  ) => {
    return apiRequest(`/contacts/${id}`, {
      method: "PUT",
      body: JSON.stringify(contactData),
    });
  },

  deleteContact: async (id: string) => {
    return apiRequest(`/contacts/${id}`, {
      method: "DELETE",
    });
  },

  searchContacts: async (query: string) => {
    return apiRequest(`/contacts/search?q=${encodeURIComponent(query)}`);
  },
};

export default { authAPI, contactAPI };
