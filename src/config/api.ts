/**
 * Configuration des URLs des microservices backend
 */
export const API_CONFIG = {
  LMS_CONNECTOR: process.env.VITE_LMS_CONNECTOR_URL || 'http://localhost:3001',
  PREPA_DATA: process.env.VITE_PREPA_DATA_URL || 'http://localhost:3002',
  STUDENT_PROFILER: process.env.VITE_STUDENT_PROFILER_URL || 'http://localhost:3003',
  PATH_PREDICTOR: process.env.VITE_PATH_PREDICTOR_URL || 'http://localhost:3004',
  RECO_BUILDER: process.env.VITE_RECO_BUILDER_URL || 'http://localhost:3005',
  STUDENT_COACH: process.env.VITE_STUDENT_COACH_URL || 'http://localhost:3006',
};

/**
 * Helpers pour appeler les APIs
 */
export const apiClient = {
  async get(endpoint: string, service: keyof typeof API_CONFIG = 'STUDENT_PROFILER') {
    const baseUrl = API_CONFIG[service];
    const response = await fetch(`${baseUrl}${endpoint}`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
  },

  async post(endpoint: string, data: any, service: keyof typeof API_CONFIG = 'STUDENT_PROFILER') {
    const baseUrl = API_CONFIG[service];
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
  },
};

