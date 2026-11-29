import { useEffect, useRef } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Backdrop from './components/ui/Backdrop.jsx';
import ProtectedRoutes from './components/ProtectedRoutes.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import DashboardPage from './pages/dashboard/DashboardPage.jsx';
import { checkAuth } from './redux/slices/authSlice.js';

// Root router verifying stored sessions on load and rendering Aurora Frost shell
export default function App() {
  const dispatch = useDispatch();
  const { token, isAuthenticated } = useSelector((state) => state.auth);
  const hasCheckedInitialAuth = useRef(false);

  useEffect(() => {
    if (hasCheckedInitialAuth.current) return;
    hasCheckedInitialAuth.current = true;
    if (token) {
      dispatch(checkAuth());
    }
  }, [dispatch, token]);

  return (
    <>
      <Backdrop />

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/" element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} replace />} />
      </Routes>

      <ToastContainer position="bottom-right" autoClose={4000} hideProgressBar newestOnTop />
    </>
  );
}
