import React, { useState, useMemo, useCallback } from "react";
import {
  User,
  Settings,
  MapPin,
  Heart,
  Package,
  CreditCard,
  Bell,
  Shield,
  Eye,
  EyeOff,
  Edit3,
  Star,
  Camera,
  Save,
  Lock,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [editingProfile, setEditingProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock user data
  const [userData, setUserData] = useState({
    name: "Isabella Chen",
    email: "isabella.chen@email.com",
    phone: "+1 (555) 123-4567",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c859?w=150&h=150&fit=crop&crop=face",
    memberSince: "March 2023",
    totalOrders: 24,
    totalSpent: 18450,
    loyaltyPoints: 2340,
    wishlistCount: 8,
    addressCount: 2,
  });

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    orderUpdates: true,
    newsletter: true,
    twoFactorAuth: false,
    profileVisibility: "private",
    language: "English",
    currency: "USD",
  });

  const tabs = useMemo(() => [
    { id: "overview", name: "Overview", icon: User },
    { id: "orders", name: "Orders", icon: Package, navigate: "/orders" },
    { id: "wishlist", name: "Wishlist", icon: Heart, navigate: "/wishlist" },
    { id: "addresses", name: "Addresses", icon: MapPin, navigate: "/addresses" },
    { id: "settings", name: "Settings", icon: Settings },
  ], []);

  const handleTabClick = useCallback((tab) => {
    if (tab.navigate) {
      // Navigate to the specific page
      window.location.href = tab.navigate;
    } else {
      setActiveTab(tab.id);
    }
  }, []);

  const handleSettingChange = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const NotificationSettings = () => {
    const notificationOptions = [
      { key: "emailNotifications", label: "Email Notifications", description: "Receive notifications via email" },
      { key: "smsNotifications", label: "SMS Notifications", description: "Receive notifications via text message" },
      { key: "marketingEmails", label: "Marketing Emails", description: "Receive promotional emails and offers" },
      { key: "orderUpdates", label: "Order Updates", description: "Get notified about order status changes" },
      { key: "newsletter", label: "Newsletter", description: "Receive our monthly art newsletter" },
    ];

    return (
      <div className="p-6 space-y-6">
        {notificationOptions.map((setting) => (
          <div key={setting.key} className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-stone-800">{setting.label}</h3>
              <p className="text-sm text-stone-600">{setting.description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[setting.key]}
                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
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
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-stone-100 overflow-hidden">
              {/* User Summary */}
              <div className="p-6 border-b border-stone-100 bg-gradient-to-br from-amber-50/50 to-stone-50">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-amber-200"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-800">{userData.name}</h3>
                    <p className="text-sm text-stone-600">Member since {userData.memberSince}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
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
                      <span className="font-light tracking-wide flex-1">{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-amber-100 rounded-lg">
                        <Package className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-serif text-stone-800">{userData.totalOrders}</p>
                        <p className="text-sm text-stone-600">Total Orders</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <CreditCard className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-serif text-stone-800">${userData.totalSpent.toLocaleString()}</p>
                        <p className="text-sm text-stone-600">Total Spent</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <Star className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-serif text-stone-800">{userData.loyaltyPoints.toLocaleString()}</p>
                        <p className="text-sm text-stone-600">Loyalty Points</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Information */}
                <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                  <div className="p-6 border-b border-stone-100">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-serif text-stone-800">Profile Information</h2>
                      <button
                        onClick={() => setEditingProfile(!editingProfile)}
                        className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span className="text-sm">Edit</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    {editingProfile ? (
                      <div className="space-y-6">
                        <div className="flex items-center space-x-6">
                          <div className="relative">
                            <img
                              src={userData.avatar}
                              alt={userData.name}
                              className="w-20 h-20 rounded-full object-cover"
                            />
                            <button className="absolute -bottom-1 -right-1 p-2 bg-amber-600 rounded-full text-white hover:bg-amber-700 transition-colors">
                              <Camera className="w-4 h-4" />
                            </button>
                          </div>
                          <div>
                            <h3 className="text-lg font-serif text-stone-800">Profile Photo</h3>
                            <p className="text-sm text-stone-600">Update your profile picture</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                            <input
                              type="text"
                              defaultValue={userData.name}
                              className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                              <input
                                type="email"
                                defaultValue={userData.email}
                                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">Phone Number</label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                              <input
                                type="tel"
                                defaultValue={userData.phone}
                                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">New Password</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                              <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Leave blank to keep current"
                                className="w-full pl-10 pr-12 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3.5 text-stone-400 hover:text-stone-600"
                              >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <button
                            onClick={() => setEditingProfile(false)}
                            className="flex items-center space-x-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                          >
                            <Save className="w-4 h-4" />
                            <span>Save Changes</span>
                          </button>
                          <button
                            onClick={() => setEditingProfile(false)}
                            className="px-6 py-3 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-stone-600">Full Name</p>
                            <p className="text-lg text-stone-800">{userData.name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-stone-600">Email</p>
                            <p className="text-lg text-stone-800">{userData.email}</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-stone-600">Phone</p>
                            <p className="text-lg text-stone-800">{userData.phone}</p>
                          </div>
                          <div>
                            <p className="text-sm text-stone-600">Member Since</p>
                            <p className="text-lg text-stone-800">{userData.memberSince}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                {/* Notification Settings */}
                <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                  <div className="p-6 border-b border-stone-100">
                    <div className="flex items-center space-x-3">
                      <Bell className="w-6 h-6 text-amber-600" />
                      <h2 className="text-xl font-serif text-stone-800">Notification Preferences</h2>
                    </div>
                  </div>
                  <NotificationSettings />
                </div>

                {/* Security Settings */}
                <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                  <div className="p-6 border-b border-stone-100">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6 text-amber-600" />
                      <h2 className="text-xl font-serif text-stone-800">Security</h2>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-stone-800">Two-Factor Authentication</h3>
                        <p className="text-sm text-stone-600">Add an extra layer of security to your account</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.twoFactorAuth}
                          onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                      </label>
                    </div>
                    
                    <div className="pt-4 border-t border-stone-100">
                      <button className="flex items-center space-x-2 px-4 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors">
                        <Lock className="w-4 h-4" />
                        <span>Change Password</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                  <div className="p-6 border-b border-stone-100">
                    <div className="flex items-center space-x-3">
                      <Settings className="w-6 h-6 text-amber-600" />
                      <h2 className="text-xl font-serif text-stone-800">Preferences</h2>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Language</label>
                        <select
                          value={settings.language}
                          onChange={(e) => handleSettingChange('language', e.target.value)}
                          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        >
                          <option>English</option>
                          <option>Spanish</option>
                          <option>French</option>
                          <option>German</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Currency</label>
                        <select
                          value={settings.currency}
                          onChange={(e) => handleSettingChange('currency', e.target.value)}
                          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        >
                          <option value="USD">USD ($)</option>
                          <option value="EUR">EUR (€)</option>
                          <option value="GBP">GBP (£)</option>
                          <option value="CAD">CAD ($)</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Profile Visibility</label>
                      <select
                        value={settings.profileVisibility}
                        onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                        className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      >
                        <option value="private">Private</option>
                        <option value="public">Public</option>
                        <option value="friends">Friends Only</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white rounded-lg shadow-sm border border-red-200">
                  <div className="p-6 border-b border-red-200">
                    <h2 className="text-xl font-serif text-red-600">Danger Zone</h2>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-stone-800">Delete Account</h3>
                        <p className="text-sm text-stone-600">Permanently delete your account and all associated data</p>
                      </div>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserProfile;