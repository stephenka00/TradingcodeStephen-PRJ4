import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { useDispatch, useSelector } from 'react-redux'
import { withdrawalRequest } from '../../State/Withdrawal/Action'

const WithdrawalForm = () => {
    const [amount, setAmount] = React.useState('');
    const dispatch = useDispatch()
    const { wallet, withdrawal } = useSelector(store => store)
     
    const balance = wallet.userWallet?.balance || 0;

    const handleChange = (e) => {
        setAmount(e.target.value);
    };

    const handleSubmit = () => {
        if (!amount || amount <= 0) return;
        dispatch(withdrawalRequest({ amount, jwt: localStorage.getItem("jwt") }))
    };

    return (
        <div className='pt-2 space-y-7'>
            {/* BALANCE DISPLAY - Glassmorphism Style */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900/40 border border-slate-800 p-6">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl"></div>
                <div className="relative flex flex-col items-center justify-center space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold">
                        Available Balance
                    </p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xl font-medium text-slate-400">$</span>
                        <span className="text-4xl font-black text-white tracking-tight">
                            {balance.toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* AMOUNT INPUT SECTION */}
            <div className="space-y-4">
                <div className="group relative rounded-2xl border border-slate-800 bg-slate-950/50 p-4 transition-all focus-within:border-orange-500/50">
                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        <span>Withdraw Amount</span>
                        <span 
                            className="text-orange-500 cursor-pointer hover:underline"
                            onClick={() => setAmount(balance.toString())}
                        >
                            Max
                        </span>
                    </div>
                    <div className="flex items-center">
                        <Input
                            onChange={handleChange}
                            value={amount}
                            className="h-14 border-none bg-transparent p-0 text-4xl font-bold text-white focus-visible:ring-0 placeholder:text-slate-800" 
                            placeholder="0.00"
                            type="number"
                        />
                        <span className="text-xl font-bold text-slate-600 ml-2">USD</span>
                    </div>
                </div>

                {/* Quick Selection Chips */}
                <div className="flex justify-between gap-2">
                    {[100, 500, 1000, 5000].map((val) => (
                        <button 
                            key={val}
                            className="flex-1 rounded-lg border border-slate-800 py-2 text-xs font-bold text-slate-400 transition-all hover:border-orange-500/50 hover:bg-orange-500/5 hover:text-orange-500"
                            onClick={() => setAmount(val.toString())}
                        >
                            +${val >= 1000 ? `${val/1000}k` : val}
                        </button>
                    ))}
                </div>
            </div>

            {/* DESTINATION SECTION */}
            <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Destination</p>
                <div className="relative group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/30 p-4 transition-all hover:bg-slate-900/60">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-bold text-white tracking-wide">
                            {withdrawal.paymentDetails?.bankName || "Setup Bank Account"}
                        </p>
                        <p className="text-xs font-mono text-slate-500 mt-0.5">
                            {withdrawal.paymentDetails?.accountNumber 
                                ? `Ending in •••• ${withdrawal.paymentDetails.accountNumber.slice(-4)}` 
                                : "Go to settings to link your bank"}
                        </p>
                    </div>
                    <div className="rounded-full bg-orange-500/20 p-1">
                        <svg className="text-orange-500" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </div>
            </div>

            {/* ACTION BUTTON */}
            <Button 
                onClick={handleSubmit} 
                disabled={!amount || Number(amount) > balance}
                className={`w-full py-8 text-lg font-black uppercase tracking-widest transition-all rounded-2xl shadow-2xl
                    ${Number(amount) > balance 
                        ? "bg-slate-800 text-slate-500 border border-slate-700" 
                        : "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98]"}`}
            >
                {Number(amount) > balance ? "Insufficient Funds" : "Confirm Withdrawal"}
            </Button>
            
            <p className="text-center text-[10px] text-slate-600 font-medium">
                Standard processing time: 1-3 business days.
            </p>
        </div>
    )
}

export default WithdrawalForm;