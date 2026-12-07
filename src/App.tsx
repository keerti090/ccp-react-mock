import { Navigate, Route, Routes } from 'react-router-dom';
import { RequireAuth } from './auth/RequireAuth';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { DashboardPage } from './pages/DashboardPage';
import { ContractsPage } from './pages/ContractsPage';
import { ContractDetailPage } from './pages/ContractDetailPage';
import { MarketplacePage } from './pages/MarketplacePage';

/** Same routes as CP-mock/src/app/app.routes.ts. */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/contracts"
        element={
          <RequireAuth>
            <ContractsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/contracts/:contractId"
        element={
          <RequireAuth>
            <ContractDetailPage />
          </RequireAuth>
        }
      />
      <Route
        path="/marketplace"
        element={
          <RequireAuth>
            <MarketplacePage />
          </RequireAuth>
        }
      />
      <Route
        path="/marketplace/:productId"
        element={
          <RequireAuth>
            <MarketplacePage />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
