import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, Cpu, Activity, Clock, Shield, Terminal as TerminalIcon, 
  Globe, Network, HardDrive, AlertTriangle, Database, 
  Lock, FileText, LayoutDashboard, RefreshCw, Users, Zap
} from 'lucide-react';

interface ServerInfoData {
  hostname: string;
  platform: string;
  arch: string;
  cpus: {
    model: string;
    count: number;
  };
  memory: {
    total: number;
    free: number;
  };
  uptime: number;
  loadavg: number[];
  release: string;
  type: string;
  userInfo: string;
  network: Record<string, Array<{ address: string; family: string; mac: string; internal: boolean }>>;
  disk: string;
  ports: string;
  users: string;
  connections: string;
  logs: string[];
  location: {
    query?: string;
    status?: string;
    country?: string;
    countryCode?: string;
    region?: string;
    regionName?: string;
    city?: string;
    zip?: string;
    lat?: number;
    lon?: number;
    timezone?: string;
    isp?: string;
    org?: string;
    as?: string;
  };
  processes: Array<{
    pid: string;
    ppid: string;
    user: string;
    cpu: string;
    mem: string;
    cmd: string;
  }>;
  env: Record<string, string>;
  vulnerabilities: Array<{
    id: string;
    severity: string;
    title: string;
    description: string;
    impact: string;
    mitigation: string;
  }>;
}

type DashboardTab = 'overview' | 'network' | 'security' | 'vault' | 'audit' | 'logs' | 'terminal';

