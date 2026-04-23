import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  attachmentUrl?: string;
}

export const AssignmentPage = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.get('/assignments');
      setAssignments(response.data);
    } catch (error) {
      toast.error('Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Tugas</h1>
        <p className="text-gray-600 mt-2">Daftar tugas dan deadline</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                    {assignment.subject}
                  </span>
                  {isOverdue(assignment.dueDate) && (
                    <span className="px-3 py-1 bg-error-100 text-error-700 text-sm rounded-full">
                      Overdue
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {assignment.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {assignment.description}
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span>📅 Deadline: {formatDate(assignment.dueDate)}</span>
                </div>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary-600 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && assignments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Belum ada tugas</p>
        </div>
      )}
    </div>
  );
};
