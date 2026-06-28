import axios from 'axios';

if (process.env.REACT_APP_API_BASE_URL) {
    axios.defaults.baseURL = process.env.REACT_APP_API_BASE_URL;
}

axios.defaults.withCredentials = true;

axios.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Prevent infinite loops during login, signup or refresh requests
        const isAuthRequest = 
            originalRequest.url.includes('/login') || 
            originalRequest.url.includes('/signup') || 
            originalRequest.url.includes('/refresh');

        if (error.response && error.response.status === 401 && !originalRequest._retry && !isAuthRequest) {
            originalRequest._retry = true;

            try {
                // Call the refresh token endpoint
                await axios.post('/api/v1/refresh');

                // Retry original request
                return axios(originalRequest);
            } catch (refreshError) {
                // Invalidate session and redirect to login only if not on a public route
                const publicPaths = ['/login', '/register', '/password/forgot', '/password/reset'];
                const isPublicPath = publicPaths.some(path => window.location.pathname.startsWith(path));
                
                if (!isPublicPath) {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
