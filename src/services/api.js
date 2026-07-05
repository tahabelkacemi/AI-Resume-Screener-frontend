import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const apiService = {
    // 1️⃣ إنشاء حساب جديد (Register) - تم إضافتها لحل مشكلة الواجهة الحالية
    register: async (username, email, password) => {
        try {
            const response = await api.post('/users/register', { username, email, password });
            return response.data; 
        } catch (error) {
            throw error.response ? error.response.data : 'Registration failed';
        }
    },

    // 2️⃣ تسجيل الدخول (Login)
    login: async (username, password) => {
        try {
            const response = await api.post('/users/login', { username, password });
            return response.data; 
        } catch (error) {
            throw error.response ? error.response.data : 'Login failed';
        }
    },

    // 3️⃣ أقسام الوظائف (JobController)
    getAllJobs: async () => {
        try {
            const response = await api.get('/jobs');
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : 'Error fetching jobs';
        }
    },

    addJob: async (jobData) => {
        try {
            const response = await api.post('/jobs', jobData);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : 'Error creating job';
        }
    },

    // 4️⃣ أقسام المرشحين ورفع السير الذاتية (CandidateController)
    uploadResume: async (file, jobId) => {
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('jobId', jobId);

            const response = await axios.post(`${API_BASE_URL}/candidates/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data', 
                },
            });
            return response.data; 
        } catch (error) {
            throw error.response ? error.response.data : 'Error uploading resume';
        }
    },

    getCandidatesByJob: async (jobId) => {
        try {
            const response = await api.get(`/candidates/job/${jobId}`);
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : 'Error fetching candidates';
        }
    }
};

export default apiService;