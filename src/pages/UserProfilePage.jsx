import { API_BASE_URL } from "../config/api";
import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  User,
  MapPin,
  Heart,
  Package,
  Save,
  Eye,
  EyeOff,
  Edit3,
} from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [editingProfile, setEditingProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [userData, setUserData] = useState(null);
  const [originalEmail, setOriginalEmail] = useState(""); // For OTP comparison
  const [emailVerificationPending, setEmailVerificationPending] =
    useState(false);
  const [otp, setOtp] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const BASE_URL = `${API_BASE_URL}`;

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/users/me`, {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        setUserData(data.user);
        setOriginalEmail(data.user.email); // Add this
        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          password: "",
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };

    fetchUserProfile();
  }, []);

  const handleTabClick = useCallback((tab) => {
    if (tab.navigate) {
      window.location.href = tab.navigate;
    } else {
      setActiveTab(tab.id);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      // If email is changed
      if (formData.email !== originalEmail) {
        const res = await fetch(`${BASE_URL}/users/update`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email: formData.email }),
        });

        const data = await res.json();

        if (res.ok) {
          setNewEmail(formData.email); // Store intended new email
          setEmailVerificationPending(true);
          alert("OTP sent to your current email. Please verify to continue.");
        } else {
          throw new Error(data.message);
        }

        return;
      }

      // Regular update (no email change)
      const res = await fetch(`${BASE_URL}/users/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      setUserData(result.user);
      setOriginalEmail(result.user.email);
      setEditingProfile(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert(err.message || "Failed to update profile.");
    }
  };

  const tabs = useMemo(
    () => [
      { id: "profile", name: "Profile", icon: User },
      { id: "orders", name: "Orders", icon: Package, navigate: "/orders" },
      { id: "wishlist", name: "Wishlist", icon: Heart, navigate: "/wishlist" },
      {
        id: "addresses",
        name: "Addresses",
        icon: MapPin,
        navigate: "/addresses",
      },
    ],
    []
  );

  if (!userData)
    return <div className="p-10 text-center">Loading profile...</div>;

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="relative py-16 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <div className="h-px bg-amber-600 mx-auto mb-8 w-30"></div>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              My Account
            </h1>
            <p className="text-lg text-stone-600 font-light leading-relaxed">
              Manage your profile, orders, and preferences
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-stone-100 overflow-hidden">
              <div className="p-6 border-b border-stone-100 bg-gradient-to-br from-amber-50/50 to-stone-50">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-amber-200 flex items-center justify-center text-stone-800 font-semibold text-xl border-2 border-amber-300">
                      {userData?.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </div>

                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-800">
                      {userData.name}
                    </h3>
                    <p className="text-sm text-stone-600">
                      Member since{" "}
                      {userData?.createdAt
                        ? new Date(userData.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <nav className="py-4">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  const hasNavigation = !!tab.navigate;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabClick(tab)}
                      className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-all duration-300 ${
                        isActive && !hasNavigation
                          ? "bg-amber-50 text-amber-700 border-r-2 border-amber-600"
                          : "text-stone-600 hover:bg-stone-50 hover:text-stone-800"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-light tracking-wide flex-1">
                        {tab.name}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === "profile" && (
              <div className="bg-white rounded-lg shadow-sm border border-stone-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-serif text-stone-800">
                    Profile Information
                  </h2>
                  <button
                    onClick={() => setEditingProfile((prev) => !prev)}
                    className="flex items-center space-x-2 text-amber-600 hover:text-amber-700"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span className="text-sm">
                      {editingProfile ? "Cancel" : "Edit"}
                    </span>
                  </button>
                </div>

                {editingProfile ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Leave blank to keep current"
                          className="w-full px-4 py-3 border border-stone-200 rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute top-3 right-3 text-stone-500"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="col-span-full">
                      <button
                        onClick={handleSave}
                        className="mt-4 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
                      >
                        <Save className="inline-block w-4 h-4 mr-2" /> Save
                        Changes
                      </button>
                    </div>
                    {emailVerificationPending && (
                      <div className="col-span-full mt-6 p-4 border border-amber-300 rounded-lg bg-amber-50">
                        <h3 className="text-stone-800 font-semibold mb-2">
                          Verify Email Change
                        </h3>
                        <p className="text-sm text-stone-600 mb-4">
                          Enter the OTP sent to your current email to confirm
                          change to{" "}
                          <span className="font-medium">{newEmail}</span>
                        </p>
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          placeholder="Enter OTP"
                          className="w-full px-4 py-2 border border-stone-300 rounded-md mb-4"
                        />
                        <button
                          onClick={async () => {
                            try {
                              const res = await fetch(
                                `${BASE_URL}/users/verify-email-change`,
                                {
                                  method: "POST",
                                  headers: {
                                    "Content-Type": "application/json",
                                  },
                                  credentials: "include",
                                  body: JSON.stringify({ otp, newEmail }),
                                }
                              );

                              const result = await res.json();
                              if (!res.ok) throw new Error(result.message);

                              setUserData((prev) => ({
                                ...prev,
                                email: result.email,
                              }));
                              setOriginalEmail(result.email);
                              setFormData((prev) => ({
                                ...prev,
                                email: result.email,
                              }));
                              setEmailVerificationPending(false);
                              setOtp("");
                              alert("Email updated successfully!");
                            } catch (err) {
                              alert(err.message || "OTP verification failed");
                            }
                          }}
                          className="px-6 py-2 bg-amber-600 text-white rounded hover:bg-amber-700"
                        >
                          Verify OTP
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-sm text-stone-600">Full Name</p>
                      <p className="text-lg text-stone-800">{userData.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Email</p>
                      <p className="text-lg text-stone-800">{userData.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Phone</p>
                      <p className="text-lg text-stone-800">{userData.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-600">Member Since</p>
                      <p className="text-sm text-stone-600">
                        {userData?.createdAt
                          ? new Date(userData.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserProfile;
