import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { VerifiedIcon, Mail, User, Calendar, MapPin, Globe, Hash, ShieldCheck, Landmark } from 'lucide-react'
import AccountVerificationForm from './AccountVerificationForm'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '../../components/ui/button'
import { useSelector } from 'react-redux'

const Profile = () => {
  const { auth } = useSelector(store => store);
  const isTwoFactorEnabled = auth.user?.twoFactorAuth?.enabled;
  const handleEnableTwoStepVerification = () => {
    console.log("verification")
  }
  const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-center group">
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/5 group-hover:border-orange-500/50 transition-colors">
        <Icon className="w-5 h-5 text-slate-400 group-hover:text-orange-500" />
      </div>
      <div className="flex-1 border-b border-white/5 pb-2">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{label}</p>
        <p className="text-slate-200 font-medium">{value || "Not Provided"}</p>
      </div>
    </div>
  );

  return (
    <div className='flex flex-col items-center mb-10 px-4'>
      <div className="pt-10 w-full lg:w-[70%] xl:w-[60%] space-y-8">
        
        {/* PERSONAL INFORMATION CARD */}
        <Card className="bg-[#0b0e11]/50 border-white/5 backdrop-blur-sm shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
          <CardHeader className='pb-4 border-b border-white/5 bg-white/5'>
            <div className="flex items-center gap-3">
               <User className="text-orange-500 h-6 w-6" />
               <CardTitle className="text-xl font-black tracking-tight text-white uppercase">User Profile</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-8 px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
              {/* Cột 1 */}
              <div className="space-y-6">
                <InfoItem icon={Mail} label="Email Address" value={auth.user?.email} />
                <InfoItem icon={User} label="Full Name" value={auth.user?.fullName} />
                <InfoItem icon={Calendar} label="Date of Birth" value="24/08/1999" />
                <InfoItem icon={Globe} label="Nationality" value="Vietnam" />
              </div>  
              
              {/* Cột 2 */}
              <div className="space-y-6">
                <InfoItem icon={MapPin} label="Street Address" value="Hanoi" />
                <InfoItem icon={Landmark} label="City" value="Hanoi" />
                <InfoItem icon={Hash} label="Postcode" value="100000" />
                <InfoItem icon={Globe} label="Country" value="Vietnam" />
              </div>  
            </div>
          </CardContent>
        </Card>

        {/* SECURITY & VERIFICATION CARD */}
        <Card className="bg-[#0b0e11]/50 border-white/5 backdrop-blur-sm shadow-xl">
          <CardHeader className='pb-6 border-b border-white/5'>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <ShieldCheck className={isTwoFactorEnabled ? "text-green-500 h-6 w-6" : "text-slate-500 h-6 w-6"} />
                   <CardTitle className="text-lg font-bold text-white">Security Settings</CardTitle>
                </div>
                {isTwoFactorEnabled ? (
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20 px-4 py-1 flex gap-2">
                    <VerifiedIcon className="h-4 w-4"/>
                    <span className="font-bold">2FA ENABLED</span>
                  </Badge>
                ) : (
                  <Badge className='bg-orange-500/10 text-orange-500 border-orange-500/20 px-4 py-1'>DISABLED</Badge>
                )}
              </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="max-w-md">
                   <p className="text-slate-400 text-sm">
                      {isTwoFactorEnabled 
                        ? "Your account is protected with two-step verification. Code will be sent to your email." 
                        : "Two-step verification adds an extra layer of security to your account. Please enable it to protect your assets."}
                   </p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      className={`${isTwoFactorEnabled ? "bg-slate-800" : "bg-orange-500 hover:bg-orange-600"} text-white font-bold px-8 py-6 rounded-xl transition-all`}
                    >
                      {isTwoFactorEnabled ? "Manage 2FA" : "Enable Two Factor Auth"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-[#161a1e] border-white/10 text-white">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-black text-center mb-4 uppercase tracking-tighter">Verify Your Identity</DialogTitle>
                      <AccountVerificationForm handleSubmit={handleEnableTwoStepVerification}/>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Profile;