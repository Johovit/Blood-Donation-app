import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

export default function BloodBankDashboard() {
  const { user, signOut } = useAuth();
  const [inventory, setInventory] = useState<Record<string, number>>({
    "A+": 0, "O+": 0, "B+": 0, "AB+": 0,
    "A-": 0, "O-": 0, "B-": 0, "AB-": 0
  });

  useEffect(() => {
    fetchInventory();
  }, [user]);

  const fetchInventory = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('blood_inventory')
      .select('blood_group, units')
      .eq('blood_bank_id', user.id);
    
    if (data) {
      const newInv = { ...inventory };
      data.forEach(item => {
        newInv[item.blood_group] = (newInv[item.blood_group] || 0) + item.units;
      });
      setInventory(newInv);
    }
  };

  const handleAddUnits = async () => {
    // In a real app, this would open a modal to input group, units, and expiry.
    // For demonstration, we simply insert a dummy row of O+ blood.
    if (!user) return;
    await supabase.from('blood_inventory').insert({
      blood_bank_id: user.id,
      blood_group: 'O+',
      units: 10,
      expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    fetchInventory();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">+</span>
          </div>
          <span className="font-bold text-xl">Blood Bank Dashboard</span>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Inventory Management</h2>
          <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={handleAddUnits}>Quick Add 10 Units (O+)</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {["A+", "O+", "B+", "AB+", "A-", "O-", "B-", "AB-"].map((group) => (
            <Card key={group}>
              <CardHeader className="pb-2 text-center">
                <CardTitle className="text-3xl text-red-600">{group}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-gray-500">Units Available</p>
                <p className="text-2xl font-bold">{inventory[group]}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Incoming Donations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 text-center py-4">No recent donations.</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Hospital Fulfillment Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 text-center py-4">No pending requests.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
