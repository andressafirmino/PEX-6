import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout/AdminLayout';
import Header from './components/Header/Header';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import AuthProvider from './context/auth';
import ItemsProvider from './context/items';
import AdminEditProductPage from './pages/AdminEditProductPage/AdminEditProductPage';
import AdminMenuPage from './pages/AdminMenuPage/AdminMenuPage';
import AdminPage from './pages/AdminPage/AdminPage';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ItemsProvider>
                <Header />
                <HomePage />
              </ItemsProvider>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="cardapio" replace />} />
            <Route path="cardapio" element={<AdminMenuPage />} />
            <Route path="cadastro" element={<AdminPage />} />
            <Route path="produtos/:id/editar" element={<AdminEditProductPage />} />
            <Route
              path="preview"
              element={
                <ItemsProvider>
                  <HomePage embedded />
                </ItemsProvider>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
