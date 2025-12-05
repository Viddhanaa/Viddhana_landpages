"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Shield,
  Percent,
  TrendingDown,
  Calendar,
  ToggleLeft,
  ToggleRight,
  AlertTriangle,
  Save,
  X,
  Info,
  DollarSign,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CopyTradingSettings, AssetType, ASSET_TYPES } from "@/lib/types/social";

export interface CopyTradingSettingsProps {
  traderId: string;
  traderName: string;
  settings?: Partial<CopyTradingSettings>;
  onSave?: (settings: CopyTradingSettings) => void;
  onCancel?: () => void;
  className?: string;
}

const defaultSettings: CopyTradingSettings = {
  enabled: true,
  traderId: "",
  maxPerTrade: 5,
  maxAllocation: 15,
  enableRiskFilter: true,
  riskLevel: "moderate",
  allowedAssets: ["cryptocurrency", "tokenized-stocks", "real-estate"],
  stopLossPercentage: 10,
  dailyTradeLimit: 10,
  autoCopyNewTrades: true,
  copyOnlyProfitable: false,
  minTradeSize: 10,
  maxTradeSize: 1000,
};

export function CopyTradingSettingsPanel({
  traderId,
  traderName,
  settings: initialSettings,
  onSave,
  onCancel,
  className,
}: CopyTradingSettingsProps) {
  const [settings, setSettings] = useState<CopyTradingSettings>({
    ...defaultSettings,
    ...initialSettings,
    traderId,
  });
  const [hasChanges, setHasChanges] = useState(false);

  const updateSettings = <K extends keyof CopyTradingSettings>(
    key: K,
    value: CopyTradingSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const toggleAsset = (asset: AssetType) => {
    const newAssets = settings.allowedAssets.includes(asset)
      ? settings.allowedAssets.filter((a) => a !== asset)
      : [...settings.allowedAssets, asset];
    updateSettings("allowedAssets", newAssets);
  };

  const handleSave = () => {
    onSave?.(settings);
  };

  return (
    <Card variant="elevated" className={cn("max-w-2xl", className)}>
      <CardHeader
        title="Copy Trading Settings"
        subtitle={`Configure guardrails for copying ${traderName}`}
        action={
          <Badge variant="wealth">
            <Shield className="w-3 h-3 mr-1" />
            Guardrails
          </Badge>
        }
      />

      <CardContent className="space-y-6">
        {/* Enable/Disable Toggle */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
          <div className="flex items-center gap-3">
            {settings.enabled ? (
              <ToggleRight className="w-8 h-8 text-[#00C853]" />
            ) : (
              <ToggleLeft className="w-8 h-8 text-neutral-400" />
            )}
            <div>
              <p className="font-medium text-neutral-900 dark:text-neutral-100">
                Copy Trading Active
              </p>
              <p className="text-sm text-neutral-500">
                {settings.enabled
                  ? "You will automatically copy trades"
                  : "Copy trading is paused"}
              </p>
            </div>
          </div>
          <Button
            variant={settings.enabled ? "primary" : "secondary"}
            size="sm"
            onClick={() => updateSettings("enabled", !settings.enabled)}
          >
            {settings.enabled ? "Enabled" : "Disabled"}
          </Button>
        </div>

        {/* Per-Trade Limit */}
        <SettingSection
          icon={Percent}
          title="Max Per Trade"
          description="Maximum percentage of your portfolio per copied trade"
          tooltip="This limits your exposure on any single trade"
        >
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={settings.maxPerTrade}
              onChange={(e) => updateSettings("maxPerTrade", parseFloat(e.target.value))}
              className="flex-1 h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#9C27B0]"
            />
            <div className="w-20 text-center">
              <span className="text-2xl font-bold text-[#9C27B0]">
                {settings.maxPerTrade}%
              </span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-neutral-500 mt-1">
            <span>Conservative (1%)</span>
            <span>Aggressive (10%)</span>
          </div>
        </SettingSection>

        {/* Max Allocation */}
        <SettingSection
          icon={DollarSign}
          title="Max Allocation to Trader"
          description="Maximum total portfolio percentage allocated to this trader"
          tooltip="Limits your total exposure to one trader's strategies"
        >
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={settings.maxAllocation}
              onChange={(e) => updateSettings("maxAllocation", parseInt(e.target.value))}
              className="flex-1 h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#9C27B0]"
            />
            <div className="w-20 text-center">
              <span className="text-2xl font-bold text-[#9C27B0]">
                {settings.maxAllocation}%
              </span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-neutral-500 mt-1">
            <span>5%</span>
            <span>25%</span>
          </div>
        </SettingSection>

        {/* Risk Filter */}
        <SettingSection
          icon={Shield}
          title="Risk Filter"
          description="Filter trades based on risk assessment"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                Enable Risk Filter
              </span>
              <button
                onClick={() =>
                  updateSettings("enableRiskFilter", !settings.enableRiskFilter)
                }
                className={cn(
                  "w-12 h-6 rounded-full transition-colors duration-200",
                  settings.enableRiskFilter
                    ? "bg-[#9C27B0]"
                    : "bg-neutral-300 dark:bg-neutral-600"
                )}
              >
                <motion.div
                  className="w-5 h-5 bg-white rounded-full shadow-md"
                  animate={{ x: settings.enableRiskFilter ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {settings.enableRiskFilter && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex gap-2"
              >
                {(["conservative", "moderate", "aggressive"] as const).map((level) => (
                  <Button
                    key={level}
                    variant={settings.riskLevel === level ? "primary" : "outline"}
                    size="sm"
                    onClick={() => updateSettings("riskLevel", level)}
                    className={cn(
                      settings.riskLevel === level &&
                        "bg-[#9C27B0] hover:bg-[#7B1FA2] border-[#9C27B0]"
                    )}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </Button>
                ))}
              </motion.div>
            )}
          </div>
        </SettingSection>

        {/* Asset Type Filters */}
        <SettingSection
          icon={Settings}
          title="Asset Type Filters"
          description="Choose which asset types to copy"
        >
          <div className="flex flex-wrap gap-2">
            {ASSET_TYPES.map((asset) => (
              <Badge
                key={asset.value}
                variant={
                  settings.allowedAssets.includes(asset.value)
                    ? "wealth"
                    : "neutral"
                }
                className="cursor-pointer transition-all duration-200"
                onClick={() => toggleAsset(asset.value)}
              >
                {asset.label}
              </Badge>
            ))}
          </div>
        </SettingSection>

        {/* Stop Loss */}
        <SettingSection
          icon={TrendingDown}
          title="Stop Loss"
          description="Automatically close positions at this loss percentage"
        >
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={settings.stopLossPercentage}
              onChange={(e) =>
                updateSettings("stopLossPercentage", parseInt(e.target.value))
              }
              className="flex-1 h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#F44336]"
            />
            <div className="w-20 text-center">
              <span className="text-2xl font-bold text-[#F44336]">
                -{settings.stopLossPercentage}%
              </span>
            </div>
          </div>
        </SettingSection>

        {/* Daily Trade Limit */}
        <SettingSection
          icon={Calendar}
          title="Daily Trade Limit"
          description="Maximum number of trades to copy per day"
        >
          <div className="flex items-center gap-4">
            <input
              type="number"
              min={1}
              max={50}
              value={settings.dailyTradeLimit}
              onChange={(e) =>
                updateSettings("dailyTradeLimit", parseInt(e.target.value) || 1)
              }
              className={cn(
                "w-24 px-3 py-2 rounded-lg text-center text-lg font-bold",
                "bg-neutral-100 dark:bg-neutral-800",
                "border border-neutral-200 dark:border-neutral-700",
                "text-neutral-900 dark:text-neutral-100",
                "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50"
              )}
            />
            <span className="text-neutral-500">trades per day</span>
          </div>
        </SettingSection>

        {/* Additional Options */}
        <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
          <ToggleOption
            label="Auto-copy new trades"
            description="Automatically copy when trader opens new positions"
            checked={settings.autoCopyNewTrades}
            onChange={(checked) => updateSettings("autoCopyNewTrades", checked)}
          />
          <ToggleOption
            label="Copy only profitable trades"
            description="Only copy trades that are currently in profit"
            checked={settings.copyOnlyProfitable}
            onChange={(checked) => updateSettings("copyOnlyProfitable", checked)}
          />
        </div>

        {/* Warning */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-[#FFD600]/10 border border-[#FFD600]/30">
          <AlertTriangle className="w-5 h-5 text-[#B8860B] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-[#B8860B]">Risk Warning</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Copy trading involves risk. Past performance is not indicative of
              future results. Only invest what you can afford to lose.
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter align="between">
        <Button variant="ghost" onClick={onCancel} leftIcon={<X className="w-4 h-4" />}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={!hasChanges}
          leftIcon={<Save className="w-4 h-4" />}
          className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
        >
          Save Settings
        </Button>
      </CardFooter>
    </Card>
  );
}

// Helper Components
interface SettingSectionProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  tooltip?: string;
  children: React.ReactNode;
}

function SettingSection({
  icon: Icon,
  title,
  description,
  tooltip,
  children,
}: SettingSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#9C27B0]/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
              {title}
            </h4>
            {tooltip && (
              <div className="group relative">
                <Info className="w-4 h-4 text-neutral-400 cursor-help" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-neutral-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                  {tooltip}
                </div>
              </div>
            )}
          </div>
          <p className="text-sm text-neutral-500">{description}</p>
        </div>
      </div>
      <div className="ml-13">{children}</div>
    </div>
  );
}

interface ToggleOptionProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleOption({ label, description, checked, onChange }: ToggleOptionProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="font-medium text-neutral-900 dark:text-neutral-100">{label}</p>
        <p className="text-sm text-neutral-500">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          "w-12 h-6 rounded-full transition-colors duration-200",
          checked ? "bg-[#9C27B0]" : "bg-neutral-300 dark:bg-neutral-600"
        )}
      >
        <motion.div
          className="w-5 h-5 bg-white rounded-full shadow-md"
          animate={{ x: checked ? 26 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}

export default CopyTradingSettingsPanel;
