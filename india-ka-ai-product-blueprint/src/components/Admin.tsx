import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Save, Lock, Image as ImageIcon, Type, Link as LinkIcon, Home } from 'lucide-react';

const Admin = () => {
  const [config, setConfig] = useState<any>(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/config')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch config');
        return res.json();
      })
      .then(data => setConfig(data))
      .catch(err => {
        console.error(err);
        setMessage('Failed to load configuration. Please check if the server is running.');
      });
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === config?.adminPassword) {
      setIsAuthenticated(true);
      setMessage('');
    } else {
      setMessage('Invalid password');
    }
  };

  const handleSave = async () => {
    try {
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      if (response.ok) {
        setMessage('Settings saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Failed to save settings');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
  };

  if (!config) {
    return (
      <div className="p-10 text-white">
        {message ? (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl max-w-md mx-auto text-center">
            {message}
          </div>
        ) : (
          <div className="text-center">Loading...</div>
        )}
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface-high p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-tertiary/10 rounded-full">
              <Lock className="w-8 h-8 text-tertiary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-primary text-center mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary transition-colors"
            />
            <button
              type="submit"
              className="w-full bg-tertiary text-on-primary font-bold py-3 rounded-xl hover:bg-tertiary/90 transition-colors"
            >
              Login
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-white/5">
            <Link 
              to="/" 
              className="flex items-center justify-center gap-2 text-secondary hover:text-primary transition-colors text-sm"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
          {message && <p className="text-red-400 text-sm text-center mt-4">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 bg-surface-high rounded-xl border border-white/10 text-secondary hover:text-primary transition-colors">
              <Home className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleLogout}
              className="px-6 py-3 rounded-xl font-bold text-secondary hover:text-primary transition-colors"
            >
              Logout
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-tertiary text-on-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg shadow-tertiary/20"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-8 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-center">
            {message}
          </div>
        )}

        <div className="space-y-8">
          {/* Hero Section */}
          <section className="bg-surface-high p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <Type className="w-6 h-6 text-tertiary" />
              <h2 className="text-xl font-bold text-primary">Hero Section</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-secondary text-sm mb-2">Headline</label>
                <textarea
                  value={config.hero.title}
                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, title: e.target.value } })}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-secondary text-sm mb-2">Sub-headline</label>
                <textarea
                  value={config.hero.subtitle}
                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, subtitle: e.target.value } })}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-secondary text-sm mb-2">Hero/Final CTA Text</label>
                  <input
                    type="text"
                    value={config.hero.ctaText}
                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, ctaText: e.target.value } })}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="block text-secondary text-sm mb-2">Navbar CTA Text</label>
                  <input
                    type="text"
                    value={config.navbar.ctaText}
                    onChange={(e) => setConfig({ ...config, navbar: { ...config.navbar, ctaText: e.target.value } })}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="block text-secondary text-sm mb-2">Floating CTA Text</label>
                  <input
                    type="text"
                    value={config.floating.ctaText}
                    onChange={(e) => setConfig({ ...config, floating: { ...config.floating, ctaText: e.target.value } })}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="block text-secondary text-sm mb-2">Global CTA Link</label>
                  <input
                    type="text"
                    value={config.hero.ctaLink}
                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, ctaLink: e.target.value } })}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Product Showcase */}
          <section className="bg-surface-high p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <ImageIcon className="w-6 h-6 text-tertiary" />
              <h2 className="text-xl font-bold text-primary">Product Showcase</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-secondary text-sm mb-2">Ebook Image URL</label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={config.product.image}
                    onChange={(e) => setConfig({ ...config, product: { ...config.product, image: e.target.value } })}
                    className="flex-1 bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  />
                  <div className="w-16 h-16 bg-background rounded-xl overflow-hidden border border-white/10 flex items-center justify-center">
                    {config.product.image ? (
                      <img src={config.product.image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-secondary/20" />
                    )}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-secondary text-sm mb-2">Product Title</label>
                <input
                  type="text"
                  value={config.product.title}
                  onChange={(e) => setConfig({ ...config, product: { ...config.product, title: e.target.value } })}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                />
              </div>
              <div>
                <label className="block text-secondary text-sm mb-2">Product Description</label>
                <textarea
                  value={config.product.description}
                  onChange={(e) => setConfig({ ...config, product: { ...config.product, description: e.target.value } })}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
                  rows={3}
                />
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="bg-surface-high p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-tertiary" />
              <h2 className="text-xl font-bold text-primary">Security</h2>
            </div>
            <div>
              <label className="block text-secondary text-sm mb-2">Change Admin Password</label>
              <input
                type="text"
                value={config.adminPassword}
                onChange={(e) => setConfig({ ...config, adminPassword: e.target.value })}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-tertiary"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Admin;
