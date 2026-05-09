import { useState } from 'react';
import { motion, Reorder } from 'motion/react';
import { User } from 'firebase/auth';
import { 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MoreVertical, 
  Search,
  Plus,
  Calendar,
  Building2,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';

type Status = 'Wishlist' | 'Applied' | 'Interviewing' | 'Offered' | 'Rejected';

interface Application {
  id: string;
  company: string;
  role: string;
  status: Status;
  date: string;
  location: string;
  salary?: string;
}

const INITIAL_APPS: Application[] = [
  { id: '1', company: 'Stripe', role: 'Frontend Engineer', status: 'Interviewing', date: '2026-05-01', location: 'Remote', salary: '$180k' },
  { id: '2', company: 'Airbnb', role: 'Product Coder', status: 'Applied', date: '2026-05-04', location: 'San Francisco', salary: '$195k' },
  { id: '3', company: 'Google', role: 'UX Engineer', status: 'Wishlist', date: '2026-05-08', location: 'Mountain View', salary: '$170k' },
  { id: '4', company: 'Linear', role: 'Software Engineer', status: 'Offered', date: '2026-04-28', location: 'Remote', salary: '$200k' },
];

const STATUS_ICONS: Record<Status, any> = {
  Wishlist: Briefcase,
  Applied: Clock,
  Interviewing: MapPin,
  Offered: CheckCircle2,
  Rejected: XCircle,
};

const STATUS_COLORS: Record<Status, string> = {
  Wishlist: 'text-text-secondary opacity-40',
  Applied: 'text-blue-500',
  Interviewing: 'text-orange-500',
  Offered: 'text-green-500',
  Rejected: 'text-red-500',
};

export default function Applications({ user }: { user: User }) {
  const [apps, setApps] = useState<Application[]>(INITIAL_APPS);
  const [search, setSearch] = useState('');

  const filteredApps = apps.filter(app => 
    app.company.toLowerCase().includes(search.toLowerCase()) || 
    app.role.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Status[] = ['Wishlist', 'Applied', 'Interviewing', 'Offered', 'Rejected'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif italic text-text-primary mb-2">Application Tracker</h1>
          <p className="text-text-secondary opacity-70">Manage your entire interview pipeline in one place.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary opacity-40" />
            <input
              type="text"
              placeholder="Search pipeline..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-6 py-3 bg-bg-secondary border border-border-accent rounded-2xl focus:outline-none focus:border-text-primary transition-colors text-sm w-64"
            />
          </div>
          <button className="bg-text-primary text-bg-primary px-6 py-3 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Plus size={16} /> Add App
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 h-[calc(100vh-250px)] min-h-[600px]">
        {columns.map((status) => (
          <div key={status} className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className={cn("p-1.5 rounded-lg bg-bg-secondary border border-border-accent", STATUS_COLORS[status])}>
                  {(() => {
                    const Icon = STATUS_ICONS[status];
                    return <Icon size={14} />;
                  })()}
                </div>
                <h3 className="font-serif italic font-medium text-text-primary">{status}</h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-bg-secondary border border-border-accent px-2 py-0.5 rounded-full text-text-secondary">
                {filteredApps.filter(a => a.status === status).length}
              </span>
            </div>

            <div className="flex-1 bg-bg-secondary/30 rounded-[2rem] border border-border-accent border-dashed p-4 overflow-y-auto space-y-4">
              {filteredApps
                .filter(a => a.status === status)
                .map((app) => (
                  <motion.div
                    key={app.id}
                    layoutId={app.id}
                    className="bg-bg-secondary p-5 rounded-2xl border border-border-accent shadow-sm hover:border-text-primary transition-colors group cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-text-primary leading-tight">{app.role}</h4>
                        <p className="text-xs text-text-secondary underline decoration-border-accent underline-offset-4">{app.company}</p>
                      </div>
                      <button className="p-1 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical size={14} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[10px] text-text-secondary opacity-60">
                        <MapPin size={12} />
                        <span>{app.location}</span>
                        {app.salary && (
                          <>
                            <span className="opacity-40">•</span>
                            <span>{app.salary}</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border-accent/50">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-secondary opacity-40">
                          <Clock size={10} />
                          <span>{new Date(app.date).toLocaleDateString()}</span>
                        </div>
                        <button className="text-[10px] uppercase tracking-widest font-bold text-text-primary opacity-40 hover:opacity-100 transition-opacity flex items-center gap-1">
                          Details <ExternalLink size={10} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              
              {filteredApps.filter(a => a.status === status).length === 0 && (
                <div className="h-24 flex items-center justify-center border border-dashed border-border-accent rounded-2xl">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-20">No items</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
