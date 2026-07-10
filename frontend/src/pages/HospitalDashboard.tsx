import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function HospitalDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">+</span>
          </div>
          <span className="font-bold text-xl">Hospital Dashboard</span>
        </div>
        <Button variant="outline" size="sm">Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - New Request */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Create Blood Request</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label>Blood Group</Label>
                  <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>A+</option>
                    <option>O+</option>
                    <option>B+</option>
                    <option>AB+</option>
                    <option>A-</option>
                    <option>O-</option>
                    <option>B-</option>
                    <option>AB-</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Units Required</Label>
                  <Input type="number" min="1" defaultValue="1" />
                </div>
                <div className="space-y-2">
                  <Label>Urgency</Label>
                  <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>High (Emergency)</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">Submit Request</Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Active Requests & History */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Active Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Mock Active Request */}
                <div className="p-4 border rounded-lg flex justify-between items-center bg-white">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-lg">O+</h4>
                      <Badge variant="destructive">High</Badge>
                      <Badge variant="outline">2 Units</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Requested 10 mins ago.</p>
                    <p className="text-xs text-blue-600 mt-1">AI Recommendation: 5 Donors Notified</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium mb-2">Status: <span className="text-yellow-600">Pending</span></p>
                    <Button variant="outline" size="sm">Cancel Request</Button>
                  </div>
                </div>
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
                   <strong>Shortage Alert:</strong> AI predicts a shortage of O- blood in your area over the next 3 days due to upcoming holidays.
                 </p>
               </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
