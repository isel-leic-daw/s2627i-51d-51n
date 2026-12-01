import { createBrowserRouter, RouterProvider } from 'react-router';
import { Home } from './Home';
import { Page1 } from './Page1';
import { Page2 } from './Page2';
import { Layout } from './Layout';
import { Login } from './Login';
import { AuthenticationProvider } from './AuthenticationProvider';
import { RequireAuthentication } from './RequireAuthentication';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'page-1',
        element: <Page1 />,
      },
      {
        path: 'page-2',
        element: (
          <RequireAuthentication>
            <Page2 />
          </RequireAuthentication>
        ),
      },
    ],
  },
]);

export function App() {
  return (
    <AuthenticationProvider>
      <RouterProvider router={router} />
    </AuthenticationProvider>
  );
}
