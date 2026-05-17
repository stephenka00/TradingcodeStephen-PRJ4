import React from "react";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { paymentHandler } from "../../State/Wallet/Action";
import { cn } from "@/lib/utils"; // Giả sử bạn có hàm cn của shadcn

const TopupForm = () => {
  const [amount, setAmount] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState("STRIPE");
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setAmount(e.target.value);
  };

  const handleSubmit = () => {
    dispatch(paymentHandler({
      jwt: localStorage.getItem("jwt"),
      paymentMethod,
      amount
    }));
  };

  return (
    <div className="pt-2 space-y-8">
      {/* Input Amount Section */}
      <div className="space-y-3">
        <Label className="text-gray-400 text-sm font-medium">Enter Amount</Label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-semibold text-gray-500">$</span>
          <Input
            onChange={handleChange}
            value={amount}
            type="number"
            className="pl-10 py-8 text-2xl font-bold border-gray-800 bg-black/20 focus:border-orange-500 transition-all"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Payment Method Section */}
      <div className="space-y-4">
        <Label className="text-gray-400 text-sm font-medium">Select Payment Method</Label>
        
        <RadioGroup
          value={paymentMethod}
          onValueChange={setPaymentMethod}
          className="grid grid-cols-2 gap-4"
        >
          {/* Razorpay Option */}
          <Label
            htmlFor="razorpay"
            className={cn(
              "flex flex-col items-center justify-center space-y-3 border-2 p-4 rounded-xl cursor-pointer transition-all hover:bg-white/5",
              paymentMethod === "RAZORPAY" ? "border-orange-500 bg-orange-500/10" : "border-gray-800"
            )}
          >
            <RadioGroupItem value="RAZORPAY" id="razorpay" className="sr-only" />
            <div className="h-8 flex items-center justify-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg"
                alt="Razorpay"
                className="w-24 brightness-100"
              />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider">Razorpay</span>
          </Label>

          {/* Stripe Option */}
          <Label
            htmlFor="stripe"
            className={cn(
              "flex flex-col items-center justify-center space-y-3 border-2 p-4 rounded-xl cursor-pointer transition-all hover:bg-white/5",
              paymentMethod === "STRIPE" ? "border-orange-500 bg-orange-500/10" : "border-gray-800"
            )}
          >
            <RadioGroupItem value="STRIPE" id="stripe" className="sr-only" />
            <div className="h-8 flex items-center justify-center">
              <img
                className="w-16"
                src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg"
                alt="Stripe"
              />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider">Stripe</span>
          </Label>
        </RadioGroup>
      </div>

      {/* Submit Button */}
      <Button 
        onClick={handleSubmit} 
        className="w-full py-7 text-lg font-bold bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-900/20 transition-all active:scale-[0.98]"
      >
        Confirm Deposit
      </Button>

      <p className="text-center text-xs text-gray-500">
        Secure encrypted payment. Funds are usually credited instantly.
      </p>
    </div>
  );
};

export default TopupForm;