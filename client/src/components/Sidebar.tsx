import { Home, PlusCircle, FileText, LogOut } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    console.log("Logging out...");
    try {
      // In a real app, you would call your backend API to clear the session
      // For now, we'll just navigate to the login page
      navigate("/login");
    } catch (err) {
      console.error("Error during logout:", err);
      // Navigate to login page in case of error as well
      navigate("/login");
    }
  };

  // Helper function to check if the link is active
  const isActive = (path: string) => {
    // Check if the current path exactly matches OR starts with the link path
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  // Base classes for a navigation item
  const linkBaseClasses =
    "flex items-center gap-3 p-2 rounded-lg transition-colors duration-200";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div>
        <div className="flex justify-between items-center mb-8">
          {/* Judul Dashboard tetap di tengah di mobile, tapi tanpa tombol X */}
          <h2 className="text-2xl font-bold text-primary">Dashboard</h2>

          {/* PERBAIKAN: Tombol X yang berlebihan Dihapus dari sini.
             Sidebar sekarang ditutup menggunakan overlay atau tombol X yang ada di DashboardLayout. */}
        </div>

        <nav className="space-y-2">
          {/* MODIFICATION 3: Apply dynamic active styling */}
          <Link
            to="/dashboard"
            className={`${linkBaseClasses} ${
              isActive('/dashboard')
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            onClick={onToggle} // Close sidebar after clicking on mobile
          >
            <Home className="w-5 h-5" />
            Overview
          </Link>

          <Link
            to="/dashboard/create"
            className={`${linkBaseClasses} ${
              isActive('/dashboard/create')
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            onClick={onToggle}
          >
            <PlusCircle className="w-5 h-5" />
            Create Plan
          </Link>

          <Link
            to="/dashboard/itineraries"
            className={`${linkBaseClasses} ${
              isActive('/dashboard/itineraries')
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            onClick={onToggle}
          >
            <FileText className="w-5 h-5" />
            My Itineraries
          </Link>
        </nav>
      </div>

      <div className="pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
