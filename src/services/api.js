const API_URL = '/api';

async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    return response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export const api = {
  getUser: () => fetchAPI('/user'),
  updateUser: (data) => fetchAPI('/user', { method: 'PUT', body: JSON.stringify(data) }),
  getDashboard: () => fetchAPI('/dashboard'),
  getWorkouts: () => fetchAPI('/workouts'),
  addWorkout: (data) => fetchAPI('/workouts', { method: 'POST', body: JSON.stringify(data) }),
  getCompletedWorkouts: () => fetchAPI('/completed-workouts'),
  completeWorkout: (data) => fetchAPI('/complete-workout', { method: 'POST', body: JSON.stringify(data) }),
  getProgress: () => fetchAPI('/progress'),
  updateProgress: (data) => fetchAPI('/progress', { method: 'PUT', body: JSON.stringify(data) }),
  resetWeekly: () => fetchAPI('/reset-weekly', { method: 'POST' }),
  getAchievements: () => fetchAPI('/achievements'),
};
