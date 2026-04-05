import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useStore, Transaction } from '@/store/useStore';

const formSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  amount: z.coerce.number().positive('Amount must be positive'),
  category: z.string().min(1, 'Category is required'),
  type: z.enum(['Income', 'Expense']),
  description: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  entity?: Transaction | null;
}

export function TransactionModal({ isOpen, onClose, entity }: TransactionModalProps) {
  const { addTransaction, updateTransaction } = useStore();
  
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      type: 'Expense',
      date: new Date().toISOString().split('T')[0],
      amount: undefined,
      category: '',
      description: ''
    }
  });

  useEffect(() => {
    if (entity && isOpen) {
      setValue('date', entity.date);
      setValue('amount', entity.amount);
      setValue('category', entity.category);
      setValue('type', entity.type);
      setValue('description', entity.description || '');
    } else if (isOpen) {
      reset({
        type: 'Expense',
        date: new Date().toISOString().split('T')[0],
        amount: 0,
        category: '',
        description: ''
      });
    }
  }, [entity, isOpen, reset, setValue]);

  const onSubmit = (data: FormData) => {
    if (entity) {
      updateTransaction(entity.id, data);
      toast.success('Transaction updated successfully');
    } else {
      addTransaction(data);
      toast.success('Transaction added successfully');
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={entity ? 'Edit Transaction' : 'Add Transaction'}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Type</label>
            <select
              {...register('type')}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
            {errors.type && <p className="text-xs text-red-500">{errors.type.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Date</label>
            <Input type="date" {...register('date')} />
            {errors.date && <p className="text-xs text-red-500">{errors.date.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Amount</label>
          <Input type="number" step="0.01" placeholder="0.00" {...register('amount')} />
          {errors.amount && <p className="text-xs text-red-500">{errors.amount.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <Input placeholder="e.g. Groceries, Salary, Rent" {...register('category')} />
          {errors.category && <p className="text-xs text-red-500">{errors.category.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description (Optional)</label>
          <Input placeholder="Brief description..." {...register('description')} />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t mt-6">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">{entity ? 'Save Changes' : 'Add Transaction'}</Button>
        </div>
      </form>
    </Modal>
  );
}
