"use client";

import { useState, useMemo, useEffect } from "react";
import { approveUser, rejectUser, unrejectUser, deleteUser } from "../../actions/admin";
import { 
  CheckCircle, XCircle, Users, Shield, RotateCcw, Trash2, Eye, X, 
  Search, Filter, ChevronDown, ChevronUp, MoreVertical, BarChart3,
  Clock, Mail, Briefcase, Calendar, TrendingUp, AlertCircle,
  CheckSquare, Square, ArrowUpDown, UserCheck, UserX, Activity
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";

interface User {
  clerk_id: string;
  alias: string;
  email: string;
  occupation: string;
  age: number;
  activity_hours: string;
  status: string;
  tier: string;
  bio_goal: string;
  bio_toxic: string;
  bio_value: string;
  rejection_reason?: string;
  created_at: string;
  name_prefix?: string;
  name_middle?: string;
  name_suffix?: string;
  respect_points?: number;
  belief_system?: string;
  motivation?: string;
  contribution?: string;
  self_intro?: string;
  will_emotion?: string;
  faith_defense?: string;
  expertise?: string;
  reading_habit?: string;
  daily_activity_hours?: string;
  full_name?: string;
  birth_date?: string;
}

interface MonitorClientProps {
  allUsers: User[];
  pending: User[];
  active: User[];
  rejected: User[];
}

type TabType = "pending" | "active" | "rejected" | "all";
type SortField = "created_at" | "alias" | "age" | "status";
type SortOrder = "asc" | "desc";

export default function MonitorClient({ allUsers, pending, active, rejected }: MonitorClientProps) {
  // State
  const [activeTab, setActiveTab] = useState<TabType>("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectionModal, setShowRejectionModal] = useState<string | null>(null);
  const [recentActivity, setRecentActivity] = useState<{action: string, user: string, time: string}[]>([]);
  const [showActivityLog, setShowActivityLog] = useState(false);

  // Stats
  const stats = useMemo(() => ({
    total: allUsers.length,
    pending: pending.length,
    active: active.length,
    rejected: rejected.length,
    avgAge: Math.round(allUsers.reduce((acc, u) => acc + (u.age || 0), 0) / (allUsers.length || 1)),
    todayNew: allUsers.filter(u => {
      const created = new Date(u.created_at);
      const today = new Date();
      return created.toDateString() === today.toDateString();
    }).length,
  }), [allUsers, pending, active, rejected]);

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let users = activeTab === "all" ? allUsers : 
                activeTab === "pending" ? pending :
                activeTab === "active" ? active : rejected;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      users = users.filter(u => 
        u.alias?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query) ||
        u.occupation?.toLowerCase().includes(query) ||
        u.full_name?.toLowerCase().includes(query)
      );
    }

    // Sort
    users = [...users].sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];
      
      if (sortField === "created_at") {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      
      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return users;
  }, [activeTab, allUsers, pending, active, rejected, searchQuery, sortField, sortOrder]);

  // Actions
  const addActivity = (action: string, userAlias: string) => {
    setRecentActivity(prev => [{
      action,
      user: userAlias,
      time: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 9)]);
  };

  const handleApprove = async (clerkId: string, alias: string) => {
    await approveUser(clerkId);
    addActivity("Approved", alias);
    window.location.reload();
  };

  const handleReject = async (clerkId: string, alias: string, reason: string) => {
    const formData = new FormData();
    formData.append("reason", reason);
    await rejectUser(clerkId, formData);
    addActivity("Rejected", alias);
    setShowRejectionModal(null);
    setRejectionReason("");
    window.location.reload();
  };

  const handleUnreject = async (clerkId: string, alias: string) => {
    await unrejectUser(clerkId);
    addActivity("Pardoned", alias);
    window.location.reload();
  };

  const handleDelete = async (clerkId: string, alias: string) => {
    await deleteUser(clerkId);
    addActivity("Deleted", alias);
    setDeleteConfirm(null);
    window.location.reload();
  };

  // Bulk actions
  const handleBulkApprove = async () => {
    for (const clerkId of selectedUsers) {
      const user = allUsers.find(u => u.clerk_id === clerkId);
      if (user) await approveUser(clerkId);
    }
    addActivity(`Bulk Approved (${selectedUsers.size} users)`, "");
    window.location.reload();
  };

  const handleBulkReject = async (reason: string) => {
    for (const clerkId of selectedUsers) {
      const user = allUsers.find(u => u.clerk_id === clerkId);
      if (user) {
        const formData = new FormData();
        formData.append("reason", reason);
        await rejectUser(clerkId, formData);
      }
    }
    addActivity(`Bulk Rejected (${selectedUsers.size} users)`, "");
    window.location.reload();
  };

  const toggleUserSelection = (clerkId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(clerkId)) {
      newSelected.delete(clerkId);
    } else {
      newSelected.add(clerkId);
    }
    setSelectedUsers(newSelected);
  };

  const selectAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.clerk_id)));
    }
  };

  const openDetails = (user: User) => {
    setSelectedUser(user);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedUser(null);
  };

  const TabButton = ({ tab, label, count, icon: Icon, color }: { 
    tab: TabType; 
    label: string; 
    count: number; 
    icon: any;
    color: string;
  }) => (
    <button
      onClick={() => {
        setActiveTab(tab);
        setSelectedUsers(new Set());
      }}
      className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 ${
        activeTab === tab 
          ? `bg-[#0a0a0a] border border-[#1a1a1a] ${color}` 
          : 'text-[#4b5563] hover:text-[#6b7280] hover:bg-[#050505]'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span className="text-sm font-medium">{label}</span>
      <span className={`text-xs px-2 py-0.5 rounded-full ${
        activeTab === tab ? 'bg-[#1a1a1a]' : 'bg-[#0a0a0a]'
      }`}>
        {count}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-[#d1d5db]">
      {/* Header */}
      <header className="border-b border-[#0a0a0a] bg-[#050505]/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-[#0a0a0a] rounded-lg border border-[#1a1a1a]">
                <Shield className="h-5 w-5 text-[#6b7280]" />
              </div>
              <div>
                <h1 className="font-serif text-xl sm:text-2xl font-light tracking-wide text-[#e8e8e8]">
                  Admin Monitor
                </h1>
                <p className="text-xs text-[#4b5563] tracking-wider uppercase hidden sm:block">
                  Access Level: Founder
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowActivityLog(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] text-[#6b7280] text-xs uppercase tracking-wider hover:text-[#9ca3af] transition-colors"
              >
                <Activity className="h-4 w-4" />
                Activity Log
              </button>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {[
            { label: "Total Users", value: stats.total, icon: Users, color: "text-[#9ca3af]", bg: "bg-[#0a0a0a]" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "text-amber-400/80", bg: "bg-amber-400/5" },
            { label: "Active", value: stats.active, icon: UserCheck, color: "text-emerald-400/80", bg: "bg-emerald-400/5" },
            { label: "Rejected", value: stats.rejected, icon: UserX, color: "text-red-400/80", bg: "bg-red-400/5" },
            { label: "Avg Age", value: stats.avgAge, icon: BarChart3, color: "text-blue-400/80", bg: "bg-blue-400/5" },
            { label: "Today", value: stats.todayNew, icon: TrendingUp, color: "text-purple-400/80", bg: "bg-purple-400/5" },
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} border border-[#1a1a1a] rounded-lg p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                <span className="text-[10px] uppercase tracking-wider text-[#4b5563]">{stat.label}</span>
              </div>
              <p className={`text-2xl font-light font-serif ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto pb-2">
          <TabButton tab="pending" label="Pending" count={pending.length} icon={Clock} color="text-amber-400/80" />
          <TabButton tab="active" label="Active" count={active.length} icon={UserCheck} color="text-emerald-400/80" />
          <TabButton tab="rejected" label="Rejected" count={rejected.length} icon={UserX} color="text-red-400/80" />
          <TabButton tab="all" label="All Users" count={allUsers.length} icon={Users} color="text-[#9ca3af]" />
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4b5563]" />
            <input
              type="text"
              placeholder="Search by alias, email, occupation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg pl-10 pr-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#374151]"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as SortField)}
              className="bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563]"
            >
              <option value="created_at">Date</option>
              <option value="alias">Name</option>
              <option value="age">Age</option>
              <option value="status">Status</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="p-3 bg-[#050505] border border-[#0f0f0f] rounded-lg text-[#6b7280] hover:text-[#9ca3af] transition-colors"
            >
              <ArrowUpDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {activeTab === "pending" && selectedUsers.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <CheckSquare className="h-5 w-5 text-[#6b7280]" />
              <span className="text-sm text-[#9ca3af]">{selectedUsers.size} users selected</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleBulkApprove}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/80 text-xs uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
              >
                <CheckCircle className="h-4 w-4" />
                Approve All
              </button>
              <button
                onClick={() => setShowRejectionModal('bulk')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/80 text-xs uppercase tracking-wider hover:bg-red-500/20 transition-colors"
              >
                <XCircle className="h-4 w-4" />
                Reject All
              </button>
              <button
                onClick={() => setSelectedUsers(new Set())}
                className="p-2 rounded-lg bg-[#050505] border border-[#1a1a1a] text-[#4b5563] hover:text-[#9ca3af] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* User List */}
        <div className="space-y-3">
          {/* List Header */}
          <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-[10px] uppercase tracking-wider text-[#4b5563]">
            {activeTab === "pending" && (
              <div className="col-span-1">
                <button onClick={selectAll} className="hover:text-[#9ca3af] transition-colors">
                  {selectedUsers.size === filteredUsers.length ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
                </button>
              </div>
            )}
            <div className={`${activeTab === "pending" ? "col-span-3" : "col-span-4"}`}>User</div>
            <div className="col-span-2">Details</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Registered</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Users */}
          <AnimatePresence mode="popLayout">
            {filteredUsers.map((user) => (
              <motion.div
                key={user.clerk_id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-[#0f0f0f] bg-[#050505] p-4 hover:border-[#1a1a1a] transition-colors"
              >
                <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center">
                  {/* Checkbox (pending only) */}
                  {activeTab === "pending" && (
                    <div className="hidden sm:flex col-span-1">
                      <button 
                        onClick={() => toggleUserSelection(user.clerk_id)}
                        className="hover:text-[#9ca3af] transition-colors"
                      >
                        {selectedUsers.has(user.clerk_id) ? <CheckSquare className="h-4 w-4 text-emerald-400/80" /> : <Square className="h-4 w-4" />}
                      </button>
                    </div>
                  )}

                  {/* User Info */}
                  <div className={`${activeTab === "pending" ? "col-span-3" : "col-span-4"} flex items-center gap-3 w-full`}>
                    <div className="w-10 h-10 rounded-full bg-[#0a0a0a] border border-[#1a1a1a] flex items-center justify-center">
                      <span className="text-lg font-serif text-[#6b7280]">
                        {user.alias?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#e8e8e8] truncate">{user.alias}</p>
                      <p className="text-xs text-[#4b5563] truncate">{user.email}</p>
                      {user.name_prefix && (
                        <p className="text-[10px] text-[#6b7280]">
                          {user.name_prefix} {user.name_middle} {user.name_suffix}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="col-span-2 text-xs text-[#6b7280] w-full sm:w-auto">
                    <p>{user.occupation}</p>
                    <p>{user.age} years • {user.activity_hours} hrs/wk</p>
                  </div>

                  {/* Status */}
                  <div className="col-span-2 w-full sm:w-auto">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs uppercase tracking-wider ${
                      user.status === 'active' ? 'bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20' :
                      user.status === 'pending' ? 'bg-amber-500/10 text-amber-400/80 border border-amber-500/20' :
                      'bg-red-500/10 text-red-400/80 border border-red-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        user.status === 'active' ? 'bg-emerald-400' :
                        user.status === 'pending' ? 'bg-amber-400' :
                        'bg-red-400'
                      }`} />
                      {user.status}
                    </span>
                    {user.tier && (
                      <span className="ml-2 text-[10px] text-[#4b5563] uppercase tracking-wider">
                        {user.tier}
                      </span>
                    )}
                  </div>

                  {/* Date */}
                  <div className="col-span-2 text-xs text-[#6b7280] w-full sm:w-auto">
                    {new Date(user.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 flex items-center justify-end gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => openDetails(user)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] text-[#9ca3af] text-xs uppercase tracking-wider hover:border-[#2a2a2a] hover:text-white transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      <span className="hidden sm:inline">View</span>
                    </button>

                    {user.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(user.clerk_id, user.alias)}
                          className="flex-1 sm:flex-none p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/80 hover:bg-emerald-500/20 transition-colors"
                          title="Approve"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setShowRejectionModal(user.clerk_id)}
                          className="flex-1 sm:flex-none p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/80 hover:bg-red-500/20 transition-colors"
                          title="Reject"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </>
                    )}

                    {user.status === 'rejected' && (
                      <button
                        onClick={() => handleUnreject(user.clerk_id, user.alias)}
                        className="flex-1 sm:flex-none p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/80 hover:bg-emerald-500/20 transition-colors"
                        title="Pardon"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      onClick={() => setDeleteConfirm(user.clerk_id)}
                      className="flex-1 sm:flex-none p-2 rounded-lg bg-red-950/30 border border-red-900/30 text-red-400/60 hover:bg-red-900/20 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12 bg-[#050505] border border-[#0f0f0f] rounded-lg">
              <AlertCircle className="h-8 w-8 text-[#374151] mx-auto mb-3" />
              <p className="text-[#4b5563]">No users found</p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-2 text-xs text-[#6b7280] hover:text-[#9ca3af] underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Rejection Modal */}
      {showRejectionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-[#0f0f0f] rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4 text-red-400/80">
              <XCircle className="h-5 w-5" />
              <h3 className="font-medium">
                {showRejectionModal === 'bulk' ? `Reject ${selectedUsers.size} Users` : 'Reject User'}
              </h3>
            </div>
            <p className="text-sm text-[#6b7280] mb-4">
              Please provide a reason for rejection:
            </p>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Rejection reason..."
              className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg px-4 py-3 text-sm text-[#9ca3af] placeholder:text-[#4b5563] focus:outline-none focus:border-red-500/30 resize-none mb-4"
              rows={3}
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRejectionModal(null);
                  setRejectionReason("");
                }}
                className="flex-1 px-4 py-2 rounded border border-[#1a1a1a] text-[#6b7280] text-xs uppercase tracking-wider hover:border-[#2a2a2a] hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (showRejectionModal === 'bulk') {
                    handleBulkReject(rejectionReason);
                  } else {
                    const user = allUsers.find(u => u.clerk_id === showRejectionModal);
                    if (user) handleReject(showRejectionModal, user.alias, rejectionReason);
                  }
                }}
                disabled={!rejectionReason.trim()}
                className="flex-1 px-4 py-2 rounded bg-red-500/10 border border-red-500/20 text-red-400/80 text-xs uppercase tracking-wider hover:bg-red-500/20 transition-colors disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-[#0f0f0f] rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4 text-red-400/80">
              <Trash2 className="h-5 w-5" />
              <h3 className="font-medium">Delete User</h3>
            </div>
            <p className="text-sm text-[#9ca3af] mb-6">
              Are you sure you want to permanently delete this user? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 rounded border border-[#1a1a1a] text-[#6b7280] text-xs uppercase tracking-wider hover:border-[#2a2a2a] hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const user = allUsers.find(u => u.clerk_id === deleteConfirm);
                  handleDelete(deleteConfirm, user?.alias || "");
                }}
                className="flex-1 px-4 py-2 rounded bg-red-500/10 border border-red-500/20 text-red-400/80 text-xs uppercase tracking-wider hover:bg-red-500/20 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Activity Log */}
      {showActivityLog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-end">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="bg-[#050505] border-l border-[#0f0f0f] h-full w-full max-w-md overflow-y-auto"
          >
            <div className="sticky top-0 bg-[#050505]/95 backdrop-blur border-b border-[#0f0f0f] p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-[#6b7280]" />
                <h2 className="font-serif text-lg text-white">Activity Log</h2>
              </div>
              <button
                onClick={() => setShowActivityLog(false)}
                className="p-2 rounded-lg bg-[#0a0a0a] text-[#6b7280] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {recentActivity.length === 0 ? (
                <p className="text-[#4b5563] text-center py-8">No recent activity</p>
              ) : (
                recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a]">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${
                      activity.action.includes('Approve') ? 'bg-emerald-400' :
                      activity.action.includes('Reject') ? 'bg-red-400' :
                      activity.action.includes('Delete') ? 'bg-red-600' :
                      'bg-[#6b7280]'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-[#9ca3af]">{activity.action}</p>
                      {activity.user && <p className="text-xs text-[#4b5563]">User: {activity.user}</p>}
                      <p className="text-[10px] text-[#374151] mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* User Details Slide-over */}
      {showDetails && selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-end">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="bg-[#050505] border-l border-[#0f0f0f] h-full w-full max-w-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-[#050505]/95 backdrop-blur border-b border-[#0f0f0f] p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-[#1a1a1a] flex items-center justify-center">
                  <span className="text-xl font-serif text-[#9ca3af]">
                    {selectedUser.alias?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h2 className="font-serif text-xl text-white">{selectedUser.alias}</h2>
                  <p className="text-xs text-[#4b5563]">{selectedUser.email}</p>
                </div>
              </div>
              <button
                onClick={closeDetails}
                className="p-2 rounded-lg bg-[#0a0a0a] text-[#6b7280] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Badge */}
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1.5 rounded-full text-xs uppercase tracking-wider ${
                  selectedUser.status === 'active' ? 'bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20' :
                  selectedUser.status === 'pending' ? 'bg-amber-500/10 text-amber-400/80 border border-amber-500/20' :
                  'bg-red-500/10 text-red-400/80 border border-red-500/20'
                }`}>
                  {selectedUser.status}
                </span>
                {selectedUser.tier && (
                  <span className="px-3 py-1.5 rounded-full text-xs uppercase tracking-wider bg-[#0a0a0a] text-[#6b7280] border border-[#1a1a1a]">
                    {selectedUser.tier}
                  </span>
                )}
              </div>

              {/* Personal Information */}
              {(selectedUser.full_name || selectedUser.birth_date) && (
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                  <h3 className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-3">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedUser.full_name && (
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Full Name</p>
                        <p className="text-sm text-[#9ca3af]">{selectedUser.full_name}</p>
                      </div>
                    )}
                    {selectedUser.birth_date && (
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Date of Birth</p>
                        <p className="text-sm text-[#9ca3af]">{new Date(selectedUser.birth_date).toLocaleDateString()}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Roman Identity */}
              {(selectedUser.name_prefix || selectedUser.name_middle || selectedUser.name_suffix) && (
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                  <h3 className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-3">Roman Identity</h3>
                  <p className="font-serif text-lg text-[#e8e8e8]">
                    {selectedUser.name_prefix} {selectedUser.name_middle} {selectedUser.name_suffix}
                  </p>
                </div>
              )}

              {/* Background & Skills */}
              {(selectedUser.expertise || selectedUser.belief_system || selectedUser.daily_activity_hours || selectedUser.reading_habit) && (
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                  <h3 className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-3">Background & Skills</h3>
                  <div className="space-y-3">
                    {selectedUser.expertise && (
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Expertise & Hobbies</p>
                        <p className="text-sm text-[#9ca3af]">{selectedUser.expertise}</p>
                      </div>
                    )}
                    {selectedUser.belief_system && (
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Beliefs & Worldview</p>
                        <p className="text-sm text-[#9ca3af]">{selectedUser.belief_system}</p>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      {selectedUser.daily_activity_hours && (
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Daily Activity</p>
                          <p className="text-sm text-[#9ca3af]">{selectedUser.daily_activity_hours} hrs/day</p>
                        </div>
                      )}
                      {selectedUser.reading_habit && (
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">Reading Habit</p>
                          <p className="text-sm text-[#9ca3af]">{selectedUser.reading_habit} hrs/week</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Registration Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                  <div className="flex items-center gap-2 text-[#4b5563] mb-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-[10px] uppercase tracking-wider">Registered</span>
                  </div>
                  <p className="text-white text-sm">{new Date(selectedUser.created_at).toLocaleDateString()}</p>
                </div>
                {selectedUser.birth_date && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <div className="flex items-center gap-2 text-[#4b5563] mb-1">
                      <Users className="h-4 w-4" />
                      <span className="text-[10px] uppercase tracking-wider">Age</span>
                    </div>
                    <p className="text-white text-sm">
                      {Math.floor((new Date().getTime() - new Date(selectedUser.birth_date).getTime()) / (365.25 * 24 * 60 * 60 * 1000))} years
                    </p>
                  </div>
                )}
              </div>

              {/* Application Answers */}
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-wider text-[#4b5563]">Application Answers</h3>
                
                {[
                  { label: "What do you seek from Mantoric?", val: selectedUser.bio_goal },
                  { label: "What do you find most toxic about modern social media?", val: selectedUser.bio_toxic },
                  { label: "What value will you bring?", val: selectedUser.bio_value },
                ].map(({ label, val }) => val && (
                  <div key={label} className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">{label}</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{val}</p>
                  </div>
                ))}

                {/* Extended fields from apply form */}
                {selectedUser.motivation && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">Reason for Joining</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{selectedUser.motivation}</p>
                  </div>
                )}
                {selectedUser.contribution && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">Contribution Statement</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{selectedUser.contribution}</p>
                  </div>
                )}
                {selectedUser.self_intro && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">Self Introduction</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{selectedUser.self_intro}</p>
                  </div>
                )}
                {selectedUser.will_emotion && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">Will and Emotion</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{selectedUser.will_emotion}</p>
                  </div>
                )}
                {selectedUser.faith_defense && (
                  <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#1a1a1a]">
                    <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">Defense of Belief</p>
                    <p className="text-sm text-[#9ca3af] leading-relaxed">{selectedUser.faith_defense}</p>
                  </div>
                )}
              </div>

              {/* Rejection Reason */}
              {selectedUser.rejection_reason && (
                <div className="bg-red-500/5 rounded-lg p-4 border border-red-500/10">
                  <p className="text-[10px] uppercase tracking-wider text-red-400/60 mb-2">Rejection Reason</p>
                  <p className="text-sm text-[#9ca3af]">{selectedUser.rejection_reason}</p>
                </div>
              )}

              {/* Admin Actions */}
              <div className="flex gap-3 pt-4 border-t border-[#0f0f0f]">
                {selectedUser.status === 'pending' && (
                  <>
                    <button
                      onClick={() => { handleApprove(selectedUser.clerk_id, selectedUser.alias); closeDetails(); }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/80 text-sm uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => setShowRejectionModal(selectedUser.clerk_id)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/80 text-sm uppercase tracking-wider hover:bg-red-500/20 transition-colors"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </button>
                  </>
                )}
                {selectedUser.status === 'rejected' && (
                  <button
                    onClick={() => { handleUnreject(selectedUser.clerk_id, selectedUser.alias); closeDetails(); }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/80 text-sm uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Pardon
                  </button>
                )}
                <button
                  onClick={() => { setDeleteConfirm(selectedUser.clerk_id); closeDetails(); }}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/80 text-sm uppercase tracking-wider hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
