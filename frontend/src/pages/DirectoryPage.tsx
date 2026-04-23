import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface User {
  id: string;
  fullName: string;
  email: string;
  nim: string;
  photoUrl?: string;
  role: string;
}

export const DirectoryPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.nim.includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
      case 'moderator':
        return 'bg-primary text-white';
      case 'bendahara':
        return 'bg-success text-white';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Direktori Kelas</h1>
        <p className="text-gray-600 mt-2">Daftar mahasiswa FK UNP 2025</p>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari nama, NIM, atau email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-96 px-4 py-2 border border-secondary rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  {user.photoUrl ? (
                    <img
                      src={user.photoUrl}
                      alt={user.fullName}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl text-primary font-bold">
                      {user.fullName.charAt(0)}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-1">
                  {user.fullName}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{user.nim}</p>
                <span
                  className={`px-3 py-1 text-xs rounded-full ${getRoleBadgeColor(user.role)}`}
                >
                  {user.role}
                </span>
                <p className="text-sm text-gray-500 mt-3 text-center break-all">
                  {user.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Tidak ada hasil yang ditemukan</p>
        </div>
      )}
    </div>
  );
};
