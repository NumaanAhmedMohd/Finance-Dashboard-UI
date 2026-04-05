import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, ArrowUpRight, ArrowDownRight, Edit2, Trash2 } from 'lucide-react';
import { useStore, Transaction } from '@/store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TransactionModal } from './TransactionModal';
import { toast } from 'sonner';

export function TransactionsList() {
  const { transactions, role, deleteTransaction } = useStore();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase()) || 
                            t.description?.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === 'All' || t.type === filterType;
      return matchesSearch && matchesType;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, search, filterType]);

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  const tableVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Card className="flex flex-col h-full border-none shadow-lg">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <CardTitle className="text-xl">Transactions</CardTitle>
          <p className="text-sm text-muted mt-1">Manage your income and expenses.</p>
        </div>
        {role === 'Admin' && (
          <Button onClick={() => { setEditingTx(null); setIsModalOpen(true); }} className="shrink-0 group">
            <Plus className="h-4 w-4 mr-2 transition-transform group-hover:rotate-90" />
            Add Transaction
          </Button>
        )}
      </CardHeader>
      
      <CardContent className="p-0 flex-1 flex flex-col min-h-0">
        <div className="p-4 flex flex-col sm:flex-row gap-4 border-b bg-muted/20">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <Input 
              placeholder="Search by category or description..." 
              className="pl-9 bg-card border-border/50 focus-visible:ring-primary/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="flex h-10 w-full md:w-[150px] rounded-md border border-border/50 bg-card pl-9 pr-3 py-2 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          {filteredTransactions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted gap-2">
              <ReceiptText className="h-10 w-10 opacity-20" />
              <p>No transactions found.</p>
            </div>
          ) : (
            <motion.div variants={tableVariants} initial="hidden" animate="show" className="rounded-xl border overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-muted font-medium text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3">Transaction</th>
                    <th className="px-4 py-3 hidden md:table-cell">Date</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3 hidden sm:table-cell">Status</th>
                    {role === 'Admin' && <th className="px-4 py-3 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <AnimatePresence>
                    {filteredTransactions.map((tx) => (
                      <motion.tr 
                        key={tx.id} 
                        variants={rowVariants}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="group hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-4 py-4">
                          <div className="font-medium text-foreground">{tx.category}</div>
                          {tx.description && <div className="text-xs text-muted mt-0.5 max-w-[200px] truncate">{tx.description}</div>}
                          <div className="md:hidden text-xs text-muted mt-1">{format(parseISO(tx.date), 'MMM dd, yyyy')}</div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <span className="text-muted">{format(parseISO(tx.date), 'MMM dd, yyyy')}</span>
                        </td>
                        <td className="px-4 py-4 font-medium">
                          <div className={`flex items-center ${tx.type === 'Income' ? 'text-emerald-500' : 'text-foreground'}`}>
                            {tx.type === 'Income' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />}
                            {tx.type === 'Income' ? '+' : '-'}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden sm:table-cell">
                          <Badge variant={tx.type === 'Income' ? 'success' : 'danger'}>
                            {tx.type}
                          </Badge>
                        </td>
                        {role === 'Admin' && (
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted hover:text-primary" onClick={() => handleEdit(tx)}>
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted hover:text-red-500" onClick={() => handleDelete(tx.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </CardContent>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        entity={editingTx} 
      />
    </Card>
  );
}

// Re-using ReceiptText here because we need it for empty state
import { ReceiptText } from 'lucide-react';
