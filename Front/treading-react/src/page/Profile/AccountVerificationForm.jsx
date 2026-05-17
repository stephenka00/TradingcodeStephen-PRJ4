import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from '../../components/ui/button'
import { DialogClose } from '../../components/ui/dialog'
import { MailCheck } from 'lucide-react'
import { useDispatch,useSelector } from 'react-redux'
import { verifyTwoStepAuthentication,enableTwoStepAuthentication } from '../../Auth/Action'

const AccountVerificationForm = () => {
    const [otpValue, setOtpValue] = useState("");
    const dispatch = useDispatch();
    const jwt = localStorage.getItem("jwt");
    const { auth } = useSelector(store => store); 

    const handleSendOTP = () => {
        dispatch(enableTwoStepAuthentication({ jwt, verificationType: "EMAIL" }));
    };

    const handleVerifyOTP = () => {
        if (otpValue.length === 6) {
            dispatch(verifyTwoStepAuthentication({ 
                otp: otpValue, 
                jwt 
            }));
        }
    };

    return (
        <div className='flex justify-center'>
            <div className="space-y-6 w-full">
                {/* EMAIL DISPLAY SECTION */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-500/10 rounded-lg">
                            <MailCheck className="h-5 w-5 text-orange-500" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Email Address</p>
                            <p className="text-sm font-medium text-slate-200">{auth.user?.email || "your-email@gmail.com"}</p>
                        </div>
                    </div>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button onClick={handleSendOTP} variant="outline" className="border-orange-500/50 text-orange-500 hover:bg-orange-500 hover:text-white transition-all rounded-lg px-6">
                                Send OTP
                            </Button>
                        </DialogTrigger>
                        
                        <DialogContent className="bg-[#0b0e11] border-slate-800 sm:max-w-md">
                            <DialogHeader className="flex flex-col items-center justify-center space-y-3 pb-4">
                                <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                                    <MailCheck className="h-6 w-6 text-orange-500" />
                                </div>
                                <DialogTitle className="text-2xl font-black uppercase tracking-tighter text-white">
                                    Verify OTP
                                </DialogTitle>
                                <p className="text-center text-sm text-slate-500">
                                    We've sent a 6-digit code to your email. <br/> Please enter it below to continue.
                                </p>
                            </DialogHeader>

                            <div className="flex flex-col items-center justify-center py-6 space-y-8">
                                <InputOTP 
                                    value={otpValue}
                                    onChange={(value) => setOtpValue(value)} // Sửa lỗi cú pháp ở đây
                                    maxLength={6}
                                    className="gap-2"
                                >
                                    <InputOTPGroup className="gap-2">
                                        {[0, 1, 2].map((i) => (
                                            <InputOTPSlot 
                                                key={i} 
                                                index={i} 
                                                className="w-12 h-14 text-2xl font-bold border-slate-800 bg-slate-900/50 text-orange-500 rounded-lg focus:ring-orange-500"
                                            />
                                        ))}
                                    </InputOTPGroup>
                                    <InputOTPSeparator className="text-slate-700" />
                                    <InputOTPGroup className="gap-2">
                                        {[3, 4, 5].map((i) => (
                                            <InputOTPSlot 
                                                key={i} 
                                                index={i} 
                                                className="w-12 h-14 text-2xl font-bold border-slate-800 bg-slate-900/50 text-orange-500 rounded-lg"
                                            />
                                        ))}
                                    </InputOTPGroup>
                                </InputOTP>

                                <DialogClose asChild>
                                    <Button 
                                        onClick={handleVerifyOTP}
                                        disabled={otpValue.length !== 6} // Dùng đúng biến otpValue
                                        className="w-full py-7 text-lg font-bold bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 transition-all rounded-xl active:scale-95 disabled:opacity-50 disabled:grayscale"
                                    >
                                        Verify & Proceed
                                    </Button>
                                </DialogClose>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    )
}

export default AccountVerificationForm;