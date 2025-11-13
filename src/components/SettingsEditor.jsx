import React, { useState } from 'react';
import FormInputs from './FormInputs';
import SuccessMessage from './SuccessMessage';

export default function SettingsEditor() {
  const [settingsData, setSettingsData] = useState({
    username: '',
    notificationFrequency: 'daily',
    isTwoFactorEnabled: false,
    themePreference: 'light',
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setSettingsData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated Settings:', settingsData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', fontFamily: 'Arial' }}>
      <h2>Account Settings</h2>
      <form onSubmit={handleSubmit}>
        <FormInputs settingsData={settingsData} handleChange={handleChange} />
        <button type="submit">Save Settings</button>
      </form>
      {isSaved && <SuccessMessage />}
    </div>
  );
}