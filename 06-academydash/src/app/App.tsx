import { DashboardLayout } from '@/app/layouts/DashboardLayout';
import { ToastProvider } from '@/app/components/ui/toast';
import { StudentsPage } from '@/app/features/students/StudentsPage';

export default function App() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <StudentsPage />
      </DashboardLayout>
    </ToastProvider>
  );
}