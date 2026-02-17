import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0,
  });

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/admin/dashboard`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setStats(data.stats);
      });
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Users" value={stats.users} />
          <StatCard title="Products" value={stats.products} />
          <StatCard title="Orders" value={stats.orders} />
          <StatCard title="Revenue" value={`₹${stats.revenue}`} />
        </div>
      </div>
    </Layout>
  );
};

const StatCard = ({ title, value }: { title: string; value: any }) => (
  <div className="bg-card border rounded-lg p-6">
    <p className="text-muted-foreground">{title}</p>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
);

export default AdminDashboard;
