import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  Code, 
  LineChart, 
  Terminal, 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  ChevronDown, 
  Target, 
  TrendingUp, 
  Zap, 
  Search,
  Filter,
  Layers,
  Award,
  ExternalLink,
  LayoutDashboard,
  Calendar,
  Settings,
  Plus,
  Trash2,
  Clock,
  Briefcase,
  Cpu,
  Globe,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { roadmapData, resourceLibrary } from './data/roadmapData';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('curriculum'); // curriculum, library, milestones, schedule, todo, calendar
  const [activePhaseId, setActivePhaseId] = useState(roadmapData[0].id);
  const [expandedMonths, setExpandedMonths] = useState(new Set([1]));
  const [searchQuery, setSearchQuery] = useState('');
  
  // Persistence State
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('fineng_tasks');
    return saved ? JSON.parse(saved) : {};
  });

  const [customTasks, setCustomTasks] = useState(() => {
    const saved = localStorage.getItem('fineng_custom_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('fineng_notes');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('fineng_tasks', JSON.stringify(completedTasks));
  }, [completedTasks]);

  useEffect(() => {
    localStorage.setItem('fineng_custom_tasks', JSON.stringify(customTasks));
  }, [customTasks]);

  useEffect(() => {
    localStorage.setItem('fineng_notes', JSON.stringify(notes));
  }, [notes]);

  const toggleMonth = (id) => {
    const next = new Set(expandedMonths);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedMonths(next);
  };

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const addCustomTask = (text) => {
    if (!text.trim()) return;
    const newTask = {
      id: `custom-${Date.now()}`,
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setCustomTasks(prev => [newTask, ...prev]);
  };

  const toggleCustomTask = (id) => {
    setCustomTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteCustomTask = (id) => {
    setCustomTasks(prev => prev.filter(t => t.id !== id));
  };

  const activePhase = useMemo(() => 
    roadmapData.find(p => p.id === activePhaseId), [activePhaseId]
  );

  const calculateProgress = () => {
    let total = 0;
    let completed = 0;
    roadmapData.forEach(p => {
      p.months.forEach(m => {
        m.weeks.forEach(w => {
          if (w.days) {
            w.days.forEach(d => {
              total++;
              if (completedTasks[`${w.id}-${d.id}`]) completed++;
            });
          } else {
            w.tasks?.forEach((_, i) => {
              total++;
              if (completedTasks[`${w.id}-${i}`]) completed++;
            });
          }
        });
      });
    });
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const progress = calculateProgress();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-brand-primary/30">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 z-50 p-6 flex flex-col overflow-y-auto no-scrollbar">
        <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl shadow-brand-primary/20 border border-white/5 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
            <img src="/favicon.png" alt="Aurelian Logo" className="w-full h-full object-cover scale-110" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter text-white leading-none">AURELIAN</h1>
            <p className="text-[8px] font-black text-brand-primary tracking-[0.3em] uppercase mt-1">The FinEng Protocol</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <NavButton active={activeTab === 'curriculum'} onClick={() => setActiveTab('curriculum')} icon={<LayoutDashboard />} label="Curriculum" />
          <NavButton active={activeTab === 'todo'} onClick={() => setActiveTab('todo')} icon={<CheckCircle2 />} label="To-Do List" />
          <NavButton active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} icon={<Calendar />} label="Calendar" />
          <NavButton active={activeTab === 'library'} onClick={() => setActiveTab('library')} icon={<BookOpen />} label="Resources" />
          <NavButton active={activeTab === 'milestones'} onClick={() => setActiveTab('milestones')} icon={<Award />} label="Milestones" />
        </nav>

        <div className="mt-8 mb-6">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-2">Core Tooling & Math Track</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 group hover:border-brand-primary/50 transition-all cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                <LineChart size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white">Excel Mastery</p>
                <p className="text-[8px] text-slate-500 uppercase font-black tracking-tighter">Months 1-54</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 group hover:border-brand-primary/50 transition-all cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-white transition-all">
                <Zap size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white">Power BI Intelligence</p>
                <p className="text-[8px] text-slate-500 uppercase font-black tracking-tighter">Months 1-54</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 group hover:border-brand-primary/50 transition-all cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                <LayoutDashboard size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white">Math Mastery</p>
                <p className="text-[8px] text-slate-500 uppercase font-black tracking-tighter">Months 1-54</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-slate-400">Total Mastery</span>
              <span className="text-sm font-black text-brand-primary">{progress}%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="pl-64 min-h-screen">
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/50 px-8 py-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-white capitalize">{activeTab}</h2>
              <div className="h-4 w-px bg-slate-800" />
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-brand-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search topics, projects, resources..."
                  className="bg-slate-900/50 border border-slate-800 rounded-full py-1.5 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600" />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'curriculum' && (
              <motion.div 
                key="curriculum"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Phase Selection */}
                {/* Phase Tabs Navigation */}
                <div className="relative mb-12 p-1 bg-slate-900/50 rounded-2xl border border-slate-800/50 backdrop-blur-xl flex items-center overflow-x-auto no-scrollbar max-w-fit">
                  {roadmapData.map(phase => {
                    const isActive = activePhaseId === phase.id;
                    return (
                      <button 
                        key={phase.id}
                        onClick={() => setActivePhaseId(phase.id)}
                        className={cn(
                          "relative px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap z-10",
                          isActive ? "text-white" : "text-slate-500 hover:text-slate-300"
                        )}
                      >
                        {isActive && (
                          <motion.div 
                            layoutId="activePhaseTab"
                            className={cn("absolute inset-0 rounded-xl shadow-xl z-0", phase.color.split(' ')[0].replace('from-', 'bg-'))}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <span className={cn(
                            "w-5 h-5 rounded-md flex items-center justify-center text-[10px] border transition-colors",
                            isActive ? "bg-white/20 border-white/20" : "bg-slate-800 border-slate-700"
                          )}>
                            {phase.id}
                          </span>
                          {phase.title.split(':')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Phase Overview Header */}
                <div className={cn("p-8 rounded-3xl relative overflow-hidden border border-white/5 shadow-2xl", activePhase.color)}>
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Zap className="w-48 h-48" />
                  </div>
                  <div className="relative z-10">
                    <span className="px-3 py-1 rounded-full bg-black/20 text-[10px] font-black uppercase tracking-widest text-white/80 border border-white/10 mb-4 inline-block">
                      {activePhase.dur} • {activePhase.hpw || '20 hrs/week'}
                    </span>
                    <h3 className="text-4xl font-black text-white mb-4 tracking-tight">{activePhase.title}</h3>
                    <p className="text-white/80 max-w-2xl text-lg leading-relaxed">{activePhase.description}</p>
                    
                    {/* Phase Resources Quick Look */}
                    {activePhase.resources && (
                      <div className="mt-6 flex flex-wrap gap-4">
                        {activePhase.resources.map((res, i) => (
                          <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold text-white">
                            <BookOpen className="w-3 h-3" />
                            {res.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Months & Weeks Grid */}
                <div className="grid grid-cols-1 gap-6">
                  {activePhase.months.map(month => (
                    <div key={month.id} className="glass-card !p-0 overflow-hidden border-slate-800/50">
                      <button 
                        onClick={() => toggleMonth(month.id)}
                        className="w-full p-6 flex items-center justify-between group hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-xl font-black text-brand-primary border border-slate-700 group-hover:border-brand-primary/50 transition-colors">
                            {month.id}
                          </div>
                          <div className="text-left">
                            <h4 className="text-lg font-bold text-white mb-1">{month.title}</h4>
                            <p className="text-sm text-slate-400 font-medium">{month.focus}</p>
                          </div>
                        </div>
                        <div className={cn("transition-transform duration-300", expandedMonths.has(month.id) ? "rotate-180" : "")}>
                          <ChevronDown className="w-6 h-6 text-slate-500" />
                        </div>
                      </button>

                      {expandedMonths.has(month.id) && (
                        <div className="p-6 pt-0 border-t border-slate-800/50 bg-slate-900/20">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            {month.weeks.map(week => (
                              <WeekCard 
                                key={week.id} 
                                week={week} 
                                completedTasks={completedTasks}
                                toggleTask={toggleTask}
                              />
                            ))}
                            {month.project && (
                              <ProjectCard project={month.project} />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'todo' && (
              <motion.div 
                key="todo"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-black text-white">Active Tasks</h3>
                    <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold border border-brand-primary/20">
                      {Object.values(completedTasks).filter(Boolean).length} Completed
                    </span>
                  </div>

                  {/* Add Custom Task */}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add a custom task to your learning queue..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-all"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          addCustomTask(e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                    />
                    <button className="bg-brand-primary hover:bg-brand-primary/80 text-white p-3 rounded-xl transition-all shadow-lg shadow-brand-primary/20">
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Custom Tasks List */}
                  {customTasks.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest px-2">Custom Tasks</h4>
                      {customTasks.map(task => (
                        <div key={task.id} className="group flex items-center justify-between p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all">
                          <div className="flex items-center gap-4">
                            <button onClick={() => toggleCustomTask(task.id)}>
                              {task.completed ? <CheckCircle2 className="w-5 h-5 text-brand-primary" /> : <Circle className="w-5 h-5 text-slate-600" />}
                            </button>
                            <span className={cn("text-sm font-medium transition-all", task.completed ? "text-slate-500 line-through" : "text-slate-200")}>
                              {task.text}
                            </span>
                          </div>
                          <button onClick={() => deleteCustomTask(task.id)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-red-400 transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Roadmap Tasks List (Grouped by Phase) */}
                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest px-2">Curriculum Tasks</h4>
                    {roadmapData.map(phase => (
                      <div key={phase.id} className="space-y-2">
                        <div className="flex items-center gap-2 px-2 mb-3">
                          <div className={cn("w-2 h-2 rounded-full bg-gradient-to-r", phase.color)} />
                          <span className="text-xs font-bold text-slate-400">{phase.label}</span>
                        </div>
                        {phase.months.flatMap(m => m.weeks).map(week => (
                          week.tasks?.map((task, i) => (
                            <div key={`${week.id}-${i}`} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/30 border border-slate-800/50">
                              <button onClick={() => toggleTask(`${week.id}-${i}`)}>
                                {completedTasks[`${week.id}-${i}`] ? <CheckCircle2 className="w-5 h-5 text-brand-primary" /> : <Circle className="w-5 h-5 text-slate-700" />}
                              </button>
                              <div className="flex-1">
                                <span className={cn("text-sm font-medium block transition-all", completedTasks[`${week.id}-${i}`] ? "text-slate-500 line-through" : "text-slate-300")}>
                                  {task}
                                </span>
                                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{week.title}</span>
                              </div>
                            </div>
                          ))
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                  <div className="glass-card border-slate-800/50">
                    <h4 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-brand-primary" />
                      Statistics
                    </h4>
                    <div className="space-y-6">
                      <StatItem label="Tasks Completed" value={Object.values(completedTasks).filter(Boolean).length} />
                      <StatItem label="Active Roadmap" value={activePhase.label} />
                      <StatItem label="Consistency" value="12 Days" />
                    </div>
                  </div>

                  <div className="glass-card border-slate-800/50 bg-brand-primary/5 border-brand-primary/10">
                    <h4 className="text-sm font-black text-brand-primary mb-2 uppercase tracking-widest italic">Daily Goal</h4>
                    <p className="text-lg font-bold text-white leading-snug">Complete Month 1 Project & Link IS/BS/CF in Excel</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'calendar' && (
              <motion.div 
                key="calendar"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <h3 className="text-3xl font-black text-white">Project Roadmap</h3>
                    <div className="flex gap-2">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400">
                        <div className="w-2 h-2 rounded-full bg-brand-primary" /> Project Month
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
                      <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                    <button className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {roadmapData.flatMap(p => p.months).map(month => (
                    <div key={month.id} className={cn(
                      "p-6 rounded-2xl border transition-all duration-300",
                      month.project ? "bg-slate-900/80 border-brand-primary/30 shadow-lg shadow-brand-primary/5" : "bg-slate-900/30 border-slate-800"
                    )}>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Month {month.id}</span>
                        {month.project && <Target className="w-4 h-4 text-brand-primary animate-pulse" />}
                      </div>
                      <h4 className="text-md font-bold text-white mb-2 leading-tight">{month.title.split(':')[1] || month.title}</h4>
                      <div className="space-y-2 mb-4">
                        {month.weeks.map(w => (
                          <div key={w.id} className="flex items-center gap-2">
                            <div className={cn("w-1.5 h-1.5 rounded-full", completedTasks[`${w.id}-0`] ? "bg-brand-primary" : "bg-slate-700")} />
                            <span className="text-[10px] font-medium text-slate-400">{w.title}</span>
                          </div>
                        ))}
                      </div>
                      {month.project && (
                        <div className="pt-4 border-t border-slate-800">
                          <p className="text-[10px] font-black text-brand-primary uppercase tracking-tighter mb-1">Milestone Project</p>
                          <p className="text-xs font-bold text-slate-200 line-clamp-1">{month.project.title}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'library' && (
              <motion.div 
                key="library"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12 py-10"
              >
                {/* Source Guide */}
                <div className="max-w-6xl mx-auto px-4">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
                      <ExternalLink size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white tracking-tight">Authoritative Sources</h3>
                      <p className="text-slate-500 text-sm font-medium">Where to find the most recent research and technical documentation.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {resourceLibrary.articleSources?.map((source, i) => (
                      <a 
                        key={i} 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/50 hover:border-brand-primary/30 transition-all group"
                      >
                        <h4 className="font-bold text-white mb-1 flex items-center justify-between">
                          {source.name}
                          <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 text-brand-primary transition-all" />
                        </h4>
                        <p className="text-[10px] text-slate-500 leading-relaxed">{source.focus}</p>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="max-w-6xl mx-auto px-4 space-y-12">
                  {resourceLibrary.phases.map((phase) => (
                  <div key={phase.phaseId} className="space-y-6">
                    <div className="flex items-center gap-4">
                      <h3 className="text-2xl font-black text-white">{phase.title}</h3>
                      <div className="h-px flex-1 bg-slate-800" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {phase.general?.map((res) => (
                        <div key={res.id} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-brand-primary/30 transition-all group">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center">
                              <BookOpen className="w-4 h-4 text-brand-primary" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{res.type}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white group-hover:text-brand-primary transition-colors">{res.title}</h4>
                          {res.author && <p className="text-[10px] text-slate-500 mt-1">{res.author}</p>}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {phase.months?.map((month) => (
                        <div key={month.monthId} className="space-y-4">
                          <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            Month {month.monthId} Resources
                          </h5>
                          <div className="space-y-3">
                            {month.resources.map((res, i) => {
                              const [resExpanded, setResExpanded] = useState(false);
                              return (
                                <div 
                                  key={i} 
                                  onClick={() => setResExpanded(!resExpanded)}
                                  className="flex flex-col gap-1 p-3 rounded-xl hover:bg-slate-800/50 transition-all group cursor-pointer border border-transparent hover:border-slate-700/30"
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary transition-colors" />
                                      <span className={cn(
                                        "text-xs font-bold text-slate-300 group-hover:text-white transition-colors",
                                        !resExpanded && "truncate max-w-[200px] md:max-w-[400px]"
                                      )}>{res.title}</span>
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-tighter text-slate-600 group-hover:text-brand-primary transition-colors shrink-0 ml-4">{res.type}</span>
                                  </div>
                                  
                                  <motion.div
                                    initial={false}
                                    animate={{ height: resExpanded ? 'auto' : 0, opacity: resExpanded ? 1 : 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-2 pl-4.5 space-y-2">
                                      {res.chapters && (
                                        <div className="flex items-center gap-2">
                                          <span className="text-[9px] font-bold text-brand-primary/60 bg-brand-primary/5 px-1.5 py-0.5 rounded border border-brand-primary/10 uppercase tracking-widest">
                                            Focus: {res.chapters}
                                          </span>
                                        </div>
                                      )}
                                      {res.description && (
                                        <p className="text-[10px] leading-relaxed text-slate-400 mt-1 italic border-l-2 border-slate-800 pl-3 py-1">
                                          {res.description}
                                        </p>
                                      )}
                                      <div className="flex gap-2 mt-2">
                                        <button className="text-[9px] font-black uppercase tracking-widest text-brand-primary hover:underline">Access Resource</button>
                                        <button className="text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-white">Mark as Owned</button>
                                      </div>
                                    </div>
                                  </motion.div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

            {activeTab === 'milestones' && (
              <motion.div 
                key="milestones"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-4xl mx-auto space-y-12 py-10"
              >
                <div className="text-center space-y-4">
                  <h3 className="text-5xl font-black text-white tracking-tighter">Your Career Proof of Work</h3>
                  <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
                    Every phase ends with a production-grade project. These are not tutorials; they are the artefacts that prove your seniority.
                  </p>
                </div>

                <div className="relative space-y-24 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:bg-slate-800 before:-translate-x-1/2">
                  {roadmapData.map((phase, idx) => (
                    <div key={phase.id} className={cn(
                      "relative flex items-center justify-between gap-12",
                      idx % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    )}>
                      <div className="w-1/2 space-y-6">
                        <div className={cn(
                          "p-8 rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl hover:border-brand-primary/30 transition-all",
                          idx % 2 === 0 ? "text-right" : "text-left"
                        )}>
                          <span className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4 block italic">Phase {phase.id} Flagship</span>
                          <h4 className="text-2xl font-black text-white mb-4 leading-tight">
                            {phase.months.find(m => m.project)?.project.title || "Capstone Project"}
                          </h4>
                          <div className={cn("flex flex-wrap gap-2 mb-6", idx % 2 === 0 ? "justify-end" : "justify-start")}>
                            {phase.months.find(m => m.project)?.project.steps.slice(0, 3).map((s, i) => (
                              <span key={i} className="px-3 py-1 rounded-lg bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">
                                {s.split(':')[0]}
                              </span>
                            ))}
                          </div>
                          <button className="px-6 py-2 rounded-full bg-white text-slate-900 font-bold text-sm hover:bg-brand-primary hover:text-white transition-all shadow-xl shadow-white/5">
                            View Submission Guide
                          </button>
                        </div>
                      </div>

                      <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 border-4 border-slate-800 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <Award className="w-6 h-6 text-brand-primary" />
                      </div>

                      <div className="w-1/2" />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm group",
        active 
          ? "bg-brand-primary/10 text-brand-primary shadow-inner" 
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      )}
    >
      <span className={cn("transition-colors", active ? "text-brand-primary" : "text-slate-500 group-hover:text-slate-300")}>
        {React.cloneElement(icon, { size: 18 })}
      </span>
      {label}
    </button>
  );
}

function WeekCard({ week, completedTasks, toggleTask }) {
  const [expandedTasks, setExpandedTasks] = useState(new Set());
  
  const toggleExpand = (e, taskId) => {
    e.stopPropagation();
    const next = new Set(expandedTasks);
    if (next.has(taskId)) next.delete(taskId);
    else next.add(taskId);
    setExpandedTasks(next);
  };

  const weekProgress = week.days 
    ? week.days.reduce((acc, d) => acc + (completedTasks[`${week.id}-${d.id}`] ? 1 : 0), 0)
    : (week.tasks?.reduce((acc, _, i) => acc + (completedTasks[`${week.id}-${i}`] ? 1 : 0), 0) || 0);
    
  const totalTasks = week.days ? week.days.length : (week.tasks?.length || 0);
  const isCompleted = totalTasks > 0 && weekProgress === totalTasks;

  return (
    <div className={cn(
      "p-5 rounded-2xl border transition-all group bg-slate-900/40",
      isCompleted ? "border-brand-primary/30" : "border-slate-800/50 hover:border-slate-700"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h5 className="font-bold text-white mb-1 flex items-center gap-2">
            {week.title}
            {isCompleted && <CheckCircle2 className="w-4 h-4 text-brand-primary" />}
          </h5>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              {weekProgress}/{totalTasks} Tasks
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {week.days ? (
          week.days.map((day) => {
            const taskId = `${week.id}-${day.id}`;
            const isExpanded = expandedTasks.has(taskId);
            return (
              <div key={day.id} className="group/task relative">
                <button 
                  onClick={() => toggleTask(taskId)}
                  className="w-full flex items-start gap-3 p-2.5 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-transparent hover:border-slate-700/50 transition-all text-left"
                >
                  {completedTasks[taskId] ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-primary mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-slate-600 mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">Day {day.id % 7 || 7}</span>
                      {day.task.length > 40 && (
                        <button 
                          onClick={(e) => toggleExpand(e, taskId)}
                          className="text-[9px] font-bold text-brand-primary/60 hover:text-brand-primary transition-colors"
                        >
                          {isExpanded ? 'Collapse' : 'Expand'}
                        </button>
                      )}
                    </div>
                    <p className={cn(
                      "text-[11px] font-medium leading-tight transition-all",
                      completedTasks[taskId] ? "text-slate-500 line-through" : "text-slate-300",
                      !isExpanded && "truncate"
                    )}>
                      {day.task}
                    </p>
                  </div>
                </button>
              </div>
            );
          })
        ) : (
          week.tasks?.map((task, i) => {
            const taskId = `${week.id}-${i}`;
            const isExpanded = expandedTasks.has(taskId);
            return (
              <button 
                key={i}
                onClick={() => toggleTask(taskId)}
                className="w-full flex items-start gap-3 p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-transparent hover:border-slate-700/50 transition-all text-left"
              >
                {completedTasks[taskId] ? (
                  <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-xs font-medium leading-tight transition-all",
                    completedTasks[taskId] ? "text-slate-500 line-through" : "text-slate-300",
                    !isExpanded && "truncate"
                  )}>
                    {task}
                  </p>
                  {task.length > 40 && (
                    <span 
                      onClick={(e) => toggleExpand(e, taskId)}
                      className="text-[9px] font-bold text-brand-primary/60 mt-1 inline-block"
                    >
                      {isExpanded ? 'Show Less' : 'Show More'}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="md:col-span-2 p-6 rounded-3xl bg-slate-900/80 border-2 border-brand-primary/20 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
        <Target className="w-32 h-32 text-brand-primary" />
      </div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest border border-brand-primary/20 mb-3 inline-block italic">
            Monthly Milestone
          </span>
          <h4 className="text-2xl font-black text-white tracking-tight">{project.title}</h4>
          <p className="text-slate-400 text-sm font-medium mt-1">{project.sub}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {project.steps.map((step, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
            <div className="w-5 h-5 rounded-lg bg-brand-primary/10 flex items-center justify-center text-[10px] font-black text-brand-primary shrink-0">
              {i + 1}
            </div>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-3">
        <button className="flex-1 px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-primary/90 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20">
          Build Guide <ExternalLink className="w-4 h-4" />
        </button>
        <button className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm transition-all flex items-center gap-2 border border-slate-700">
          View Repository <Terminal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function StatItem({ label, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{label}</span>
      <span className="text-sm font-black text-white">{value}</span>
    </div>
  );
}
