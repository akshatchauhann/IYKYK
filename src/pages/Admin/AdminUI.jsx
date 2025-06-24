import React, { useState, useEffect } from "react";

// 👉 Tabs
export const Tabs = ({ defaultTab, children }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const context = { activeTab, setActiveTab };

  return (
    <div>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { context })
      )}
    </div>
  );
};

export const TabsList = ({ children, context }) => (
  <div className="flex gap-4 border-b mb-4">
    {children.map((child) => React.cloneElement(child, { context }))}
  </div>
);

export const TabsTrigger = ({ value, children, context }) => {
  const isActive = context.activeTab === value;
  return (
    <button
      onClick={() => context.setActiveTab(value)}
      className={`px-4 py-2 font-medium border-b-2 ${
        isActive
          ? "border-black text-black"
          : "border-transparent text-gray-500"
      }`}
    >
      {children}
    </button>
  );
};

export const TabsContent = ({ value, context, children }) => {
  return context.activeTab === value ? (
    <div className="pt-4">{children}</div>
  ) : null;
};

// 👉 Input
export const Input = ({ className = "", ...props }) => (
  <input
    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    {...props}
  />
);

// 👉 Textarea
export const Textarea = ({ className = "", ...props }) => (
  <textarea
    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    rows="4"
    {...props}
  />
);

// 👉 Select
export const Select = ({ children, className = "", ...props }) => (
  <select
    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    {...props}
  >
    {children}
  </select>
);

// 👉 Button
export const Button = ({ children, className = "", ...props }) => (
  <button
    className={`bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

// 👉 Card
export const Card = ({ children, className = "" }) => (
  <div className={`bg-white shadow rounded p-4 ${className}`}>{children}</div>
);

//Card content
export const CardContent = ({ children, className = "" }) => (
  <div className={`p-2 ${className}`}>{children}</div>
);

// 👉 Toast
export const Toast = ({ message, type = "success", duration = 3000 }) => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  const bgColor = type === "error" ? "bg-red-500" : "bg-green-600";
  return (
    <div
      className={`fixed bottom-5 right-5 text-white px-4 py-2 rounded shadow-lg ${bgColor}`}
    >
      {message}
    </div>
  );
};

// 👉 Modal
export const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-4 rounded shadow-lg">{children}</div>
  </div>
);
