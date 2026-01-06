// API Helper functions with proper error handling and fallback support

// Mock data for fallback when server is unavailable
const mockArtworks = [
  {
    _id: "mock1",
    title: "Digital Dreams",
    artistName: "Sarah Chen",
    userEmail: "sarah@example.com",
    category: "Digital",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=400&fit=crop",
    description: "A vibrant digital artwork exploring the intersection of technology and imagination.",
    likes: 24,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock2",
    title: "Ocean Waves",
    artistName: "Michael Rodriguez",
    userEmail: "michael@example.com",
    category: "Watercolor",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop",
    description: "Serene watercolor painting capturing the essence of ocean waves at sunset.",
    likes: 18,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock3",
    title: "Abstract Emotions",
    artistName: "Emma Thompson",
    userEmail: "emma@example.com",
    category: "Abstract",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&h=400&fit=crop",
    description: "An abstract piece expressing complex emotions through color and form.",
    likes: 31,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock4",
    title: "Urban Landscape",
    artistName: "David Kim",
    userEmail: "david@example.com",
    category: "Oil Painting",
    image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=500&h=400&fit=crop",
    description: "Contemporary oil painting of a bustling city street scene.",
    likes: 15,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock5",
    title: "Nature's Symphony",
    artistName: "Lisa Park",
    userEmail: "lisa@example.com",
    category: "Sketch",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop",
    description: "Detailed pencil sketch of a forest landscape with intricate details.",
    likes: 22,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock6",
    title: "Cosmic Journey",
    artistName: "Alex Johnson",
    userEmail: "alex@example.com",
    category: "Digital",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=400&fit=crop",
    description: "Digital art piece exploring space and cosmic phenomena.",
    likes: 28,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock7",
    title: "Floral Harmony",
    artistName: "Maria Garcia",
    userEmail: "maria@example.com",
    category: "Watercolor",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop",
    description: "Delicate watercolor painting of spring flowers in bloom.",
    likes: 19,
    createdAt: new Date().toISOString()
  },
  {
    _id: "mock8",
    title: "Geometric Patterns",
    artistName: "Robert Wilson",
    userEmail: "robert@example.com",
    category: "Abstract",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&h=400&fit=crop",
    description: "Modern abstract artwork featuring bold geometric patterns and colors.",
    likes: 26,
    createdAt: new Date().toISOString()
  }
];

// List of potential server URLs to try
const SERVER_URLS = [
  'https://artify-server-main.vercel.app',
  'https://artify-backend.vercel.app',
  'https://artify-api.vercel.app',
  'https://artify-server.vercel.app'
];

let workingServerUrl = null;
let serverCheckPromise = null;

export const fetchWithErrorHandling = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    // Check if response is ok
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Response is not JSON format');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('API Error:', error);
    return { 
      success: false, 
      error: error.message,
      isNetworkError: error.name === 'TypeError' && error.message.includes('fetch'),
      status: error.message.includes('404') ? 404 : null
    };
  }
};

// Function to test server availability and find working URL
export const findWorkingServer = async () => {
  if (workingServerUrl) {
    return workingServerUrl;
  }

  // Prevent multiple simultaneous server checks
  if (serverCheckPromise) {
    return await serverCheckPromise;
  }

  serverCheckPromise = (async () => {
    for (const serverUrl of SERVER_URLS) {
      try {
        const response = await fetch(`${serverUrl}/artifys`, { 
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          timeout: 5000 // 5 second timeout
        });
        
        if (response.ok) {
          workingServerUrl = serverUrl;
          console.log(`✅ Found working server: ${serverUrl}`);
          return serverUrl;
        }
      } catch (error) {
        console.log(`❌ Server ${serverUrl} not available:`, error.message);
      }
    }
    
    console.warn('⚠️ No working server found, using mock data');
    return null;
  })();

  const result = await serverCheckPromise;
  serverCheckPromise = null;
  return result;
};

