import React, { useState, useEffect } from "react";
import "./settings.css";

export default function Settings() {
  const [activeSection, setActiveSection] = useState("account");
  const [currentTheme, setCurrentTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const sections = [
    { id: "account", label: "Account Settings" },
    { id: "privacy", label: "Privacy" },
    { id: "notifications", label: "Notifications" },
    { id: "security", label: "Security" },
    { id: "display", label: "Display & Accessibility" },
  ];

  // Function to apply theme
  const applyTheme = (theme) => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else if (theme === "light") {
      document.body.classList.remove("dark");
    } else if (theme === "system") {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      if (prefersDark) {
        document.body.classList.add("dark");
      } else {
        document.body.classList.remove("dark");
      }
    }
  };

  // Handle theme change
  const handleThemeChange = (e) => {
    const newTheme = e.target.value;

    // Update state
    setCurrentTheme(newTheme);

    // Save to localStorage
    localStorage.setItem("theme", newTheme);

    // Apply theme immediately
    applyTheme(newTheme);

    // Dispatch custom event to notify Navbar
    window.dispatchEvent(new Event("themeChange"));
  };

  // Apply theme on component mount
  useEffect(() => {
    applyTheme(currentTheme);
  }, []);

  return (
    <div className="settings-container">
      {/* Sidebar */}
      <div className="settings-sidebar">
        <h2 className="settings-title">Settings</h2>
        <ul className="settings-menu">
          {sections.map((section) => (
            <li
              key={section.id}
              className={`settings-menu-item ${
                activeSection === section.id ? "active" : ""
              }`}
              onClick={() => setActiveSection(section.id)}
            >
              {section.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="settings-content">
        {/* Account Settings */}
        {activeSection === "account" && (
          <div className="settings-section">
            <h2 className="section-title">Account Settings</h2>
            <div className="settings-field">
              <label>Username</label>
              <input type="text" placeholder="Enter your username" disabled />
            </div>
            <div className="settings-field">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" disabled />
            </div>
            <div className="settings-field">
              <label>Change Password</label>
              <input type="password" placeholder="New password" />
            </div>
            <div className="settings-field">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter your phone number" />
            </div>
          </div>
        )}

        {/* Privacy Settings */}
        {activeSection === "privacy" && (
          <div className="settings-section">
            <h2 className="section-title">Privacy Settings</h2>
            <div className="settings-field">
              <label>Profile Visibility</label>
              <select>
                <option>Public</option>
                <option>Friends Only</option>
                <option>Private</option>
              </select>
            </div>
            <div className="settings-field">
              <label>Last Seen</label>
              <select>
                <option>Everyone</option>
                <option>Friends Only</option>
                <option>No One</option>
              </select>
            </div>
            <div className="settings-field">
              <label>Location Sharing</label>
              <select>
                <option>Enabled</option>
                <option>Disabled</option>
              </select>
            </div>
          </div>
        )}

        {/* Notification Settings */}
        {activeSection === "notifications" && (
          <div className="settings-section">
            <h2 className="section-title">Notification Settings</h2>
            <div className="settings-field">
              <label>Email Notifications</label>
              <input type="checkbox" /> Receive notifications via email
            </div>
            <div className="settings-field">
              <label>Push Notifications</label>
              <input type="checkbox" /> Receive notifications on your device
            </div>
            <div className="settings-field">
              <label>Message Notifications</label>
              <input type="checkbox" /> Receive notifications for messages
            </div>
          </div>
        )}

        {/* Security Settings */}
        {activeSection === "security" && (
          <div className="settings-section">
            <h2 className="section-title">Security Settings</h2>
            <div className="settings-field">
              <label>Two-Factor Authentication</label>
              <button>Enable 2FA</button>
            </div>
            <div className="settings-field">
              <label>Login Alerts</label>
              <input type="checkbox" /> Send alerts for unrecognized logins
            </div>
            <div className="settings-field">
              <label>Remember Devices</label>
              <input type="checkbox" /> Keep me signed in on trusted devices
            </div>
          </div>
        )}

        {/* Display & Accessibility Settings */}
        {activeSection === "display" && (
          <div className="settings-section bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h2 className="section-title text-gray-800 dark:text-gray-300 mb-4">
              Display & Accessibility
            </h2>

            {/* Theme */}
            <div className="settings-field mb-4">
              <label className="block mb-2 text-gray-800 dark:text-gray-300">
                Theme
              </label>
              <select
                value={currentTheme}
                onChange={handleThemeChange}
                className="w-full p-2 border rounded-md bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
              >
                <option
                  value="light"
                  className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100"
                >
                  Light
                </option>
                <option
                  value="dark"
                  className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100"
                >
                  Dark
                </option>
                <option
                  value="system"
                  className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100"
                >
                  System Default
                </option>
              </select>
            </div>

            {/* Font Size */}
            <div className="settings-field mb-4">
              <label className="block mb-2 text-gray-800 dark:text-gray-300">
                Font Size
              </label>
              <select className="w-full p-2 border rounded-md bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600">
                <option className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100">
                  Small
                </option>
                <option className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100">
                  Medium
                </option>
                <option className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100">
                  Large
                </option>
              </select>
            </div>

            {/* High Contrast */}
            <div className="settings-field flex items-center space-x-2">
              <label className="text-gray-800 dark:text-gray-300">
                High Contrast
              </label>
              <input
                type="checkbox"
                className="h-4 w-4 border-gray-400 rounded dark:bg-gray-700 dark:border-gray-600"
              />
              <span className="text-gray-700 dark:text-gray-400">
                Enable high contrast mode
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
