import React, { useState } from "react";
import {
  User, Mail, Bell, Shield, Palette, Save, Camera, MapPin, Phone, Lock,
  Moon, Sun, Check
} from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showNotification, setShowNotification] = useState(false);
  const [settings, setSettings] = useState({
    profile: {
      firstName: "Alexander",
      lastName: "Chen", 
      email: "alexander.chen@email.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      bio: "Contemporary art collector and enthusiast"
    },
    preferences: {
      emailNotifications: true,
      pushNotifications: false,
      marketingEmails: true,
      priceAlerts: true,
      newArrivalAlerts: true,
      wishlistUpdates: true
    },
    privacy: {
      profileVisibility: "public",
      showPurchaseHistory: false,
      showWishlist: true,
      showReviews: true
    },
    appearance: {
      theme: "light",
      language: "english", 
      currency: "usd",
      soundEffects: true
    }
  });

  const tabs = [
    { id: "profile", name: "Profile", icon: User },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "privacy", name: "Privacy", icon: Shield },
    { id: "appearance", name: "Appearance", icon: Palette }
  ];

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: { ...prev[category], [key]: value }
    }));
  };

  const handleSave = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const Toggle = ({ checked, onChange, label }) => (
    <div className="flex items-center justify-between py-3 group hover:bg-stone-50 hover:px-2 hover:mx-[-8px] rounded transition-colors duration-200">
      <span className="text-stone-700 group-hover:text-stone-800">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
          checked ? "bg-stone-800" : "bg-stone-300 hover:bg-stone-400"
        }`}
      >
        <div className={`absolute w-4 h-4 bg-white rounded-full top-1 transition-transform duration-200 ${
          checked ? "translate-x-6" : "translate-x-1"
        }`} />
      </button>
    </div>
  );

  const Input = ({ icon: Icon, label, ...props }) => (
    <div>
      <label className="block text-sm font-medium text-stone-700 mb-2">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />}
        <input
          {...props}
          className={`w-full p-3 ${Icon ? 'pl-11' : ''} border border-stone-300 rounded focus:border-amber-600 focus:outline-none focus:shadow-lg transition-all duration-200 hover:border-stone-400`}
        />
      </div>
    </div>
  );

  const RadioGroup = ({ name, value, onChange, options }) => (
    <div className="space-y-2">
      {options.map(option => (
        <label key={option} className="flex items-center space-x-3 cursor-pointer group hover:bg-stone-50 p-2 rounded transition-colors duration-200">
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
            className="w-4 h-4 text-amber-600"
          />
          <span className="text-stone-700 capitalize group-hover:text-stone-800">{option}</span>
        </label>
      ))}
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
          onChange={(e) => updateSetting("profile", "firstName", e.target.value)}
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

      <Input
        icon={MapPin}
        label="Location"
        value={settings.profile.location}
        onChange={(e) => updateSetting("profile", "location", e.target.value)}
      />

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-2">Bio</label>
        <textarea
          value={settings.profile.bio}
          onChange={(e) => updateSetting("profile", "bio", e.target.value)}
          rows={3}
          className="w-full p-3 border border-stone-300 rounded focus:border-amber-600 focus:outline-none focus:shadow-lg transition-all duration-200 hover:border-stone-400 resize-none"
          placeholder="Tell us about your art interests..."
        />
      </div>
    </div>
  );

  const NotificationsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-medium text-stone-800 mb-4">General Notifications</h3>
        <Toggle
          checked={settings.preferences.emailNotifications}
          onChange={(value) => updateSetting("preferences", "emailNotifications", value)}
          label="Email notifications"
        />
        <Toggle
          checked={settings.preferences.pushNotifications}
          onChange={(value) => updateSetting("preferences", "pushNotifications", value)}
          label="Push notifications"
        />
        <Toggle
          checked={settings.preferences.marketingEmails}
          onChange={(value) => updateSetting("preferences", "marketingEmails", value)}
          label="Marketing emails"
        />
      </div>

      <div>
        <h3 className="font-medium text-stone-800 mb-4">Art & Shopping</h3>
        <Toggle
          checked={settings.preferences.priceAlerts}
          onChange={(value) => updateSetting("preferences", "priceAlerts", value)}
          label="Price drop alerts"
        />
        <Toggle
          checked={settings.preferences.newArrivalAlerts}
          onChange={(value) => updateSetting("preferences", "newArrivalAlerts", value)}
          label="New arrival notifications"
        />
        <Toggle
          checked={settings.preferences.wishlistUpdates}
          onChange={(value) => updateSetting("preferences", "wishlistUpdates", value)}
          label="Wishlist updates"
        />
      </div>
    </div>
  );

  const PrivacyTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-medium text-stone-800 mb-4">Profile Visibility</h3>
        <RadioGroup
          name="profileVisibility"
          value={settings.privacy.profileVisibility}
          onChange={(value) => updateSetting("privacy", "profileVisibility", value)}
          options={["public", "private", "friends"]}
        />
      </div>

      <div>
        <h3 className="font-medium text-stone-800 mb-4">Data Sharing</h3>
        <Toggle
          checked={settings.privacy.showPurchaseHistory}
          onChange={(value) => updateSetting("privacy", "showPurchaseHistory", value)}
          label="Show purchase history"
        />
        <Toggle
          checked={settings.privacy.showWishlist}
          onChange={(value) => updateSetting("privacy", "showWishlist", value)}
          label="Show wishlist publicly"
        />
        <Toggle
          checked={settings.privacy.showReviews}
          onChange={(value) => updateSetting("privacy", "showReviews", value)}
          label="Show reviews and ratings"
        />
      </div>

      <div className="pt-6 border-t border-stone-200">
        <button className="flex items-center space-x-2 text-stone-600 hover:text-amber-600 hover:bg-stone-50 p-3 rounded transition-colors duration-200">
          <Lock className="w-4 h-4" />
          <span>Change Password</span>
        </button>
      </div>
    </div>
  );

  const AppearanceTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-medium text-stone-800 mb-4">Theme</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { id: "light", name: "Light", icon: Sun },
            { id: "dark", name: "Dark", icon: Moon }
          ].map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => updateSetting("appearance", "theme", id)}
              className={`flex items-center space-x-3 p-4 border rounded transition-colors duration-200 ${
                settings.appearance.theme === id
                  ? "border-amber-600 bg-amber-50"
                  : "border-stone-300 hover:bg-stone-50 hover:border-stone-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${
                settings.appearance.theme === id ? "text-amber-600" : "text-stone-500"
              }`} />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-stone-800 mb-4">Language & Region</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Language</label>
            <select
              value={settings.appearance.language}
              onChange={(e) => updateSetting("appearance", "language", e.target.value)}
              className="w-full p-3 border border-stone-300 rounded focus:border-amber-600 focus:outline-none transition-colors duration-200 hover:border-stone-400"
            >
              <option value="english">English</option>
              <option value="french">Français</option>
              <option value="spanish">Español</option>
              <option value="italian">Italiano</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Currency</label>
            <select
              value={settings.appearance.currency}
              onChange={(e) => updateSetting("appearance", "currency", e.target.value)}
              className="w-full p-3 border border-stone-300 rounded focus:border-amber-600 focus:outline-none transition-colors duration-200 hover:border-stone-400"
            >
              <option value="usd">USD ($)</option>
              <option value="eur">EUR (€)</option>
              <option value="gbp">GBP (£)</option>
              <option value="jpy">JPY (¥)</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium text-stone-800 mb-4">Audio</h3>
        <Toggle
          checked={settings.appearance.soundEffects}
          onChange={(value) => updateSetting("appearance", "soundEffects", value)}
          label="Sound effects"
        />
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab />;
      case "notifications": return <NotificationsTab />;
      case "privacy": return <PrivacyTab />;
      case "appearance": return <AppearanceTab />;
      default: return <ProfileTab />;
    }
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Notification */}
      {showNotification && (
        <div 
          className="fixed top-4 right-4 z-50"
          style={{
            opacity: 0,
            animation: 'slideInRight 0.5s ease-out forwards'
          }}
        >
          <div className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg">
            <Check className="w-5 h-5" />
            <span>Settings saved successfully!</span>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div 
            className="text-center"
            style={{
              opacity: 0,
              animation: 'fadeInUp 1s ease-out forwards'
            }}
          >
            <div 
              className="h-px bg-amber-600 mx-auto mb-8"
              style={{
                width: 0,
                animation: 'expandWidth 0.8s ease-out 0.3s forwards'
              }}
            />
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              Settings
            </h1>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Customize your art collection experience
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-6xl py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div 
              className="bg-white border border-stone-200 rounded-lg p-6"
              style={{
                opacity: 0,
                animation: 'fadeInLeft 0.6s ease-out 0.2s forwards'
              }}
            >
              <nav className="space-y-2">
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-3 w-full p-4 text-left rounded transition-colors duration-200 ${
                      activeTab === tab.id
                        ? "bg-stone-100 text-stone-900 border border-stone-200"
                        : "text-stone-600 hover:bg-stone-50 hover:text-stone-800"
                    }`}
                    style={{
                      opacity: 0,
                      animation: `fadeInUp 0.6s ease-out ${0.3 + index * 0.1}s forwards`
                    }}
                  >
                    <tab.icon className={`w-5 h-5 ${
                      activeTab === tab.id ? "text-amber-600" : ""
                    }`} />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div 
              className="bg-white border border-stone-200 rounded-lg p-8"
              style={{
                opacity: 0,
                animation: 'fadeInRight 0.6s ease-out 0.4s forwards'
              }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl text-stone-800">
                  {tabs.find(tab => tab.id === activeTab)?.name}
                </h2>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-6 py-3 bg-stone-900 text-white hover:bg-amber-600 transition-colors duration-200 rounded"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
              <div 
                key={activeTab}
                style={{
                  opacity: 0,
                  animation: 'fadeInUp 0.5s ease-out 0.1s forwards'
                }}
              >
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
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
        
        @keyframes expandWidth {
          from {
            width: 0;
          }
          to {
            width: 80px;
          }
        }
      `}</style>
    </main>
  );
};

export default Settings;