"use client";
import { useState } from "react";
import { Plus, Download } from "lucide-react";
import { Transaction } from "@/types";
import { useAuth } from "@/context/AuthContext";
import TransactionFilters from "@/app/components/transactions/TransactionFilters";
import TransactionTable from "@/app/components/transactions/TransactionTable";
import AddTransactionModal from "@/app/components/transactions/AddTransactionModal";
import Button from "@/app/components/ui/Button";
import { useTransactionUtils } from "@/app/hooks/useTransactions";

export default function TransactionsPage() {
  const { userType } = useAuth();
  const isAdmin = userType === "admin";
  const { exportToCSV, exportToJSON } = useTransactionUtils();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const handleEdit = (t: Transaction) => {
    setEditingTransaction(t);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <>
      <div className="space-y-4">

        {/* Page header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-white font-semibold text-base">All Transactions</h2>
            <p className="text-white/30 text-xs mt-0.5">
              {isAdmin ? "Admin — you can add, edit, delete" : "Viewer — read only"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Export buttons */}
            <Button
              variant="ghost"
              onClick={exportToCSV}
              icon={<Download size={13} />}
            >
              CSV
            </Button>
            <Button
              variant="ghost"
              onClick={exportToJSON}
              icon={<Download size={13} />}
            >
              JSON
            </Button>

            {/* Admin only — Add button */}
            {isAdmin && (
              <Button
                variant="primary"
                onClick={() => setModalOpen(true)}
                icon={<Plus size={14} />}
              >
                Add Transaction
              </Button>
            )}
          </div>
        </div>

        {/* Filters */}
        <TransactionFilters />

        {/* Table */}
        <TransactionTable onEdit={handleEdit} />
      </div>

      {/* Modal — Admin only */}
      {isAdmin && (
        <AddTransactionModal
          isOpen={modalOpen}
          onClose={handleModalClose}
          editingTransaction={editingTransaction}
        />
      )}
    </>
  );
}