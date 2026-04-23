import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface Schedule {
  id: string;
  subjectName: string;
  lecturerName: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  roomLocation: string;
  notes: string;
}

export const SchedulePage = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await api.get('/schedules');
      setSchedules(response.data);
    } catch (error) {
      toast.error('Failed to load schedules');
    } finally {
      setLoading(false);
    }
  };

  const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Jadwal Kuliah</h1>
        <p className="text-gray-600 mt-2">Jadwal kuliah mingguan FK UNP 2025</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {days.map((day) => {
            const daySchedules = schedules.filter((s) => s.dayOfWeek === day);
            if (daySchedules.length === 0) return null;

            return (
              <div key={day} className="bg-white rounded-lg shadow">
                <div className="bg-primary text-white px-6 py-3 rounded-t-lg">
                  <h2 className="text-xl font-semibold capitalize">{day}</h2>
                </div>
                <div className="p-6 space-y-4">
                  {daySchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="border border-secondary rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-800">
                            {schedule.subjectName}
                          </h3>
                          <p className="text-gray-600 mt-1">
                            {schedule.lecturerName}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span>
                              ⏰ {schedule.startTime} - {schedule.endTime}
                            </span>
                            <span>📍 {schedule.roomLocation}</span>
                          </div>
                          {schedule.notes && (
                            <p className="text-sm text-gray-500 mt-2">
                              📝 {schedule.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
