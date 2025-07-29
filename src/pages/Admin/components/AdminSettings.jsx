import React from "react";
import { Card, CardContent, Button } from "../AdminUI";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/authContext"; // Update path if needed

const AdminSettings = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem("accessToken");
      navigate("/admin/login");
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  };

  return (
    <Card>
      <CardContent>
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
            Admin Settings
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Manage your gallery administration preferences
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {/* Session Management */}
          <div className="bg-gradient-to-r from-red-50 to-white rounded-xl p-4 sm:p-6 border border-red-200/50">
            <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
              Session Management
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mb-4">
              Logout from the admin dashboard and return to the main site.
            </p>
            <Button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base px-4 sm:px-6 w-full sm:w-auto"
            >
              Logout from Dashboard
            </Button>
          </div>

          {/* Account Settings */}
          <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-4 sm:p-6 border border-blue-200/50">
            <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
              Account Settings
            </h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 w-full">
                  Change Password
                </Button>
                <Button className="bg-stone-600 hover:bg-stone-700 text-white text-sm px-4 py-2 w-full">
                  Update Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Gallery Settings */}
          <div className="bg-gradient-to-r from-amber-50 to-white rounded-xl p-4 sm:p-6 border border-amber-200/50">
            <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
              Gallery Configuration
            </h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white text-sm px-4 py-2 w-full">
                  Gallery Settings
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-4 py-2 w-full">
                  Featured Artists
                </Button>
              </div>
            </div>
          </div>

          {/* System Information */}
          <div className="bg-gradient-to-r from-stone-50 to-white rounded-xl p-4 sm:p-6 border border-stone-200/50">
            <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
              System Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-stone-600">Dashboard Version</p>
                <p className="font-medium text-stone-800">v2.1.0</p>
              </div>
              <div>
                <p className="text-stone-600">Last Updated</p>
                <p className="font-medium text-stone-800">Dec 2024</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminSettings;
