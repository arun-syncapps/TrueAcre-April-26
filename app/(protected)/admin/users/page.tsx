"use client";

import { useState } from "react";
import RBACWrapper from "@/components/auth/RBACWrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Search, ShieldAlert, CheckCircle, ShieldBan, Filter, 
  MoreHorizontal, Mail, Phone, Calendar, User as UserIcon,
  ShieldCheck, ArrowUpRight, Scale
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { seedUsers, SeedUser } from "@/lib/seedData";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function AdvancedUserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState<SeedUser[]>(seedUsers);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN"]}>
      <div className="min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                <UserIcon className="h-8 w-8 text-primary" /> User Governance
              </h1>
              <p className="text-slate-500 mt-1">Manage global user roles, trust scores, and platform security policies.</p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search Name, Email or UID..." 
                  className="h-10 w-full pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="h-10 px-4 gap-2 rounded-xl group">
                <Filter className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" /> Filters
              </Button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[11px] text-slate-400 uppercase bg-slate-50/50 font-black border-b tracking-widest">
                  <tr>
                    <th className="px-6 py-5">Identified User</th>
                    <th className="px-6 py-5">Role & Clearance</th>
                    <th className="px-6 py-5">Trust Analytics</th>
                    <th className="px-6 py-5">KYC Health</th>
                    <th className="px-6 py-5 text-right">Governance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            {u.image ? (
                              <img src={u.image} alt={u.name} className="h-10 w-10 rounded-xl border border-slate-200 object-cover" />
                            ) : (
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                {u.name.charAt(0)}
                              </div>
                            )}
                            {u.kycStatus === 'APPROVED' && (
                              <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                                <ShieldCheck className="h-3 w-3 text-green-600" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-1.5">
                              {u.name}
                              <ArrowUpRight className="h-3 w-3 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className="flex items-center gap-1"><Mail className="h-2.5 w-2.5" /> {u.email}</span>
                              <span className="h-1 w-1 bg-slate-200 rounded-full" />
                              <span className="flex items-center gap-1"><Calendar className="h-2.5 w-2.5" /> Joined {u.joinedAt}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <Badge variant="outline" className={`uppercase text-[10px] font-black tracking-tighter px-2.5 py-0.5 rounded-md ${
                          u.role === 'SUPER_ADMIN' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                          u.role === 'AGENT' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {u.role.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="px-6 py-5">
                         <div className="space-y-1.5">
                           <div className="flex justify-between text-[10px] font-bold">
                             <span className="text-slate-400">Trust Score</span>
                             <span className={`${u.trustScore > 80 ? 'text-green-600' : 'text-amber-600'}`}>{u.trustScore}%</span>
                           </div>
                           <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className={`h-full transition-all duration-500 ${u.trustScore > 80 ? 'bg-green-500' : u.trustScore > 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{width: `${u.trustScore}%`}}></div>
                           </div>
                         </div>
                      </td>
                      <td className="px-6 py-5">
                        {u.kycStatus === "APPROVED" && <Badge className="bg-green-100 text-green-700 hover:bg-green-100 shadow-none border-green-200 text-[10px] font-bold uppercase py-0.5">Verified</Badge>}
                        {u.kycStatus === "PENDING" && <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 shadow-none border-amber-200 text-[10px] font-bold uppercase py-0.5">Review Required</Badge>}
                        {u.kycStatus === "REJECTED" && <Badge className="bg-red-100 text-red-700 hover:bg-red-100 shadow-none border-red-200 text-[10px] font-bold uppercase py-0.5">Rejected</Badge>}
                        {u.kycStatus === "NOT_SUBMITTED" && <Badge className="bg-slate-100 text-slate-500 hover:bg-slate-100 shadow-none border-slate-200 text-[10px] font-bold uppercase py-0.5">Missing</Badge>}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                                <MoreHorizontal className="h-4 w-4 text-slate-400" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 p-1">
                              <DropdownMenuItem className="text-xs font-bold gap-2">
                                <Scale className="h-4 w-4" /> Change Role
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-xs font-bold gap-2">
                                <ShieldAlert className="h-4 w-4" /> Audit Logs
                              </DropdownMenuItem>
                              <div className="h-px bg-slate-100 my-1" />
                              <DropdownMenuItem className="text-xs font-bold gap-2 text-red-600 hover:bg-red-50">
                                <ShieldBan className="h-4 w-4" /> Suspend Account
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <Button size="sm" variant="outline" className="h-8 text-[11px] font-bold bg-white hover:bg-slate-50 rounded-lg px-3 group">
                            Full Profile <ArrowUpRight className="h-3 w-3 ml-2 text-slate-300 group-hover:text-primary" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredUsers.length === 0 && (
              <div className="py-20 text-center">
                <Search className="h-12 w-12 mx-auto text-slate-200 mb-4" />
                <h3 className="text-lg font-bold text-slate-900">No users found</h3>
                <p className="text-sm text-slate-500">Try adjusting your search or filters.</p>
              </div>
            )}
            <div className="px-6 py-4 bg-slate-50/50 border-t flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Showing {filteredUsers.length} of {users.length} Active Entities</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs font-bold disabled:opacity-30" disabled>Previous</Button>
                <Button variant="outline" size="sm" className="h-8 text-xs font-bold">Next Page</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
