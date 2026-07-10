import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">+</span>
          </div>
          <span className="font-bold text-xl">LifeLink AI</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" to="/login">
            Login
          </Link>
          <Link to="/signup">
            <Button variant="default" className="h-8">Sign Up</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Connecting Blood. Saving Lives.
        </h1>
        <p className="mt-4 max-w-[600px] text-gray-500 md:text-xl">
          The AI-powered Blood Donation Management Platform that instantly connects donors, hospitals, and blood banks to ensure nobody waits for blood in an emergency.
        </p>
        <div className="mt-8 flex gap-4">
          <Link to="/signup">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">Donate Now</Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">Request Blood</Button>
          </Link>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          <div className="p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">Smart Donors</h3>
            <p className="text-gray-500">AI automatically finds and notifies the best matching donors based on location, eligibility, and blood group.</p>
          </div>
          <div className="p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">Demand Prediction</h3>
            <p className="text-gray-500">Predict future blood shortages and manage inventory effectively with machine learning.</p>
          </div>
          <div className="p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
            <p className="text-gray-500">See hospitals, blood banks, and donation camps on an interactive map with real-time updates.</p>
          </div>
        </div>
      </main>
      <footer className="py-6 w-full shrink-0 items-center px-4 md:px-6 border-t flex flex-col sm:flex-row">
        <p className="text-xs text-gray-500">© 2026 LifeLink AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
