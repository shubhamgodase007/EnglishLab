import { Settings, Save, Bell, Shield, Palette, Globe, Database, ToggleLeft, ToggleRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'English Lab',
    siteDescription: 'Learn English Online',
    email: 'admin@englishlab.com',
    maintenanceMode: false,
    registrations: true,
    emailNotifications: true,
    pushNotifications: false,
    defaultLanguage: 'en',
    timezone: 'UTC',
    sessionTimeout: '30',
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleToggle = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleSave = () => {
    console.log('Settings saved:', settings);
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600 mt-1">Configure platform settings and preferences</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Save className="w-5 h-5" />
          <span>Save Changes</span>
        </button>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* General Settings */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              General Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                <input
                  type="text"
                  name="siteName"
                  value={settings.siteName}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
                <textarea
                  name="siteDescription"
                  value={settings.siteDescription}
                  onChange={handleChange}
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Email</label>
                <input
                  type="email"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Maintenance Mode</h3>
                  <p className="text-sm text-gray-600">Temporarily disable the platform</p>
                </div>
                <button
                  onClick={() => handleToggle('maintenanceMode')}
                  className="p-2"
                >
                  {settings.maintenanceMode ? (
                    <ToggleRight className="w-6 h-6 text-primary-600" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-400" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">User Registrations</h3>
                  <p className="text-sm text-gray-600">Allow new user registrations</p>
                </div>
                <button
                  onClick={() => handleToggle('registrations')}
                  className="p-2"
                >
                  {settings.registrations ? (
                    <ToggleRight className="w-6 h-6 text-primary-600" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-400" />
                  )}
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                <input
                  type="number"
                  name="sessionTimeout"
                  value={settings.sessionTimeout}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Email Notifications</h3>
                  <p className="text-sm text-gray-600">Send notifications via email</p>
                </div>
                <button
                  onClick={() => handleToggle('emailNotifications')}
                  className="p-2"
                >
                  {settings.emailNotifications ? (
                    <ToggleRight className="w-6 h-6 text-primary-600" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-400" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Push Notifications</h3>
                  <p className="text-sm text-gray-600">Send browser push notifications</p>
                </div>
                <button
                  onClick={() => handleToggle('pushNotifications')}
                  className="p-2"
                >
                  {settings.pushNotifications ? (
                    <ToggleRight className="w-6 h-6 text-primary-600" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Localization */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Localization
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Default Language</label>
                <select
                  name="defaultLanguage"
                  value={settings.defaultLanguage}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                <select
                  name="timezone"
                  value={settings.timezone}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New York</option>
                  <option value="America/Los_Angeles">America/Los Angeles</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="Asia/Tokyo">Asia/Tokyo</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Quick Actions */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-3 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3">
                <Database className="w-5 h-5 text-gray-600" />
                <span className="text-sm">Backup Database</span>
              </button>
              <button className="w-full p-3 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3">
                <Palette className="w-5 h-5 text-gray-600" />
                <span className="text-sm">Customize Theme</span>
              </button>
              <button className="w-full p-3 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-sm">Security Audit</span>
              </button>
            </div>
          </div>

          {/* System Info */}
          <div className="card bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-4">System Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Version</span>
                <span className="font-medium">2.1.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated</span>
                <span className="font-medium">Jan 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Database</span>
                <span className="font-medium text-green-600">Connected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cache</span>
                <span className="font-medium text-green-600">Active</span>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="card border-red-200">
            <h3 className="font-semibold text-red-900 mb-4">Danger Zone</h3>
            <div className="space-y-2">
              <button className="w-full p-3 text-left bg-red-50 rounded-lg hover:bg-red-100 transition-colors text-red-700 text-sm">
                Reset All Settings
              </button>
              <button className="w-full p-3 text-left bg-red-50 rounded-lg hover:bg-red-100 transition-colors text-red-700 text-sm">
                Clear Cache
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SystemSettings;
