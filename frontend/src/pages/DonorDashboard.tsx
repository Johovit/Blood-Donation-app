import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

export default function DonorDashboard() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [donorData, setDonorData] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [profileRes, donorRes, requestRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('donors').select('*').eq('id', user.id).single(),
        supabase.from('blood_requests').select('*, hospitals(hospital_name)').eq('status', 'pending').order('created_at', { ascending: false }).limit(5)
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (donorRes.data) setDonorData(donorRes.data);
      if (requestRes.data) setRequests(requestRes.data);
    };

    fetchData();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">+</span>
          </div>
          <span className="font-bold text-xl">Donor Dashboard</span>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column - Profile & Stats */}
        <div className="flex flex-col gap-6 md:col-span-1">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl font-bold">
                  {donorData?.blood_group || "?"}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{profile?.full_name || "Loading..."}</h3>
                  <p className="text-sm text-gray-500">{donorData?.city || "Location not set"}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <Badge variant="default" className="bg-green-600">{donorData?.availability ? 'Eligible' : 'Not Eligible'}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Donations</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Donation</span>
                  <span className="font-medium">{donorData?.last_donation_date || 'Never'}</span>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline">Edit Profile</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Your Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <p className="text-4xl font-bold text-red-600">0</p>
                <p className="text-sm text-gray-500 mt-1">Lives Saved</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Requests & Map */}
        <div className="flex flex-col gap-6 md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Nearby Emergency Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {requests.length === 0 ? (
                  <p className="text-sm text-gray-500 py-4 text-center">No active blood requests at the moment.</p>
                ) : (
                  requests.map((req) => (
                    <div key={req.id} className={`p-4 border rounded-lg flex justify-between items-center ${req.urgency === 'High' ? 'bg-red-50 border-red-100' : ''}`}>
                      <div>
                        {req.urgency === 'High' && <Badge variant="destructive" className="mb-2">URGENT</Badge>}
                        {req.urgency === 'Medium' && <Badge variant="secondary" className="mb-2 bg-yellow-100 text-yellow-800">Medium</Badge>}
                        {req.urgency === 'Low' && <Badge variant="secondary" className="mb-2">Low</Badge>}
                        <h4 className="font-bold">{req.hospitals?.hospital_name || "Unknown Hospital"}</h4>
                        <p className="text-sm text-gray-600">Requires {req.units_required} units of {req.blood_group} blood.</p>
                        <p className="text-xs text-gray-500 mt-1">{new Date(req.created_at).toLocaleDateString()}</p>
                      </div>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">Accept Request</Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Camps</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 text-center py-8">No nearby donation camps scheduled at the moment.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