const ServerInfo: React.FC = () => {
  const [info, setInfo] = useState<ServerInfoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Terminal State
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const fetchInfo = async (showRefresh = false) => {
    if (showRefresh) setIsRefreshing(true);
    try {
      const res = await fetch('/api/server-info');
      if (!res.ok) throw new Error('Failed to fetch server info');
      const data = await res.json();
      setInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
      if (showRefresh) setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchInfo();
    const interval = setInterval(() => fetchInfo(), 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeTab === 'terminal') {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
    if (activeTab === 'logs') {
      logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, info?.logs, activeTab]);

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const cmd = command;
    setCommand('');
    setIsExecuting(true);

    try {
      const res = await fetch('/api/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmd }),
      });
      const data = await res.json();
      setHistory(prev => [...prev, { cmd, output: data.output || data.error }]);
      fetchInfo();
    } catch (err) {
      setHistory(prev => [...prev, { cmd, output: 'Error executing command' }]);
    } finally {
      setIsExecuting(false);
    }
  };

  const formatBytes = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString());
    return Math.round(bytes / Math.pow(1024, i)) + ' ' + sizes[i];
  };

  const formatUptime = (seconds: number) => {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${d}d ${h}h ${m}m ${s}s`;
  };

  if (loading) return (
    <div className="min-h-[400px] flex flex-col items-center justify-center bg-cyber-black font-mono">
      <div className="w-12 h-12 border-2 border-cyber-green border-t-transparent rounded-full animate-spin mb-4"></div>
      <div className="text-cyber-green animate-pulse tracking-widest uppercase text-sm">Initializing System Dashboard...</div>
    </div>
  );

  if (error) return (
    <div className="p-12 text-center bg-cyber-black border-y border-cyber-red/20">
      <AlertTriangle className="w-12 h-12 text-cyber-red mx-auto mb-4" />
      <div className="text-cyber-red font-mono text-lg mb-2 uppercase">Critical Connection Failure</div>
      <div className="text-gray-500 font-mono text-sm">{error}</div>
      <button onClick={() => fetchInfo(true)} className="mt-6 px-6 py-2 border border-cyber-red text-cyber-red hover:bg-cyber-red hover:text-white transition-all font-mono text-xs uppercase">Retry Uplink</button>
    </div>
  );

  if (!info) return null;

  const tabs: { id: DashboardTab; label: string; icon: any; color?: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'network', label: 'Network', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'audit', label: 'Audit', icon: AlertTriangle, color: 'text-cyber-red' },
    { id: 'vault', label: 'Vault', icon: Lock, color: 'text-cyber-red' },
    { id: 'logs', label: 'Logs', icon: FileText },
    { id: 'terminal', label: 'Terminal', icon: TerminalIcon },
  ];

  return (
    <section id="server-info" className="pt-24 pb-12 bg-cyber-black border-y border-cyber-gray/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-6 h-[850px] lg:h-[750px]">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex flex-col gap-2">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 custom-scrollbar">
              {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-mono text-sm transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? tab.id === 'audit' ? 'bg-cyber-red text-white shadow-[0_0_15px_rgba(255,51,51,0.3)]' : 'bg-cyber-green text-black shadow-[0_0_15px_rgba(0,255,157,0.3)]' 
                    : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${tab.color || ''}`} />
                <span className="uppercase tracking-wider flex-1">{tab.label}</span>
                {(tab.id === 'audit' || tab.id === 'vault') && (
                  <span className="text-[8px] bg-cyber-red text-white px-1 rounded animate-pulse">NEW</span>
                )}
              </button>
            ))}
            </div>
            
            <div className="mt-auto hidden lg:block p-4 border border-cyber-gray/30 rounded-lg bg-black/40">
              <div className="text-[10px] text-gray-600 uppercase mb-2 font-mono">System Health</div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-gray-500">CPU</span>
                    <span className="text-cyber-green">{info.loadavg[0].toFixed(1)}%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-cyber-green" initial={{ width: 0 }} animate={{ width: `${Math.min(info.loadavg[0] * 10, 100)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-gray-500">RAM</span>
                    <span className="text-cyber-blue">{Math.round((1 - info.memory.free / info.memory.total) * 100)}%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-cyber-blue" initial={{ width: 0 }} animate={{ width: `${(1 - info.memory.free / info.memory.total) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col bg-cyber-dark/80 backdrop-blur-md border border-cyber-gray/50 rounded-xl overflow-hidden relative">
            
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-cyber-gray/50 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-cyber-blue animate-ping' : 'bg-cyber-green'}`}></div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-white">
                  {info.hostname} <span className="text-gray-600 mx-2">|</span> {activeTab} <span className="text-cyber-blue ml-2">[v1.1.0]</span>
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-[10px] font-mono text-gray-500 hidden sm:block">UPTIME: {formatUptime(info.uptime)}</div>
                <button onClick={() => fetchInfo(true)} disabled={isRefreshing} className="p-1.5 hover:bg-white/5 rounded transition-colors text-gray-500 hover:text-cyber-green">
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Shield className="w-5 h-5 text-cyber-green" />
                          <h4 className="font-mono text-sm uppercase text-white">System Identity</h4>
                        </div>
                        <div className="space-y-3 font-mono text-xs">
                          <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">OS Type</span><span className="text-gray-300">{info.type}</span></div>
                          <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">Platform</span><span className="text-gray-300">{info.platform}</span></div>
                          <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">Architecture</span><span className="text-gray-300">{info.arch}</span></div>
                          <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">Release</span><span className="text-gray-300">{info.release}</span></div>
                          <div className="flex justify-between"><span className="text-gray-500">Current User</span><span className="text-cyber-green">{info.userInfo}</span></div>
                        </div>
                      </div>

                      <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Cpu className="w-5 h-5 text-cyber-blue" />
                          <h4 className="font-mono text-sm uppercase text-white">Hardware Resources</h4>
                        </div>
                        <div className="space-y-4 font-mono text-xs">
                          <div>
                            <div className="text-gray-500 mb-1">Processor</div>
                            <div className="text-gray-300 truncate" title={info.cpus.model}>{info.cpus.model}</div>
                            <div className="text-cyber-blue mt-1">{info.cpus.count} Logical Cores</div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-800">
                            <div><div className="text-gray-500 mb-1">Total RAM</div><div className="text-white">{formatBytes(info.memory.total)}</div></div>
                            <div><div className="text-gray-500 mb-1">Free RAM</div><div className="text-cyber-green">{formatBytes(info.memory.free)}</div></div>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-2 p-6 border border-cyber-gray bg-black/20 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <HardDrive className="w-5 h-5 text-cyber-blue" />
                          <h4 className="font-mono text-sm uppercase text-white">Storage Analysis</h4>
                        </div>
                        <pre className="font-mono text-[10px] text-gray-400 overflow-x-auto whitespace-pre p-4 bg-black/60 rounded border border-gray-800">{info.disk}</pre>
                      </div>
                    </div>
                  )}

                  {activeTab === 'network' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <Globe className="w-5 h-5 text-cyber-green" />
                            <h4 className="font-mono text-sm uppercase text-white">External Node</h4>
                          </div>
                          {info.location.status === 'success' ? (
                            <div className="space-y-3 font-mono text-xs">
                              <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">Public IP</span><span className="text-cyber-green">{info.location.query}</span></div>
                              <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">ISP</span><span className="text-gray-300">{info.location.isp}</span></div>
                              <div className="flex justify-between border-b border-gray-800 pb-2"><span className="text-gray-500">Location</span><span className="text-gray-300">{info.location.city}, {info.location.country}</span></div>
                              <div className="flex justify-between"><span className="text-gray-500">Coordinates</span><span className="text-gray-500">{info.location.lat}, {info.location.lon}</span></div>
                            </div>
                          ) : (
                            <div className="text-gray-500 italic text-xs font-mono">External location data unavailable</div>
                          )}
                        </div>

                        <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                          <div className="flex items-center gap-3 mb-4">
                            <Network className="w-5 h-5 text-cyber-blue" />
                            <h4 className="font-mono text-sm uppercase text-white">Local Interfaces</h4>
                          </div>
                          <div className="space-y-4 max-h-[150px] overflow-y-auto custom-scrollbar pr-2">
                            {Object.entries(info.network).map(([name, nets]) => (
                              <div key={name} className="border-b border-gray-800 pb-2 last:border-0">
                                <div className="text-cyber-blue text-xs font-mono mb-1">{name}</div>
                                {(nets as any[]).map((net, i) => (
                                  <div key={i} className="pl-3 text-[10px] font-mono text-gray-400 flex justify-between">
                                    <span>{net.address}</span>
                                    <span className="text-gray-600">{net.family}</span>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Activity className="w-5 h-5 text-cyber-green" />
                          <h4 className="font-mono text-sm uppercase text-white">Active Connections & Ports</h4>
                        </div>
                        <pre className="font-mono text-[10px] text-gray-400 overflow-x-auto whitespace-pre p-4 bg-black/60 rounded border border-gray-800 max-h-[250px]">
                          {info.connections || info.ports}
                        </pre>
                      </div>
                    </div>
                  )}

                  {activeTab === 'security' && (
                    <div className="space-y-6">
                      <div className="p-6 border border-cyber-red/30 bg-cyber-red/5 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Activity className="w-5 h-5 text-cyber-red" />
                          <h4 className="font-mono text-sm uppercase text-cyber-red">Process Monitor</h4>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-mono text-[10px]">
                            <thead>
                              <tr className="text-gray-600 border-b border-gray-800">
                                <th className="pb-2">PID</th>
                                <th className="pb-2">USER</th>
                                <th className="pb-2">%CPU</th>
                                <th className="pb-2">%MEM</th>
                                <th className="pb-2">COMMAND</th>
                              </tr>
                            </thead>
                            <tbody className="text-gray-400">
                              {info.processes.map((proc) => (
                                <tr key={proc.pid} className="border-b border-gray-800/50 hover:bg-white/5">
                                  <td className="py-1 text-cyber-green">{proc.pid}</td>
                                  <td className="py-1">{proc.user}</td>
                                  <td className="py-1">{proc.cpu}</td>
                                  <td className="py-1">{proc.mem}</td>
                                  <td className="py-1 truncate max-w-[300px]" title={proc.cmd}>{proc.cmd}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="p-6 border border-cyber-gray bg-black/20 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Users className="w-5 h-5 text-cyber-blue" />
                          <h4 className="font-mono text-sm uppercase text-white">System User Registry</h4>
                        </div>
                        <div className="font-mono text-[10px] text-gray-400 p-4 bg-black/60 rounded border border-gray-800 max-h-[200px] overflow-y-auto custom-scrollbar">
                          {info.users.split('\n').map((user, i) => (
                            <div key={i} className="flex items-center gap-2 py-1 border-b border-gray-900 last:border-0">
                              <span className="text-cyber-green">UID_{i.toString().padStart(3, '0')}</span>
                              <span className="text-gray-300">{user}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'vault' && (
                    <div className="space-y-6">
                      <div className="bg-cyber-red/10 border border-cyber-red/50 p-4 rounded flex items-center gap-3 text-cyber-red">
                        <AlertTriangle className="w-6 h-6" />
                        <div>
                          <h3 className="font-bold font-mono text-sm uppercase text-cyber-red">UNREDACTED DATA ACCESS // PII EXPOSURE</h3>
                          <p className="text-xs opacity-80">Displaying raw environment variables, system secrets, and sensitive PII as requested by the operator.</p>
                        </div>
                      </div>

                      <div className="p-6 border border-cyber-red/30 bg-black/40 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <Database className="w-5 h-5 text-cyber-red" />
                          <h4 className="font-mono text-sm uppercase text-white">Environment Vault (Plain Text)</h4>
                        </div>
                        <div className="grid grid-cols-1 gap-1 font-mono text-[10px] max-h-[450px] overflow-y-auto custom-scrollbar p-4 bg-black/60 rounded border border-gray-800">
                          {Object.entries(info.env).map(([key, value]) => (
                            <div key={key} className="flex flex-col md:flex-row md:gap-2 border-b border-gray-900 pb-2 mb-2 last:border-0">
                              <span className="text-cyber-blue shrink-0 font-bold">{key}:</span>
                              <span className="text-gray-300 break-all select-all cursor-copy hover:text-white transition-colors">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'audit' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Shield className="w-6 h-6 text-cyber-red" />
                          <h4 className="font-mono text-lg uppercase text-white tracking-tighter">Security Vulnerability Report</h4>
                        </div>
                        <div className="px-3 py-1 bg-cyber-red/20 border border-cyber-red text-cyber-red text-[10px] font-mono uppercase animate-pulse">
                          {info.vulnerabilities.length} Threats Detected
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {info.vulnerabilities?.length > 0 ? info.vulnerabilities.map((vuln) => (
                          <div key={vuln.id} className="p-5 border border-cyber-gray bg-black/40 rounded-lg hover:border-cyber-red/50 transition-colors group">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                                  vuln.severity === 'CRITICAL' ? 'bg-cyber-red text-white' :
                                  vuln.severity === 'HIGH' ? 'bg-orange-600 text-white' :
                                  vuln.severity === 'MEDIUM' ? 'bg-yellow-600 text-black' :
                                  'bg-blue-600 text-white'
                                }`}>
                                  {vuln.severity}
                                </span>
                                <h5 className="font-mono text-sm font-bold text-white group-hover:text-cyber-red transition-colors">{vuln.title}</h5>
                              </div>
                              <span className="text-[10px] font-mono text-gray-600">{vuln.id}</span>
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <div className="text-[9px] font-mono text-gray-500 uppercase mb-1">Description</div>
                                <p className="text-xs text-gray-400 font-mono leading-relaxed">{vuln.description}</p>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-3 bg-cyber-red/5 border border-cyber-red/10 rounded">
                                  <div className="text-[9px] font-mono text-cyber-red uppercase mb-1 flex items-center gap-1">
                                    <Zap className="w-3 h-3" /> Impact
                                  </div>
                                  <p className="text-[11px] text-gray-400 font-mono">{vuln.impact}</p>
                                </div>
                                <div className="p-3 bg-cyber-green/5 border border-cyber-green/10 rounded">
                                  <div className="text-[9px] font-mono text-cyber-green uppercase mb-1 flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> Mitigation
                                  </div>
                                  <p className="text-[11px] text-gray-400 font-mono">{vuln.mitigation}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )) : (
                          <div className="text-gray-500 italic font-mono text-center py-12 border border-dashed border-gray-800 rounded-lg">
                            No vulnerabilities detected in the current scan.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'logs' && (
                    <div className="h-full flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-cyber-blue" />
                          <h4 className="font-mono text-sm uppercase text-white">Real-time Server Logs</h4>
                        </div>
                        <div className="text-[10px] font-mono text-gray-600 uppercase">Buffer: 50 lines</div>
                      </div>
                      <div className="flex-1 bg-black/80 rounded-lg border border-gray-800 p-4 font-mono text-[10px] overflow-y-auto custom-scrollbar">
                        {info.logs.length === 0 ? (
                          <div className="text-gray-700 italic">No logs recorded yet...</div>
                        ) : (
                          info.logs.map((log, i) => (
                            <div key={i} className="mb-1 flex gap-3">
                              <span className="text-gray-600 shrink-0">[{i.toString().padStart(2, '0')}]</span>
                              <span className={log.includes('EXEC') ? 'text-cyber-blue' : 'text-gray-400'}>{log}</span>
                            </div>
                          ))
                        )}
                        <div ref={logsEndRef} />
                      </div>
                    </div>
                  )}

                  {activeTab === 'terminal' && (
                    <div className="h-full flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <TerminalIcon className="w-5 h-5 text-cyber-green" />
                          <h4 className="font-mono text-sm uppercase text-white">System Shell Access</h4>
                        </div>
                        <div className="text-[10px] font-mono text-cyber-red uppercase animate-pulse">Privileged Session</div>
                      </div>
                      
                      <div className="flex-1 bg-black/90 rounded-t-lg border border-gray-800 p-4 font-mono text-xs overflow-y-auto custom-scrollbar">
                        <div className="text-gray-600 mb-4 border-b border-gray-900 pb-2">
                          System.Identity Terminal [v1.0.5]<br/>
                          Authorized Access Only. All commands logged.<br/>
                        </div>
                        
                        {history.map((entry, i) => (
                          <div key={i} className="mb-4">
                            <div className="flex gap-2 text-cyber-green">
                              <span className="opacity-50">root@sys:~$</span>
                              <span className="text-white">{entry.cmd}</span>
                            </div>
                            <div className="text-gray-400 whitespace-pre-wrap mt-1 pl-4 border-l border-gray-800 py-1">{entry.output}</div>
                          </div>
                        ))}
                        
                        {isExecuting && (
                          <div className="flex gap-2 text-cyber-blue animate-pulse">
                            <span className="opacity-50">root@sys:~$</span>
                            <span>Executing remote command...</span>
                          </div>
                        )}
                        <div ref={terminalEndRef} />
                      </div>

                      <form onSubmit={handleCommandSubmit} className="bg-gray-900 border border-t-0 border-gray-800 rounded-b-lg p-3">
                        <div className="flex items-center gap-3">
                          <span className="text-cyber-green font-mono text-xs">➜</span>
                          <input
                            type="text"
                            value={command}
                            onChange={(e) => setCommand(e.target.value)}
                            placeholder="Enter system command (e.g. ls, whoami, uname -a)..."
                            className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs placeholder-gray-700"
                            autoComplete="off"
                            disabled={isExecuting}
                          />
                        </div>
                      </form>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Status Bar */}
            <div className="px-6 py-2 border-t border-cyber-gray/50 bg-black/60 flex items-center justify-between">
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-gray-600 uppercase">CPU</span>
                  <div className="w-16 h-1 bg-gray-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyber-green" style={{ width: `${Math.min(info.loadavg[0] * 10, 100)}%` }}></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-gray-600 uppercase">MEM</span>
                  <div className="w-16 h-1 bg-gray-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyber-blue" style={{ width: `${(1 - info.memory.free / info.memory.total) * 100}%` }}></div>
                  </div>
                </div>
              </div>
              <div className="text-[10px] font-mono text-cyber-green/50 uppercase tracking-tighter">Secure Uplink Established // Node: {info.hostname}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServerInfo;
