import React from 'react';

export default function FormInputs({ settingsData, handleChange }) {
  return (
    <>
      {/* Username */}
      <div style={{ marginBottom: '1rem' }}>
        <label>
          Username:
          <input
            type="text"
            name="username"
            value={settingsData.username}
            onChange={handleChange}
            style={{ marginLeft: '1rem' }}
          />
        </label>
      </div>

      {/* Notification Frequency */}
      <div style={{ marginBottom: '1rem' }}>
        <label>
          Notification Frequency:
          <select
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
            style={{ marginLeft: '1rem' }}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </label>
      </div>

      {/* Two-Factor Authentication */}
      <div style={{ marginBottom: '1rem' }}>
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

      {/* Theme Preference */}
      <div style={{ marginBottom: '1rem' }}>
        <span>Theme Preference:</span>
        <label style={{ marginLeft: '1rem' }}>
          <input
            type="radio"
            name="themePreference"
            value="light"
            checked={settingsData.themePreference === 'light'}
            onChange={handleChange}
          />
          Light
        </label>
        <label style={{ marginLeft: '1rem' }}>
          <input
            type="radio"
            name="themePreference"
            value="dark"
            checked={settingsData.themePreference === 'dark'}
            onChange={handleChange}
          />
          Dark
        </label>
      </div>
    </>
  );
}