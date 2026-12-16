"use client"

import { CreditCard } from "lucide-react"

export function PaymentsTab() {
  const gateways = [
    { name: "Stripe", supported: true },
    { name: "PayPal", supported: true },
    { name: "Paymob", supported: true },
    { name: "Fawry", supported: true },
    { name: "Vodafone Cash", supported: true },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#0C0C0F]">بوابات الدفع</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gateways.map((gateway) => (
          <div
            key={gateway.name}
            className="bg-[#F5F5F5] rounded-xl p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#2d8a4e]/20 rounded-lg">
                <CreditCard className="w-6 h-6 text-[#2d8a4e]" />
              </div>
              <div>
                <h3 className="font-bold text-[#0C0C0F]">{gateway.name}</h3>
                <p className="text-sm text-[#0C0C0F]/60">
                  {gateway.supported ? "متاح" : "غير متاح"}
                </p>
              </div>
            </div>
            <button className="text-sm text-[#2d8a4e] font-bold">إعداد</button>
          </div>
        ))}
      </div>

      <div className="text-center py-8 text-[#0C0C0F]/60">
        قريباً - إعداد بوابات الدفع
      </div>
    </div>
  )
}
