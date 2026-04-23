import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'pemasukan' | 'pengeluaran';
  amount: number;
  description: string;
  category: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  creator: {
    id: string;
    fullName: string;
  };
}

interface Summary {
  total_pemasukan: number;
  total_pengeluaran: number;
  saldo: number;
}

export const TreasuryPage = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary>({
    total_pemasukan: 0,
    total_pengeluaran: 0,
    saldo: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pemasukan' | 'pengeluaran'>('all');

  useEffect(() => {
    fetchData();
  }, [filter]);

  const fetchData = async () => {
    try {
      const [transactionsRes, summaryRes] = await Promise.all([
        api.get('/treasury/transactions', {
          params: filter !== 'all' ? { type: filter } : {},
        }),
        api.get('/treasury/summary', {
          params: { classId: 'default-class-id' }, // TODO: Get from context
        }),
      ]);

      setTransactions(transactionsRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      toast.error('Failed to load treasury data');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Kas Kelas</h1>
        <p className="text-gray-600 mt-2">Manajemen keuangan kelas</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Pemasukan</p>
              <p className="text-2xl font-bold text-success mt-1">
                {formatCurrency(summary.total_pemasukan)}
              </p>
            </div>
            <div className="bg-success-100 p-3 rounded-full">
              <TrendingUp className="text-success" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Pengeluaran</p>
              <p className="text-2xl font-bold text-error mt-1">
                {formatCurrency(summary.total_pengeluaran)}
              </p>
            </div>
            <div className="bg-error-100 p-3 rounded-full">
              <TrendingDown className="text-error" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Saldo</p>
              <p className="text-2xl font-bold text-primary mt-1">
                {formatCurrency(summary.saldo)}
              </p>
            </div>
            <div className="bg-primary-100 p-3 rounded-full">
              <Wallet className="text-primary" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('pemasukan')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'pemasukan'
                ? 'bg-success text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pemasukan
          </button>
          <button
            onClick={() => setFilter('pengeluaran')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'pengeluaran'
                ? 'bg-error text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pengeluaran
          </button>
        </div>
      </div>

      {/* Transactions List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Riwayat Transaksi</h2>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="border border-secondary rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className={`p-2 rounded-full ${
                            transaction.type === 'pemasukan'
                              ? 'bg-success-100'
                              : 'bg-error-100'
                          }`}
                        >
                          <DollarSign
                            className={
                              transaction.type === 'pemasukan'
                                ? 'text-success'
                                : 'text-error'
                            }
                            size={20}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {transaction.description}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {transaction.category} • {formatDate(transaction.date)}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 ml-11">
                        Dibuat oleh: {transaction.creator.fullName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-xl font-bold ${
                          transaction.type === 'pemasukan'
                            ? 'text-success'
                            : 'text-error'
                        }`}
                      >
                        {transaction.type === 'pemasukan' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${getStatusBadge(
                          transaction.status
                        )}`}
                      >
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!loading && transactions.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">Belum ada transaksi</p>
        </div>
      )}
    </div>
  );
};
