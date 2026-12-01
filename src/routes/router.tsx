/**
 * Every URL in the app and which page it shows.
 * Matches docs/sitemap.md. If you add a page, add it here AND in the sitemap.
 */
import { createBrowserRouter } from 'react-router';
import RootLayout from '../components/layout/RootLayout';
import AdminLayout from '../components/layout/AdminLayout';
import { RequireAdmin, RequireAuth } from './guards';

import HomePage from '../pages/home/HomePage';
import BrowsePage from '../pages/browse/BrowsePage';
import ItemDetailPage from '../pages/items/ItemDetailPage';
import EditItemPage from '../pages/items/EditItemPage';
import ClaimItemPage from '../pages/items/ClaimItemPage';
import PostItemPage from '../pages/post/PostItemPage';
import ClaimsPage from '../pages/claims/ClaimsPage';
import ChatListPage from '../pages/chats/ChatListPage';
import ChatThreadPage from '../pages/chats/ChatThreadPage';
import NotificationsPage from '../pages/notifications/NotificationsPage';
import ProfilePage from '../pages/profile/ProfilePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import HowItWorksPage from '../pages/info/HowItWorksPage';
import SafetyPage from '../pages/info/SafetyPage';
import TermsPage from '../pages/info/TermsPage';
import PrivacyPage from '../pages/info/PrivacyPage';
import NotFoundPage from '../pages/info/NotFoundPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminPostsPage from '../pages/admin/AdminPostsPage';
import AdminReportsPage from '../pages/admin/AdminReportsPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // Public
      { path: '/', element: <HomePage /> },
      { path: '/browse', element: <BrowsePage /> },
      { path: '/items/:id', element: <ItemDetailPage /> },
      { path: '/how-it-works', element: <HowItWorksPage /> },
      { path: '/safety', element: <SafetyPage /> },
      { path: '/terms', element: <TermsPage /> },
      { path: '/privacy', element: <PrivacyPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },

      // Logged-in users only
      {
        element: <RequireAuth />,
        children: [
          { path: '/post', element: <PostItemPage /> },
          { path: '/items/:id/edit', element: <EditItemPage /> },
          { path: '/items/:id/claim', element: <ClaimItemPage /> },
          { path: '/claims', element: <ClaimsPage /> },
          { path: '/chats', element: <ChatListPage /> },
          { path: '/chats/:chatId', element: <ChatThreadPage /> },
          { path: '/notifications', element: <NotificationsPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },

      // Admins only
      {
        element: <RequireAdmin />,
        children: [
          {
            path: '/admin',
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboardPage /> },
              { path: 'posts', element: <AdminPostsPage /> },
              { path: 'reports', element: <AdminReportsPage /> },
              { path: 'users', element: <AdminUsersPage /> },
              { path: 'settings', element: <AdminSettingsPage /> },
            ],
          },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
