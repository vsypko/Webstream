import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';

import RootLayout from './pages/RootLayout';
import RobotPage from './pages/RobotPage';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: () => <Navigate to="robot" replace />,
      },
      {
        path: 'robot',
        Component: RobotPage,
        children: [{ index: true, Component: RobotPage }],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
