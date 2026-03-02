import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { AttendanceRecordsPage } from "./pages/AttendanceRecordsPage";
import { EmployeeSummaryPage } from "./pages/EmployeeSummaryPage";
import { Header } from "./components/Header";
import { AttendanceProvider } from "./context/AttendanceContext";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AttendanceProvider>
      <div className="min-h-screen bg-background">
        <Header />
        {children}
      </div>
    </AttendanceProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/records",
    element: (
      <Layout>
        <AttendanceRecordsPage />
      </Layout>
    ),
  },
  {
    path: "/summary",
    element: (
      <Layout>
        <EmployeeSummaryPage />
      </Layout>
    ),
  },
]);