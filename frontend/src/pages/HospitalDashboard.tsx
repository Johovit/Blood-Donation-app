import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import api from "@/lib/api";

export default function HospitalDashboard() {
  const { user, signOut } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [bloodGroup, setBloodGroup] = useState("A+");
  const [units, setUnits] = useState("1");
  const [urgency, setUrgency] = useState("High");
  const [prediction, setPrediction] = useState<number | null>(null);

  useEffect(() => {
    fetchRequests();
    fetchPrediction();
  }, [user]);

  const fetchRequests = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('blood_requests')
      .select('*')
      .eq('hospital_id', user.id)
      .order('created_at', { ascending: false });
    
    if (data) setRequests(data);
  };

  const fetchPrediction = async () => {
    try {
      const res = await api.post('/predict-demand', {
        month: new Date().getMonth() + 1,
        day_of_week: new Date().getDay(),
        is_festival: 0,
        weather_index: 0.8
      });
      setPrediction(res.data.predicted_demand);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    await supabase.from('blood_requests').insert({
      hospital_id: user.id,
      blood_group: bloodGroup,
      units_required: parseInt(units),
      urgency: urgency
    });
    
    setBloodGroup("A+");
    setUnits("1");
    fetchRequests();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">+</span>
          </div>
          <span className="font-bold text-xl">Hospital Dashboard</span>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - New Request */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Create Blood Request</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label>Blood Group</Label>
                  <select 
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {["A+", "O+", "B+", "AB+", "A-", "O-", "B-", "AB-"].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Units Required</Label>
                  <Input type="number" min="1" value={units} onChange={(e) => setUnits(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Urgency</Label>
                  <select 
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="High">High (Emergency)</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">Submit Request</Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Active Requests & History */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {requests.length === 0 ? (
                  <p className="text-sm text-gray-500 py-4 text-center">You have no active requests.</p>
                ) : (
                  requests.map(req => (
                    <div key={req.id} className="p-4 border rounded-lg flex justify-between items-center bg-white">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-lg">{req.blood_group}</h4>
                          <Badge variant={req.urgency === 'High' ? 'destructive' : 'secondary'}>{req.urgency}</Badge>
                          <Badge variant="outline">{req.units_required} Units</Badge>
                        </div>
                        <p className="text-sm text-gray-600">Requested on {new Date(req.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium mb-2">Status: <span className={req.status === 'pending' ? 'text-yellow-600' : 'text-green-600'}>{req.status}</span></p>
                        {req.status === 'pending' && <Button variant="outline" size="sm">Cancel Request</Button>}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="p-4 bg-gray-50 border rounded-md">
                 <p className="text-sm text-gray-700">
                   <strong>Network Demand Forecast:</strong> The AI predicts a demand of approximately <strong>{prediction || '...'} units</strong> for the broader region today based on historical usage patterns.
                 </p>
               </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
