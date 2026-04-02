import RBACWrapper from "@/components/auth/RBACWrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, ArrowUpDown, MoreHorizontal, Edit, CheckCircle, Clock } from "lucide-react";
import { seedProperties, formatPrice } from "@/lib/seedData";

export default function SellerListingsDashboard() {
  // Using mock data to simulate seller's active plots
  const myListings = seedProperties.slice(0, 3);

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT"]}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Active Directory</h2>
          <p className="text-slate-500 text-sm mt-1">Manage your farmland inventory and visibility status.</p>
        </div>
        <a href="/post-property"><Button className="bg-primary hover:bg-primary/90">Post New Land</Button></a>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
        {/* Simple Table Layout simulating ShadCN Data Table logic */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 font-semibold border-b">
              <tr>
                <th className="px-6 py-4 flex items-center gap-1 cursor-pointer hover:text-slate-800">Property Title <ArrowUpDown className="h-3 w-3" /></th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-6 py-4">Acreage</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myListings.map((prop, idx) => (
                <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 truncate max-w-[250px]">{prop.title}</td>
                  <td className="px-6 py-4">
                    {prop.isTitleVerified 
                      ? <span className="flex items-center gap-1 text-green-600 text-xs font-semibold uppercase"><CheckCircle className="h-3 w-3" /> Clear</span>
                      : <span className="flex items-center gap-1 text-amber-600 text-xs font-semibold uppercase"><Clock className="h-3 w-3" /> Pending</span>
                    }
                  </td>
                  <td className="px-6 py-4 text-slate-600">{prop.acreage} Ac</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{formatPrice(prop.price)}</td>
                  <td className="px-6 py-4 text-center">
                    {idx === 0 ? <Badge className="bg-green-100 text-green-700 hover:bg-green-100 shadow-none border border-green-200">Live</Badge> 
                              : <Badge variant="secondary" className="shadow-none border border-slate-200">Draft</Badge>}
                  </td>
                  <td className="px-6 py-4 flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary"><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500"><MoreHorizontal className="h-4 w-4" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </RBACWrapper>
  );
}
