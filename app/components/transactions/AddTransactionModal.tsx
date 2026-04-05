"use client";
import { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { Transaction, NewTransactionInput } from "@/types";
import { CATEGORIES } from "@/lib/constants";
import { useTransactions } from "@/context/TransationContext";
import Button from "@/app/components/ui/Button";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingTransaction?: Transaction | null;
}

const EMPTY_FORM: NewTransactionInput = {
  title: "",
  amount: 0,
  type: "expense",
  category: "Food & Dining",
  date: new Date().toISOString().split("T")[0],
  note: "",
};

export default function AddTransactionModal({
  isOpen,
  onClose,
  editingTransaction,
}: AddTransactionModalProps) {
  const { addTransaction, editTransaction } = useTransactions();
  const [form, setForm] = useState<NewTransactionInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof NewTransactionInput, string>>>({});

  const isEditMode = !!editingTransaction;

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        title:    editingTransaction.title,
        amount:   editingTransaction.amount,
        type:     editingTransaction.type,
        category: editingTransaction.category,
        date:     editingTransaction.date,
        note:     editingTransaction.note ?? "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingTransaction, isOpen]);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.title.trim())   newErrors.title  = "Title is required";
    if (form.amount <= 0)     newErrors.amount = "Enter a valid amount";
    if (!form.date)           newErrors.date   = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (isEditMode && editingTransaction) {
      editTransaction(editingTransaction.id, form);
    } else {
      addTransaction(form);
    }
    onClose();
  };

  const set = (field: keyof NewTransactionInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: field === "amount" ? parseFloat(e.target.value) || 0 : e.target.value,
      }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  if (!isOpen) return null;

  return (
    // Backdrop - Soft blur
    <div
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4 transition-all"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl shadow-slate-900/20 overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">

        {/* Header - Simple & Clean */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-50">
          <div>
            <h3 className="text-slate-900 font-extrabold text-lg">
              {isEditMode ? "Edit Record" : "New Transaction"}
            </h3>
            <p className="text-slate-400 text-xs font-medium">Fill in the details below</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-5">

          {/* Type Toggle - Modern Segmented Control */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
            {(["expense", "income"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setForm((p) => ({ ...p, type: t }))}
                className={`
                  flex-1 py-2 text-xs font-bold rounded-xl capitalize transition-all duration-300
                  ${form.type === t
                    ? t === "income"
                      ? "bg-white text-emerald-600 shadow-sm"
                      : "bg-white text-red-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                  }
                `}
              >
                {t === "income" ? "Cash In" : "Cash Out"}
              </button>
            ))}
          </div>

          {/* Title */}
          <Field label="Description" error={errors.title}>
            <input
              type="text"
              placeholder="What was this for?"
              value={form.title}
              onChange={set("title")}
              className={inputCls(!!errors.title)}
            />
          </Field>

          {/* Amount + Date */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Amount (₹)" error={errors.amount}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
                <input
                  type="number"
                  min={0}
                  placeholder="0.00"
                  value={form.amount || ""}
                  onChange={set("amount")}
                  className={`${inputCls(!!errors.amount)} pl-7`}
                />
              </div>
            </Field>
            <Field label="Date" error={errors.date}>
              <input
                type="date"
                value={form.date}
                onChange={set("date")}
                className={inputCls(!!errors.date)}
              />
            </Field>
          </div>

          {/* Category */}
          <Field label="Category">
            <select
              value={form.category}
              onChange={set("category")}
              className={`${inputCls(false)} cursor-pointer appearance-none`}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          {/* Note */}
          <Field label="Additional Note">
            <textarea
              placeholder="Add some context..."
              value={form.note}
              onChange={set("note")}
              rows={2}
              className={`${inputCls(false)} resize-none`}
            />
          </Field>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-5 bg-slate-50/50 border-t border-slate-100">
          <Button variant="ghost" onClick={onClose} className="font-bold text-slate-500">
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            className={`px-8 py-2.5 rounded-xl font-bold ${form.type === 'income' ? 'bg-emerald-600' : 'bg-slate-900'}`}
          >
            {isEditMode ? "Update Transaction" : "Create Record"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Updated Light Helpers ────────────────────────────────────────

const inputCls = (hasError: boolean) => `
  w-full bg-white border rounded-xl px-4 py-2.5
  text-sm text-slate-900 font-semibold placeholder:text-slate-400
  focus:outline-none transition-all
  ${hasError
    ? "border-red-500 ring-4 ring-red-500/5"
    : "border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5"
  }
`;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5 group">
      <div className="flex justify-between items-center px-1">
        <label className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{label}</label>
        {error && (
          <div className="flex items-center gap-1 text-red-500 animate-pulse">
            <AlertCircle size={10} />
            <span className="text-[10px] font-bold">{error}</span>
          </div>
        )}
      </div>
      {children}
    </div>
  );
}