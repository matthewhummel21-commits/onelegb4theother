"use client";

import { useState } from "react";
import { HoneypotField } from "@/components/honeypot-field";
import { PAIR_COST_DOLLARS } from "@/lib/site";

const PRESET_AMOUNTS = [20, 35, 50, 100, 500, 1000];

export function DonateForm() {
  const [mode, setMode] = useState<"monthly" | "once">("monthly");
  const [selected, setSelected] = useState<number | null>(PAIR_COST_DOLLARS);
  const [custom, setCustom] = useState("");
  const [donating, setDonating] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");

  const finalAmount = custom ? parseFloat(custom) : selected;

  const handleDonate = async () => {
    if (!finalAmount || isNaN(Number(finalAmount)) || donating) return;
    setDonating(true);
    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: finalAmount, mode, company_website: companyWebsite }),
      });
      const data = await res.json();
      if (data.url) window.location.assign(data.url);
      else alert("Something went wrong. Please try again.");
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setDonating(false);
    }
  };

  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-[5px] border border-[#1C2E4A]/15 bg-white p-1.5">
        {(["monthly", "once"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setMode(value);
              setSelected(PAIR_COST_DOLLARS);
              setCustom("");
            }}
            className={`h-12 rounded-[4px] text-base font-semibold ${
              mode === value ? "bg-[#1C2E4A] text-white" : "text-[#1C2E4A] hover:bg-[#F7F4ED]"
            }`}
          >
            {value === "monthly" ? "Monthly" : "One Time"}
          </button>
        ))}
      </div>

      {mode === "monthly" && (
        <p className="mb-5 text-center text-sm text-[#3d4654]">
          Monthly donors are the backbone of our mission. <strong>Cancel anytime.</strong>
        </p>
      )}

      <div className="mb-4 grid grid-cols-3 gap-3">
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => {
              setSelected(amount);
              setCustom("");
            }}
            className={`h-[52px] rounded-[5px] border text-base font-semibold ${
              selected === amount && !custom
                ? "border-[#B22234] bg-[#B22234] text-white"
                : "border-[#1C2E4A]/20 bg-white text-[#171A1D] hover:border-[#B22234]"
            }`}
          >
            ${amount}
          </button>
        ))}
      </div>

      <label className="relative mb-6 block">
        <span className="sr-only">Custom amount</span>
        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#3d4654]">$</span>
        <input
          type="number"
          placeholder="Custom amount"
          value={custom}
          onChange={(event) => {
            setCustom(event.target.value);
            setSelected(null);
          }}
          className="h-[52px] w-full rounded-[5px] border border-[#1C2E4A]/20 bg-white pl-10 pr-4 text-base text-[#171A1D]"
        />
      </label>

      {finalAmount && !isNaN(finalAmount) && (
        <p className="mb-6 border border-[#1C2E4A]/10 bg-white px-5 py-4 text-sm text-[#171A1D]">
          Your <strong>${finalAmount}</strong> goes directly to putting veterans on their feet. Thank you.
        </p>
      )}

      <HoneypotField value={companyWebsite} onChange={setCompanyWebsite} />

      <button
        type="button"
        className="btn btn-primary w-full"
        disabled={!finalAmount || isNaN(Number(finalAmount)) || donating}
        onClick={handleDonate}
      >
        {donating
          ? "Redirecting..."
          : finalAmount
            ? `Donate $${finalAmount}${mode === "monthly" ? "/mo" : ""}`
            : "Choose an Amount"}
      </button>

      <p className="mt-5 text-center text-xs text-[#3d4654]">
        Secure and encrypted · 501(c)(3) tax-deductible · Cancel anytime ·{" "}
        <a href="/donation-policy" className="underline">
          Donation and refund policy
        </a>
      </p>
    </div>
  );
}
