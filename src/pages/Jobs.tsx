import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import { Search, MapPin, Building2, ExternalLink, Zap, CheckCircle, Loader2, SlidersHorizontal, Filter } from 'lucide-react';
import { useState, useMemo } from 'react';
import { cn } from '../lib/utils';

export default function Jobs({ user }: { user: User }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [applying, setApplying] = useState<string | null>(null);
  const [applied, setApplied] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter States
  const [experience, setExperience] = useState('All');
  const [industry, setIndustry] = useState('All');
  const [minSalary, setMinSalary] = useState(0);

  const jobs = useMemo(() => [
    { id: '1', title: 'Senior Frontend Engineer', company: 'Google', location: 'London (Remote)', salary: '£120k - £160k', salaryNum: 120000, type: 'Full-time', experience: 'Senior', industry: 'Tech' },
    { id: '2', title: 'Staff Software Architect', company: 'Stripe', location: 'Dublin', salary: '€140k+', salaryNum: 140000, type: 'Full-time', experience: 'Staff', industry: 'Finance' },
    { id: '3', title: 'Product Developer', company: 'Airbnb', location: 'San Francisco', salary: '$180k - $220k', salaryNum: 180000, type: 'Contract', experience: 'Mid', industry: 'Tech' },
    { id: '4', title: 'AI Automation Lead', company: 'Anthropic', location: 'Remote', salary: '$200k+', salaryNum: 200000, type: 'Full-time', experience: 'Senior', industry: 'AI' },
    { id: '5', title: 'Junior Backend Developer', company: 'Vercel', location: 'Remote', salary: '$90k - $110k', salaryNum: 90000, type: 'Full-time', experience: 'Entry', industry: 'Tech' },
    { id: '6', title: 'Fullstack Engineer', company: 'Monzo', location: 'London', salary: '£80k - £110k', salaryNum: 80000, type: 'Full-time', experience: 'Mid', industry: 'Finance' },
  ], []);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesExperience = experience === 'All' || job.experience === experience;
      const matchesIndustry = industry === 'All' || job.industry === industry;
      const matchesSalary = job.salaryNum >= minSalary;

      return matchesSearch && matchesExperience && matchesIndustry && matchesSalary;
    });
  }, [searchTerm, experience, industry, minSalary, jobs]);

  const handleApply = async (jobId: string) => {
    setApplying(jobId);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setApplying(null);
    setApplied(prev => [...prev, jobId]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <header className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-serif italic text-text-primary mb-2 font-medium">Job Board</h1>
            <p className="text-text-secondary opacity-70">Find and auto-apply to roles tailored for your profile.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary opacity-40" />
              <input
                type="text"
                placeholder="Search roles, companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-bg-secondary border border-border-accent rounded-2xl focus:outline-none focus:border-text-primary transition-colors shadow-sm text-text-primary"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "p-4 rounded-2xl border transition-all shadow-sm flex items-center gap-2",
                showFilters ? "bg-text-primary text-bg-primary border-text-primary" : "bg-bg-secondary text-text-secondary border-border-accent hover:border-text-primary"
              )}
            >
              <SlidersHorizontal size={20} />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-widest">Filters</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-bg-secondary rounded-3xl border border-border-accent p-6 shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Experience Filter */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                    <Zap size={12} /> Experience Level
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Entry', 'Mid', 'Senior', 'Staff'].map(level => (
                      <button
                        key={level}
                        onClick={() => setExperience(level)}
                        className={cn(
                          "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all",
                          experience === level ? "bg-text-primary text-bg-primary" : "bg-bg-primary text-text-secondary hover:bg-border-accent"
                        )}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Industry Filter */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                    <Building2 size={12} /> Industry
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Tech', 'Finance', 'AI'].map(ind => (
                      <button
                        key={ind}
                        onClick={() => setIndustry(ind)}
                        className={cn(
                          "px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all",
                          industry === ind ? "bg-text-primary text-bg-primary" : "bg-bg-primary text-text-secondary hover:bg-border-accent"
                        )}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Salary Filter */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                    <Filter size={12} /> Min. Annual Salary
                  </label>
                  <div className="space-y-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="250000" 
                      step="10000"
                      value={minSalary}
                      onChange={(e) => setMinSalary(Number(e.target.value))}
                      className="w-full accent-text-primary"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-text-secondary">
                      <span>$0</span>
                      <span className="text-text-primary font-bold">${(minSalary / 1000).toLocaleString()}k+</span>
                      <span>$250k+</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-bg-secondary rounded-3xl border border-border-accent p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8 group hover:border-text-primary transition-colors"
            >
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-bg-primary rounded-2xl flex items-center justify-center shrink-0">
                    <Building2 size={24} className="text-text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">{job.title}</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-text-secondary underline decoration-border-accent underline-offset-4 font-medium">{job.company}</p>
                      <span className="text-[10px] text-gray-300">•</span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary opacity-50">{job.industry}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Zap size={16} />
                    <span className="font-mono">{job.salary}</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-bg-primary rounded-full text-[10px] font-bold uppercase tracking-widest text-text-secondary">
                      {job.type}
                    </div>
                    <div className="px-3 py-1 bg-text-primary rounded-full text-[10px] font-bold uppercase tracking-widest text-bg-primary">
                      {job.experience}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-4 bg-bg-primary rounded-2xl text-text-secondary hover:bg-border-accent transition-colors">
                  <ExternalLink size={20} />
                </button>
                <button
                  disabled={applying === job.id || applied.includes(job.id)}
                  onClick={() => handleApply(job.id)}
                  className={cn(
                    "flex-1 lg:flex-none flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all",
                    applied.includes(job.id) 
                      ? "bg-green-100/20 text-green-600 border border-green-600/20"
                      : "bg-text-primary text-bg-primary hover:opacity-90 shadow-lg shadow-black/10"
                  )}
                >
                  {applying === job.id ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Auto-Applying...</span>
                    </>
                  ) : applied.includes(job.id) ? (
                    <>
                      <CheckCircle size={16} />
                      <span>Applied Successfully</span>
                    </>
                  ) : (
                    <>
                      <Zap size={16} className="fill-current" />
                      <span>Auto Apply</span>
                    </>
                  )
                  }
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-center space-y-4 bg-bg-secondary/50 rounded-3xl border border-dashed border-border-accent">
            <Search size={48} className="text-text-secondary opacity-20" />
            <div>
              <p className="text-xl font-serif italic text-text-primary">No jobs found</p>
              <p className="text-sm text-text-secondary opacity-60">Try adjusting your filters or search terms.</p>
            </div>
            <button 
              onClick={() => {
                setSearchTerm('');
                setExperience('All');
                setIndustry('All');
                setMinSalary(0);
              }}
              className="text-xs font-bold uppercase tracking-widest text-text-primary underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

