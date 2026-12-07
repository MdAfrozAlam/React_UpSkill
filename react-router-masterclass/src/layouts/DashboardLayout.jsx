import { Outlet } from 'react-router';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

function DashboardLayout() {
  return (
    <div className="dashboard-layout">

      <Header />

      <div className="dashboard-body">
        <Sidebar />

        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>

      <Footer />

    </div>
  );
}

export default DashboardLayout;