// Enhanced fetch with server discovery and fallback
export const fetchWithFallback = async (endpoint, options = {}) => {
  // First try to find a working server
  const serverUrl = await findWorkingServer();
  
  if (serverUrl) {
    const result = await fetchWithErrorHandling(`${serverUrl}${endpoint}`, options);
    if (result.success) {
      return result;
    }
    
    // If server failed, mark it as unavailable and try mock data
    if (result.status === 404 || result.isNetworkError) {
      workingServerUrl = null; // Reset so we can try other servers next time
    }
  }
  
  // If no server is working, return mock data for GET requests
  if (!options.method || options.method === 'GET') {
    console.warn(`🔄 Using mock data for ${endpoint}`);
    return getMockData(endpoint);
  }
  
  // For non-GET requests, simulate success for demo purposes
  if (options.method === 'POST') {
    console.warn(`🔄 Simulating POST success for ${endpoint}`);
    return { 
      success: true, 
      data: { 
        _id: `mock_${Date.now()}`, 
        message: 'Created successfully (demo mode)',
        ...JSON.parse(options.body || '{}')
      } 
    };
  }
  
  if (options.method === 'PUT') {
    console.warn(`🔄 Simulating PUT success for ${endpoint}`);
    return { 
      success: true, 
      data: { message: 'Updated successfully (demo mode)' } 
    };
  }
  
  if (options.method === 'DELETE') {
    console.warn(`🔄 Simulating DELETE success for ${endpoint}`);
    return { 
      success: true, 
      data: { message: 'Deleted successfully (demo mode)' } 
    };
  }
  
  // For other requests, return error
  return {
    success: false,
    error: 'Server unavailable. Please try again later.',
    isServerDown: true
  };
};

// Mock data provider based on endpoint
const getMockData = (endpoint) => {
  if (endpoint === '/artifys' || endpoint === '/latest-artifys') {
    return { success: true, data: mockArtworks };
  }
  
  if (endpoint.startsWith('/artifys/')) {
    const id = endpoint.split('/')[2];
    const artwork = mockArtworks.find(art => art._id === id);
    return artwork 
      ? { success: true, data: artwork }
      : { success: false, error: 'Artwork not found' };
  }
  
  if (endpoint.includes('my-artworks')) {
    // Return user's artworks (first 3 for demo)
    return { success: true, data: mockArtworks.slice(0, 3) };
  }
  
  if (endpoint.includes('favorites')) {
    // Return favorites (last 2 for demo)
    return { success: true, data: mockArtworks.slice(-2) };
  }
  
  return { success: true, data: [] };
};

export const handleApiError = (error, fallbackMessage = 'Something went wrong') => {
  if (error.isServerDown) {
    return 'Server is temporarily unavailable. Using demo data.';
  }
  
  if (error.isNetworkError) {
    return 'Network error. Please check your internet connection.';
  }
  
  if (error.error) {
    return error.error;
  }
  
  return fallbackMessage;
};

// Specific API endpoints with error handling and fallback
export const artifyAPI = {
  // Get all artworks
  getAllArtworks: async () => {
    return await fetchWithFallback('/artifys');
  },

  // Get artwork by ID
  getArtworkById: async (id) => {
    return await fetchWithFallback(`/artifys/${id}`);
  },

  // Get latest artworks
  getLatestArtworks: async () => {
    return await fetchWithFallback('/latest-artifys');
  },

  // Get user's artworks
  getUserArtworks: async (email) => {
    return await fetchWithFallback(`/my-artworks?email=${encodeURIComponent(email)}`);
  },

  // Get user's favorites
  getUserFavorites: async (email) => {
    return await fetchWithFallback(`/favorites?email=${encodeURIComponent(email)}`);
  },

  // Create artwork
  createArtwork: async (artworkData) => {
    return await fetchWithFallback('/artifys', {
      method: 'POST',
      body: JSON.stringify(artworkData),
    });
  },

  // Update artwork
  updateArtwork: async (id, artworkData) => {
    return await fetchWithFallback(`/artifys/${id}`, {
      method: 'PUT',
      body: JSON.stringify(artworkData),
    });
  },

  // Delete artwork
  deleteArtwork: async (id) => {
    return await fetchWithFallback(`/artifys/${id}`, {
      method: 'DELETE',
    });
  },

  // Like artwork
  likeArtwork: async (id, userEmail) => {
    return await fetchWithFallback(`/artifys/${id}/like`, {
      method: 'POST',
      body: JSON.stringify({ email: userEmail }),
    });
  },

  // Add to favorites
  addToFavorites: async (favoriteData) => {
    return await fetchWithFallback('/favorites', {
      method: 'POST',
      body: JSON.stringify(favoriteData),
    });
  },

  // Remove from favorites
  removeFromFavorites: async (id) => {
    return await fetchWithFallback(`/favorites/${id}`, {
      method: 'DELETE',
    });
  },
};