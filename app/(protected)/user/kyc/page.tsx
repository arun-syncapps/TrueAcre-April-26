import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, UploadCloud, CheckCircle2 } from "lucide-react";

export default function KYCVerificationPage() {
  const kycStatus = "MISSING" as "PENDING" | "APPROVED" | "MISSING"; // Simulating missing state

  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN", "VERIFIER", "AGENT", "SELLER", "BUYER"]}>
      <div className="max-w-3xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">Identity & Trust Verification</h2>
          <p className="text-slate-500">TrueAcre requires strict legal validation before you can post listings or contact premium sellers directly.</p>
        </div>

        {kycStatus === "MISSING" && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-lg mb-6">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <p className="font-medium text-sm">Action Required: Your profile is restricted. Upload your PAN and Aadhaar documents to unlock full platform access.</p>
          </div>
        )}

        {kycStatus === "APPROVED" && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg mb-6">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <p className="font-medium text-sm">Your Identity has been successfully verified! You have a Level 1 Trust Badge.</p>
          </div>
        )}

        <div className="grid gap-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b bg-slate-50/50 pb-4">
              <CardTitle className="text-lg">Primary Identification (Aadhaar/PAN)</CardTitle>
              <CardDescription>Upload clear, legible scans. Approved via manual inspection.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">PAN Card Number</label>
                    <Input placeholder="ABCDE1234F" className="uppercase" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Aadhaar Number</label>
                    <Input placeholder="•••• •••• 1234" />
                  </div>
                </div>

                <div className="w-full border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors">
                  <UploadCloud className="h-10 w-10 text-slate-400 mb-3" />
                  <p className="font-medium text-slate-700">Click to upload or drag & drop</p>
                  <p className="text-xs text-slate-500 mt-1">PNG, JPG or PDF (Max 5MB)</p>
                </div>

                <div className="flex justify-end pt-2 border-t mt-6">
                  <Button className="font-semibold px-8">Submit for Verification</Button>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </RBACWrapper>
  );
}
