export type BillingCycle = "weekly" | "monthly" | "quarterly" | "semiannual" | "yearly";

export interface Profile { id: string; full_name: string | null; currency: string; created_at: string; updated_at: string; }

export interface UserPreferences {
  user_id: string; push_enabled: boolean; notify_payments: boolean; notify_returns: boolean; notify_warranties: boolean;
  notify_documents: boolean; notify_promotions: boolean; notify_savings: boolean; reminder_days: number;
}

export interface Subscription {
  id: string; user_id: string; name: string; price: number; billing_cycle: BillingCycle; category: string;
  next_payment_date: string | null; started_at: string | null; status: "active" | "paused" | "cancelled";
  last_used_at: string | null; notes: string | null; created_at: string; updated_at: string;
}

export interface SubscriptionPayment { id: string; subscription_id: string; user_id: string; amount: number; paid_at: string; note: string | null; created_at: string; }

export interface Purchase {
  id: string; user_id: string; product_name: string; store_name: string | null; price: number; purchase_date: string;
  category: string; photo_path: string | null; barcode: string | null; notes: string | null; created_at: string; updated_at: string;
}

export type DocumentKind = "receipt" | "invoice" | "other";
export interface ReceiptItem { name: string; price?: number | null; }
export interface ReceiptExtraction {
  store_name: string | null; document_date: string | null; total: number | null; currency: string | null; items: ReceiptItem[];
  category: string | null; warranty_info: string | null; return_policy_info: string | null; document_kind: DocumentKind;
  confidence: number | null; warnings: string[];
}
export interface SavedDocument {
  id: string; user_id: string; purchase_id: string | null; kind: DocumentKind; title: string; store_name: string | null;
  document_date: string | null; amount: number | null; file_path: string; mime_type: string | null; file_size: number | null;
  status: "uploaded" | "processed" | "confirmed"; ai_extract: ReceiptExtraction | null; created_at: string; updated_at: string;
}

export type WarrantyType = "legal" | "commercial" | "extended" | "unknown";
export interface Warranty {
  id: string; user_id: string; purchase_id: string | null; product_name: string; store_name: string | null; purchase_date: string;
  warranty_type: WarrantyType; duration_months: number | null; end_date: string | null; source_label: string | null; source_url: string | null;
  is_user_confirmed: boolean; notes: string | null; created_at: string; updated_at: string;
}

export type ReturnSourceType = "merchant_confirmed" | "merchant_policy" | "legal" | "unknown";
export interface ReturnDeadline {
  id: string; user_id: string; purchase_id: string; product_name?: string; purchase_date: string; deadline_date: string;
  window_days: number | null; source_type: ReturnSourceType; source_label: string | null; source_url: string | null;
  is_user_confirmed: boolean; notes: string | null; created_at: string; updated_at: string;
}

export type NotificationCategory = "payment" | "return" | "warranty" | "document" | "promo" | "saving" | "system";
export interface AppNotification {
  id: string; user_id: string; category: NotificationCategory; title: string; body: string; link: string | null;
  due_date: string | null; is_read: boolean; created_at: string;
}

export interface Promotion {
  id: string; title: string; merchant: string | null; description: string; category: string; discount_label: string | null;
  url: string | null; promo_code: string | null; starts_at: string | null; ends_at: string | null; is_verified: boolean;
  is_demo: boolean; source_url: string | null; created_at: string;
}

export interface SavingSuggestion {
  id: string; title: string; description: string; monthly_saving: number; yearly_saving: number;
  action_link?: string; action_label?: string; origin: "rules" | "ai";
}
