import React, { useState, useEffect } from "react";
import { User, Mail, Save, Camera, Phone, Check } from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showNotification, setShowNotification] = useState(false);
  const [settings, setSettings] = useState({
    profile: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  });
  const [loading, setLoading] = useState(true);

  // Fetch user data on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/users/getMe",
          {
            method: "GET",
            credentials: "include", // important for cookies
          }
        );
        const data = await res.json();
        if (res.ok && data.user) {
          const { name, email, phone } = data.user;
          const [firstName, ...rest] = name.split(" ");
          setSettings({
            profile: {
              firstName,
              lastName: rest.join(" "),
              email,
              phone: phone || "",
            },
          });
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const updateSetting = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: { ...prev[category], [key]: value },
    }));
  };

  const handleSave = async () => {
    const { firstName, lastName, email, phone } = settings.profile;
    const updatedName = `${firstName} ${lastName}`;

    try {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/users/updateProfile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ name: updatedName, email, phone }),
        }
      );

      if (res.ok) {
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
      } else {
        const err = await res.json();
        console.error("Update failed:", err.message);
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  const Input = ({ icon: Icon, label, ...props }) => (
    <div>
      <label className="block text-sm font-medium text-stone-700 mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
        )}
        <input
          {...props}
          className={`w-full p-3 ${
            Icon ? "pl-11" : ""
          } border border-stone-300 rounded focus:border-amber-600 focus:outline-none focus:shadow-lg transition-all duration-200 hover:border-stone-400`}
        />
      </div>
    </div>
  );

  const ProfileTab = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-6 mb-8">
        <div className="relative group">
          <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center group-hover:bg-stone-300 transition-colors duration-200">
            <User className="w-12 h-12 text-stone-400" />
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-stone-800 text-white rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-200">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div>
          <h3 className="font-serif text-xl text-stone-800 mb-1">
            {settings.profile.firstName} {settings.profile.lastName}
          </h3>
          <p className="text-stone-600">{settings.profile.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          value={settings.profile.firstName}
          onChange={(e) =>
            updateSetting("profile", "firstName", e.target.value)
          }
        />
        <Input
          label="Last Name"
          value={settings.profile.lastName}
          onChange={(e) => updateSetting("profile", "lastName", e.target.value)}
        />
        <Input
          icon={Mail}
          type="email"
          label="Email"
          value={settings.profile.email}
          onChange={(e) => updateSetting("profile", "email", e.target.value)}
        />
        <Input
          icon={Phone}
          type="tel"
          label="Phone"
          value={settings.profile.phone}
          onChange={(e) => updateSetting("profile", "phone", e.target.value)}
        />
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
      default:
        return <ProfileTab />;
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center text-stone-500">
        Loading your settings...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50">
      {showNotification && (
        <div
          className="fixed top-4 right-4 z-50"
          style={{
            opacity: 0,
            animation: "slideInRight 0.5s ease-out forwards",
          }}
        >
          <div className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg">
            <Check className="w-5 h-5" />
            <span>Settings saved successfully!</span>
          </div>
        </div>
      )}

      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="h-px bg-amber-600 mx-auto mb-8 w-20" />
          <h1 className="font-serif text-5xl font-light mb-6 text-stone-800">
            Settings
          </h1>
          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto">
            Customize your account details
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <nav className="space-y-2">
                <button
                  className={`flex items-center space-x-3 w-full p-4 text-left rounded ${
                    activeTab === "profile"
                      ? "bg-stone-100 text-stone-900 border border-stone-200"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-800"
                  }`}
                  onClick={() => setActiveTab("profile")}
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Profile</span>
                </button>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white border border-stone-200 rounded-lg p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl text-stone-800">Profile</h2>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-6 py-3 bg-stone-900 text-white hover:bg-amber-600 transition duration-200 rounded"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </main>
  );
};

export default Settings;
