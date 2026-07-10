import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DonorDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">+</span>
          </div>
          <span className="font-bold text-xl">Donor Dashboard</span>
        </div>
        <Button variant="outline" size="sm">Logout</Button>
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
                  O+
                </div>
                <div>
                  <h3 className="font-bold text-lg">John Doe</h3>
                  <p className="text-sm text-gray-500">New York, NY</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <Badge variant="default" className="bg-green-600">Eligible</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Donations</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Donation</span>
                  <span className="font-medium">Jan 12, 2026</span>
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
                <p className="text-4xl font-bold text-red-600">9</p>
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
                {/* Mock Request */}
                <div className="p-4 border rounded-lg flex justify-between items-center bg-red-50 border-red-100">
                  <div>
                    <Badge variant="destructive" className="mb-2">URGENT</Badge>
                    <h4 className="font-bold">City Central Hospital</h4>
                    <p className="text-sm text-gray-600">Requires 2 units of O+ blood.</p>
                    <p className="text-xs text-gray-500 mt-1">2.4 miles away • 10 mins ago</p>
                  </div>
                  <Button className="bg-red-600 hover:bg-red-700">Accept Request</Button>
                </div>

                <div className="p-4 border rounded-lg flex justify-between items-center">
                  <div>
                    <Badge variant="secondary" className="mb-2 bg-yellow-100 text-yellow-800">Medium</Badge>
                    <h4 className="font-bold">Mercy Clinic</h4>
                    <p className="text-sm text-gray-600">Requires 1 unit of O+ blood.</p>
                    <p className="text-xs text-gray-500 mt-1">5.1 miles away • 2 hours ago</p>
                  </div>
                  <Button variant="outline">View Details</Button>
                </div>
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
