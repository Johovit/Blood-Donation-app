import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const [stats, setStats] = useState({
    donors: 0,
    hospitals: 0,
    bloodBanks: 0,
    activeRequests: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [donorRes, hospitalRes, bankRes, reqRes] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'donor'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'hospital'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'blood_bank'),
      supabase.from('blood_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending')
    ]);

    setStats({
      donors: donorRes.count || 0,
      hospitals: hospitalRes.count || 0,
      bloodBanks: bankRes.count || 0,
      activeRequests: reqRes.count || 0,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gray-900 text-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl">LifeLink Admin</span>
        </div>
        <Button variant="outline" size="sm" className="text-black" onClick={signOut}>Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl font-bold mb-6">System Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Donors</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.donors}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Hospitals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.hospitals}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Blood Banks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.bloodBanks}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Active Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">{stats.activeRequests}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
               <ul className="space-y-4 text-sm">
                 <li className="flex justify-between border-b pb-2">
                   <span className="text-gray-500">Live feed coming soon. Database connected successfully.</span>
                 </li>
               </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>AI Demand Prediction (Next 7 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-center justify-center bg-gray-100 rounded-md border text-gray-500">
                [ Chart Placeholder: Line graph showing increasing demand ]
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
