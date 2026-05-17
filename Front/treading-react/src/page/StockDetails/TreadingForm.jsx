import React, { useEffect, useState } from 'react'
import { Input } from '../../components/ui/input'
import { Avatar, AvatarImage } from '../../components/ui/avatar'
import { DotIcon, Wallet2, ArrowUpDown } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { getUserWallet } from '../../State/Wallet/Action'
import { getAssetDetails } from '../../State/Asset/Action'
import { payOrder } from '../../State/Order/Action'
import { cn } from "@/lib/utils"

const TreadingForm = () => {
    const [orderType, setOrderType] = useState("BUY");
    const [amount, setAmount] = useState(""); 
    const [quantity, setQuantity] = useState(""); 
    const [isAmountInput, setIsAmountInput] = useState(true); 
    
    const { coin, wallet, asset } = useSelector((store) => store);
    const dispatch = useDispatch();

    const currentPrice = coin.coinDetails?.market_data?.current_price?.usd || 0;

    const handleChange = (e) => {
        const val = e.target.value;
        if (isAmountInput) {
            setAmount(val);
            const volume = val && currentPrice ? (val / currentPrice).toFixed(5) : "";
            setQuantity(volume);
        } else {
            setQuantity(val);
            const total = val && currentPrice ? (val * currentPrice).toFixed(2) : "";
            setAmount(total);
        }
    };

    const toggleInputType = () => {
        setIsAmountInput(!isAmountInput);
    };

    useEffect(() => {
        dispatch(getUserWallet(localStorage.getItem("jwt")))
        dispatch(getAssetDetails({
            coinId: coin.coinDetails?.id,
            jwt: localStorage.getItem("jwt"),
        }));
    }, [coin.coinDetails?.id, dispatch]);

    const handleBuyCrypto = () => {
        dispatch(payOrder({
            jwt: localStorage.getItem("jwt"),
            amount,
            orderData: {
                coinId: coin.coinDetails?.id,
                quantity,
                orderType,
            },
        }));
    };

    const isInsufficient = orderType === "BUY" 
        ? Number(amount) > wallet.userWallet?.balance 
        : Number(quantity) > (asset.assetDetails?.quantity || 0);

    return (
        <div className="space-y-6 p-6 bg-[#0b0e11] text-white rounded-2xl border border-gray-800 shadow-2xl">
            {/* Header: Coin Info */}
            <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-gray-700">
                        <AvatarImage src={coin.coinDetails?.image?.large} />
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-1">
                            <span className="font-bold text-xl">{coin.coinDetails?.symbol?.toUpperCase()}</span>
                            <DotIcon className="text-gray-500" />
                            <span className="text-gray-400 text-sm">{coin.coinDetails?.name}</span>
                        </div>
                        <p className="text-xs text-gray-500 font-mono tracking-tighter">Market Price: ${currentPrice.toLocaleString()}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className={cn(
                        "text-lg font-bold",
                        coin.coinDetails?.market_data?.price_change_percentage_24h < 0 ? "text-red-500" : "text-green-500"
                    )}>
                        {coin.coinDetails?.market_data?.price_change_percentage_24h?.toFixed(2)}%
                    </p>
                </div>
            </div>

            {/* Input Section */}
            <div className="space-y-4">
                <div className="relative">
                    <label className="text-xs font-medium text-gray-400 absolute left-4 top-2 z-10">
                        {isAmountInput ? "Amount (USD)" : `Amount (${coin.coinDetails?.symbol?.toUpperCase()})`}
                    </label>
                    <Input
                        className="h-20 pt-8 pb-2 pl-4 text-2xl font-bold bg-[#1e2329] border-none focus-visible:ring-1 focus-visible:ring-yellow-500 rounded-xl"
                        placeholder="0.00"
                        onChange={handleChange}
                        type="number"
                        value={isAmountInput ? amount : quantity}
                    />
                </div>

                <div className="flex justify-center -my-6 relative z-20">
                    <div className="bg-[#0b0e11] p-1 rounded-full border border-gray-800">
                        <button
                            type="button"
                            onClick={toggleInputType}
                            className={cn(
                                "bg-[#2b2f36] p-2 rounded-full text-yellow-500 hover:text-yellow-400 transition-all duration-500 active:scale-90 shadow-lg",
                                !isAmountInput ? "rotate-180" : "rotate-0"
                            )}
                        >
                            <ArrowUpDown size={20} />
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <label className="text-xs font-medium text-gray-400 absolute left-4 top-2 z-10">
                        {isAmountInput ? `Estimate (${coin.coinDetails?.symbol?.toUpperCase()})` : "Estimate (USD)"}
                    </label>
                    <div className="h-20 pt-8 pb-2 pl-4 text-2xl font-bold bg-[#1e2329] rounded-xl flex items-center border border-transparent opacity-80">
                        {isAmountInput ? (quantity || "0.00") : `$${amount || "0.00"}`}
                    </div>
                </div>
            </div>

            <div className="bg-[#1e2329]/50 rounded-xl p-4 space-y-3 border border-gray-800">
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                        <Wallet2 size={14} />
                        <span>Available {orderType === "BUY" ? "Balance" : "Asset"}</span>
                    </div>
                    <span className="font-mono font-medium text-yellow-500">
                        {orderType === "BUY"
                            ? `$${wallet.userWallet?.balance?.toLocaleString() || "0"}`
                            : `${asset.assetDetails?.quantity || "0"} ${coin.coinDetails?.symbol?.toUpperCase()}`}
                    </span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Order Type</span>
                    <span className="text-gray-200">Market Order</span>
                </div>
            </div>

            {/* Validation Message */}
            {isInsufficient && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs py-2 px-4 rounded-lg text-center animate-pulse">
                    Insufficient {orderType === "BUY" ? "wallet balance" : "quantity"} to {orderType.toLowerCase()}
                </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3 pt-2">
                <Button
                    disabled={isInsufficient || !amount}
                    onClick={handleBuyCrypto}
                    className={cn(
                        "w-full py-7 text-xl font-bold rounded-xl transition-all active:scale-[0.98]",
                        orderType === "BUY" 
                            ? "bg-green-600 hover:bg-green-700" 
                            : "bg-red-600 hover:bg-red-700"
                    )}
                >
                    {orderType} {coin.coinDetails?.symbol?.toUpperCase()}
                </Button>

                <Button
                    variant="ghost"
                    className="w-full text-gray-400 hover:text-white hover:bg-white/5 gap-2"
                    onClick={() => setOrderType(orderType === "BUY" ? "SELL" : "BUY")}
                >
                    <ArrowUpDown size={14} />
                    Switch to {orderType === "BUY" ? "Sell" : "Buy"}
                </Button>
            </div>
        </div>
    )
}

export default TreadingForm;