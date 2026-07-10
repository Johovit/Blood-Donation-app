import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gray-900 text-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl">LifeLink Admin</span>
        </div>
        <Button variant="outline" size="sm" className="text-black">Logout</Button>
      </header>
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl font-bold mb-6">System Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Donors</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">1,248</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Hospitals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">42</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Blood Banks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">18</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Active Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">5</p>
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
                   <span>New donor registered (John D.)</span>
                   <span className="text-gray-500">2 mins ago</span>
                 </li>
                 <li className="flex justify-between border-b pb-2">
                   <span>Hospital request fulfilled (Mercy Clinic)</span>
                   <span className="text-gray-500">15 mins ago</span>
                 </li>
                 <li className="flex justify-between pb-2">
                   <span>Blood Bank inventory updated (Central Bank)</span>
                   <span className="text-gray-500">1 hr ago</span>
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
