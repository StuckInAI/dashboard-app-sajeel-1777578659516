import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import StatCards from '@/components/StatCards';
import RevenueChart from '@/components/RevenueChart';
import TrafficSources from '@/components/TrafficSources';
import RecentOrders from '@/components/RecentOrders';
import TopProducts from '@/components/TopProducts';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <StatCards />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RevenueChart />
              </div>
              <div>
                <TrafficSources />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RecentOrders />
              </div>
              <div>
                <TopProducts />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
