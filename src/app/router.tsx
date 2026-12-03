import { lazy, Suspense } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";

const DashboardPage = lazy(() => import("@/pages/DashboardPage"));

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted">
      Memuat Pilar...
    </div>
  );
}

export function AppRouter() {
  return (
    <HashRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
