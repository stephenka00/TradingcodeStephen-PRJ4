import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from "@/components/ui/button"
import { DialogClose } from "@/components/ui/dialog"
import { useDispatch, useSelector } from 'react-redux'
import { transferMoney } from '../../State/Wallet/Action'

const TranferForm = () => {
    const dispatch = useDispatch()
    const { wallet } = useSelector(store => store)
    const [formData, setFormData] = React.useState({
        amount: "",
        walletId: "",
        purpose: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        dispatch(transferMoney({
            jwt: localStorage.getItem('jwt'),
            walletId: formData.walletId,
            reqData: {
                amount: formData.amount,
                purpose: formData.purpose,
            }
        }))
    };

    return (
        <div className='pt-2 space-y-6'>
            {/* AMOUNT INPUT SECTION */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">
                    Amount to Transfer
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-orange-500">
                        $
                    </span>
                    <Input
                        name="amount"
                        type="number"
                        onChange={handleChange}
                        value={formData.amount}
                        className="pl-10 py-7 bg-slate-900/50 border-slate-800 text-xl font-semibold focus:border-orange-500 transition-all rounded-xl"
                        placeholder="0.00"
                    />
                </div>
                <p className="text-[11px] text-slate-500 ml-1">
                    Available: <span className="text-slate-300">${wallet.userWallet?.balance?.toLocaleString()}</span>
                </p>
            </div>

            {/* WALLET ID SECTION */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">
                    Recipient Wallet ID
                </label>
                <Input
                    name="walletId"
                    onChange={handleChange}
                    value={formData.walletId}
                    className="py-7 bg-slate-900/50 border-slate-800 focus:border-orange-500 transition-all rounded-xl font-mono text-orange-500"
                    placeholder="#STP0000"
                />
            </div>

            {/* PURPOSE SECTION */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">
                    Purpose (Optional)
                </label>
                <Input
                    name="purpose"
                    onChange={handleChange}
                    value={formData.purpose}
                    className="py-7 bg-slate-900/50 border-slate-800 focus:border-orange-500 transition-all rounded-xl"
                    placeholder="e.g. Gift for friend"
                />
            </div>

            {/* ACTION BUTTON */}
            <div className="pt-2">
                <DialogClose className="w-full">
                    <Button 
                        onClick={handleSubmit}
                        className="w-full py-8 text-lg font-bold bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 rounded-xl transition-all active:scale-[0.98]"
                        disabled={!formData.amount || !formData.walletId}
                    >
                        Confirm Transfer
                    </Button>
                </DialogClose>
            </div>
        </div>
    )
};

export default TranferForm;