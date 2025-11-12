import { useState } from "react";

function App() {
  const [settingsData, setSettingsData] = useState({
    username: "",
    notificationFrequency: "daily",
    isTwoFactorEnabled: false,
    themePreference: "light",
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettingsData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Settings Updated:", settingsData);

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="settings-container">
      <h1>⚙️ SaaS Application Settings</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={settingsData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="notificationFrequency">Notification Frequency:</label>
          <select
            id="notificationFrequency"
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="isTwoFactorEnabled"
              checked={settingsData.isTwoFactorEnabled}
              onChange={handleChange}
            />
            Enable Two-Factor Authentication
          </label>
        </div>

        <div className="form-group">
          <label>Theme Preference:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="themePreference"
                value="light"
                checked={settingsData.themePreference === "light"}
                onChange={handleChange}
              />
              Light
            </label>
            <label>
              <input
                type="radio"
                name="themePreference"
                value="dark"
                checked={settingsData.themePreference === "dark"}
                onChange={handleChange}
              />
              Dark
            </label>
          </div>
        </div>

        <button type="submit">Save Settings</button>
      </form>

      {isSaved && <p className="success-message">✅ Settings saved successfully!</p>}
    </div>
  );
}

export default App;
