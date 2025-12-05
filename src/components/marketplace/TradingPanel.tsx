"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, ArrowDownUp, AlertCircle, Check, Loader2 } from "lucide-react";
import { RWAAsset, TradeOrder } from "@/lib/types/rwa";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

interface TradingPanelProps {
  asset: RWAAsset;
  walletBalance?: number;
  onTrade?: (order: Partial<TradeOrder>) => Promise<void>;
}

type TradeType = "buy" | "sell";

export const TradingPanel: React.FC<TradingPanelProps> = ({
  asset,
  walletBalance = 10000,
  onTrade,
}) => {
  const [tradeType, setTradeType] = useState<TradeType>("buy");
  const [amount, setAmount] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const numericAmount = parseFloat(amount) || 0;
  const feePercentage = 0.5; // 0.5% fee
  const fee = numericAmount * asset.price * (feePercentage / 100);
  const totalValue = numericAmount * asset.price;
  const totalWithFee = tradeType === "buy" ? totalValue + fee : totalValue - fee;
  const youWillReceive = tradeType === "buy" ? numericAmount : totalValue - fee;

  const maxBuyAmount = Math.floor(walletBalance / asset.price);
  const maxSellAmount = 100; // Mock holding amount

  const handleMaxClick = () => {
    const max = tradeType === "buy" ? maxBuyAmount : maxSellAmount;
    setAmount(max.toString());
    setError(null);
  };

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setError(null);
    setSuccess(false);
  };

  const handleTrade = async () => {
    if (numericAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (tradeType === "buy" && totalWithFee > walletBalance) {
      setError("Insufficient balance");
      return;
    }

    if (tradeType === "sell" && numericAmount > maxSellAmount) {
      setError("Insufficient tokens to sell");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await onTrade?.({
        assetId: asset.id,
        type: tradeType,
        amount: numericAmount,
        pricePerToken: asset.price,
        totalValue,
        fee,
        feePercentage,
      });

      setSuccess(true);
      setAmount("");

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Transaction failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <ArrowDownUp className="w-5 h-5 text-[#9C27B0]" />
          Trade {asset.symbol}
        </h3>
      </div>

      {/* Trade Type Toggle */}
      <div className="p-4">
        <div className="flex bg-neutral-800 rounded-lg p-1">
          {(["buy", "sell"] as TradeType[]).map((type) => (
            <button
              key={type}
              onClick={() => {
                setTradeType(type);
                setAmount("");
                setError(null);
                setSuccess(false);
              }}
              className={cn(
                "flex-1 py-2.5 rounded-md text-sm font-medium transition-all",
                tradeType === type
                  ? type === "buy"
                    ? "bg-[#4CAF50] text-white"
                    : "bg-red-500 text-white"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {type === "buy" ? "Buy" : "Sell"}
            </button>
          ))}
        </div>
      </div>

      {/* Wallet Balance */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between py-3 px-4 bg-neutral-800/50 rounded-lg">
          <div className="flex items-center gap-2 text-neutral-400">
            <Wallet className="w-4 h-4" />
            <span className="text-sm">
              {tradeType === "buy" ? "Available Balance" : "Your Holdings"}
            </span>
          </div>
          <span className="text-white font-medium">
            {tradeType === "buy"
              ? `$${walletBalance.toLocaleString()}`
              : `${maxSellAmount} ${asset.symbol}`}
          </span>
        </div>
      </div>

      {/* Amount Input */}
      <div className="px-4 pb-4">
        <div className="space-y-2">
          <label className="text-sm text-neutral-400">Amount ({asset.symbol})</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={cn(
                "w-full px-4 py-3 pr-20 bg-neutral-800 border rounded-lg text-white text-lg font-medium",
                "focus:outline-none transition-colors",
                error
                  ? "border-red-500 focus:border-red-500"
                  : "border-neutral-700 focus:border-[#9C27B0]"
              )}
            />
            <button
              onClick={handleMaxClick}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 rounded bg-[#9C27B0]/20 text-[#9C27B0] text-sm font-medium hover:bg-[#9C27B0]/30 transition-colors"
            >
              MAX
            </button>
          </div>
        </div>
      </div>

      {/* Price Display */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between py-2">
          <span className="text-sm text-neutral-400">Price per token</span>
          <span className="text-white font-medium">
            ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Fee Breakdown */}
      <div className="px-4 pb-4 space-y-2">
        <div className="border-t border-neutral-800 pt-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-400">Subtotal</span>
            <span className="text-white">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-400">Platform Fee ({feePercentage}%)</span>
            <span className="text-neutral-400">
              ${fee.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
            <span className="text-neutral-300 font-medium">
              {tradeType === "buy" ? "Total Cost" : "You Will Receive"}
            </span>
            <span className="text-white text-lg font-bold">
              {tradeType === "buy"
                ? `$${totalWithFee.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
                : `$${youWillReceive.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
            </span>
          </div>
        </div>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="px-4 pb-4"
          >
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="px-4 pb-4"
          >
            <div className="flex items-center gap-2 p-3 bg-[#4CAF50]/10 border border-[#4CAF50]/20 rounded-lg text-[#4CAF50] text-sm">
              <Check className="w-4 h-4 flex-shrink-0" />
              Transaction successful!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Button */}
      <div className="p-4 pt-0">
        <Button
          fullWidth
          size="lg"
          onClick={handleTrade}
          disabled={numericAmount <= 0 || isLoading}
          className={cn(
            "font-semibold",
            tradeType === "buy"
              ? "bg-[#4CAF50] hover:bg-[#43A047]"
              : "bg-red-500 hover:bg-red-600"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Processing...
            </>
          ) : (
            `${tradeType === "buy" ? "Buy" : "Sell"} ${asset.symbol}`
          )}
        </Button>
      </div>

      {/* Disclaimer */}
      <div className="px-4 pb-4">
        <p className="text-xs text-neutral-500 text-center">
          By trading, you agree to our Terms of Service. All transactions are final.
        </p>
      </div>
    </div>
  );
};

export default TradingPanel;
