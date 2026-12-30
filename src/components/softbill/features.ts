import type { FeatureGroup } from "@/components/ui/FeatureIndex";

export const SOFTBILL_FEATURES: FeatureGroup[] = [
  { title: "Selling", items: ["Invoices, quotations, proformas, receipts", "Edit directly on the A4 sheet", "SoftBill AI, typed or spoken", "Barcode scanner and short codes", "Thermal and A4 printing, PDF", "Part payments and watermarks", "Warranty and item photos on lines", "Returns and exchanges"] },
  { title: "Customers and dues", items: ["Customer dashboard and history", "Credit limits", "Due ageing and collection", "Money receipts", "Statements in Bangla or English", "WhatsApp and SMS reminders", "Bill calendar with rescheduling"] },
  { title: "Stock and buying", items: ["Products and categories", "Stock ledger and adjustments", "Low stock and reorder", "Purchases and receiving", "Suppliers and statements", "Supplier payments"] },
  { title: "Money", items: ["Cash, bank and mobile wallets", "Expenses and budgets", "Payroll and payslips", "Day closing", "Dashboard and revenue", "18 reports with CSV"] },
  { title: "Team", items: ["Team chat", "Email center with invoice attachments", "Users, roles and permissions", "Page PIN", "Activity log", "Notifications"] },
  { title: "Your data", items: ["Works offline", "Multi-device sync", "Several companies per account", "Backup export and import", "Windows app and installable web app", "Support center and subscription page"] },
];
