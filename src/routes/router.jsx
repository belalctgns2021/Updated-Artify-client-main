


import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import ExploreArtworks from "../pages/ExploreArtworks";

import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";

import Register from "../pages/Register";
import { createBrowserRouter } from "react-router";
import AddArtWorks from "../pages/AddArtWorks";
import ArtworkDetail from "../pages/ArtworkDetail";
import ErrorPage from "../pages/ErrorPage";
import PrivateRoute from "../contexts/PrivateRoute";
import MyGallery from "../pages/MyGallery";
import MyFavorites from "../pages/MyFavorites";

// Admin imports
import AdminLayout from "../layouts/AdminLayout";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminRoute from "../contexts/AdminRoute";
import AdminProvider from "../contexts/AdminContext";

// Error handling
import ErrorBoundary from "../components/ErrorBoundary";
import { artifyAPI } from "../utils/apiHelpers";

// Safe loader functions with error handling
const safeLoader = (loaderFn) => {
  return async (...args) => {
    try {
      const result = await loaderFn(...args);
      if (result && result.success === false) {
        throw new Error(result.error || 'Failed to load data');
      }
      return result;
    } catch (error) {
      console.error('Loader error:', error);
      // Return a fallback response instead of throwing
      return { error: true, message: error.message };
    }
  };
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <ErrorBoundary><HomeLayout /></ErrorBoundary>,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
        errorElement: <ErrorPage />
      },
 
      {
        path: "/artDetail/:id",
        element: <PrivateRoute>
          <ArtworkDetail />
        </PrivateRoute>,
        loader: safeLoader(async ({ params }) => {
          const result = await artifyAPI.getArtworkById(params.id);
          if (result.success) {
            return { result: result.data };
          } else {
            return { error: true, message: result.error };
          }
        }),
        errorElement: <ErrorPage />
      },

      {
        path: "/addart",
        element: <PrivateRoute>
           <AddArtWorks />
        </PrivateRoute>,
        errorElement: <ErrorPage />
      },
      {
        path: "/gallery",
        element: <PrivateRoute>
         <MyGallery />
        </PrivateRoute>,
        errorElement: <ErrorPage />
      },
      {
        path: "/favorites",
        element: <PrivateRoute>
          <MyFavorites />
        </PrivateRoute>,
        errorElement: <ErrorPage />
      },

      {
        path: "/exploreartworks",
        element: <ExploreArtworks />,
        loader: safeLoader(async () => {
          const result = await artifyAPI.getAllArtworks();
          if (result.success) {
            return result.data;
          } else {
            return [];
          }
        }),
        errorElement: <ErrorPage />
      },
    ],
  },
  {
    path: "/auth",
    element: <ErrorBoundary><AuthLayout /></ErrorBoundary>,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
        errorElement: <ErrorPage />
      },
      {
        path: "/auth/register",
        element: <Register />,
        errorElement: <ErrorPage />
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ErrorBoundary>
        <AdminProvider>
          <AdminLayout />
        </AdminProvider>
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/admin/login",
        element: <AdminLogin />,
        errorElement: <ErrorPage />
      },
      {
        path: "/admin/dashboard",
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ),
        errorElement: <ErrorPage />
      },
    ],
  },
  {
    path: "/art",
    element: <h2>art layout</h2>,
    errorElement: <ErrorPage />
  },
  {
    path: "*",
    element: <ErrorPage />
  },
]);

export default router;
