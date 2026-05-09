import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import { Save, User as UserIcon, Bell, Shield, Wallet, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings({ user, toggleTheme, isDark }: { user: User, toggleTheme: () => void, isDark: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl space-y-8"
    >
      <header>
        <h1 className="text-3xl font-serif italic text-text-primary mb-2 font-medium">Settings</h1>
        <p className="text-text-secondary opacity-70">Manage your profile, preferences, and automation secrets.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 lg:border-r border-border-accent lg:pr-8 space-y-2">
          {[
            { icon: UserIcon, label: 'Profile' },
            { icon: Bell, label: 'Notifications' },
            { icon: Shield, label: 'Security' },
            { icon: Wallet, label: 'Billing' },
          ].map(item => (
            <button key={item.label} className={cn(
              "w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-medium text-sm",
              item.label === 'Profile' ? "bg-bg-secondary border border-border-accent shadow-sm text-text-primary" : "text-text-secondary hover:bg-bg-secondary/50"
            )}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        <div className="lg:col-span-3 space-y-8">
          <section className="bg-bg-secondary p-8 rounded-3xl border border-border-accent shadow-sm space-y-6">
            <h2 className="text-lg font-serif italic font-medium border-b border-bg-primary pb-4 text-text-primary">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50">Legal Name</label>
                <input type="text" defaultValue={user.displayName || ''} className="w-full bg-bg-primary border-0 rounded-xl px-4 py-3 focus:ring-1 focus:ring-text-primary transition-all text-text-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50">Email Address</label>
                <input type="email" defaultValue={user.email || ''} readOnly className="w-full bg-bg-primary border-0 rounded-xl px-4 py-3 opacity-60 cursor-not-allowed text-text-primary" />
              </div>
            </div>
          </section>

          <section className="bg-bg-secondary p-8 rounded-3xl border border-border-accent shadow-sm space-y-6">
            <h2 className="text-lg font-serif italic font-medium border-b border-bg-primary pb-4 text-text-primary">Interface Theme</h2>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Theme Appearance</h3>
                <p className="text-xs text-text-secondary">Switch between light and dark modes for the platform.</p>
              </div>
              <button 
                onClick={toggleTheme}
                className="flex items-center gap-3 bg-bg-primary border border-border-accent px-4 py-2 rounded-xl transition-all hover:border-text-primary group"
              >
                {isDark ? <Sun size={18} className="text-text-primary" /> : <Moon size={18} className="text-text-primary" />}
                <span className="text-xs font-bold uppercase tracking-widest text-text-primary">{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </section>

          <section className="bg-bg-secondary p-8 rounded-3xl border border-border-accent shadow-sm space-y-6">
            <h2 className="text-lg font-serif italic font-medium border-b border-bg-primary pb-4 text-text-primary">Job Preferences</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50">Target Job Roles</label>
                <input type="text" placeholder="e.g. Senior Frontend Engineer, Product Manager" className="w-full bg-bg-primary border-0 rounded-xl px-4 py-3 focus:ring-1 focus:ring-text-primary transition-all text-text-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50">Preferred Locations</label>
                <div className="flex flex-wrap gap-2">
                  {['Remote', 'London', 'San Francisco'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-text-primary text-bg-primary rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
                      {tag}
                      <button className="hover:text-red-400">×</button>
                    </span>
                  ))}
                  <button className="px-3 py-1 border border-border-accent rounded-full text-[10px] font-bold uppercase tracking-wider text-text-secondary hover:bg-bg-primary">+ Add</button>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-bg-secondary p-8 rounded-3xl border border-border-accent shadow-sm space-y-6">
            <h2 className="text-lg font-serif italic font-medium border-b border-bg-primary pb-4 text-text-primary">Onboarding</h2>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">Interactive Tour</h3>
                <p className="text-xs text-text-secondary">Relive the platform walkthrough to see what's new.</p>
              </div>
              <button 
                onClick={() => {
                  localStorage.removeItem('hasSeenTour');
                  window.location.reload();
                }}
                className="px-6 py-2 border border-text-primary text-text-primary rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-text-primary hover:text-bg-primary transition-all"
              >
                Restart Tour
              </button>
            </div>
          </section>

          <div className="flex justify-end pt-8">
            <button className="flex items-center gap-2 bg-text-primary text-bg-primary px-8 py-4 rounded-2xl hover:opacity-90 transition-colors font-bold uppercase tracking-widest text-xs shadow-lg shadow-black/10">
              <Save size={18} />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
