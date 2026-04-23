export const DashboardPage = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">Total Tugas</h3>
          <p className="text-3xl font-bold text-primary mt-2">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">Kas Terkumpul</h3>
          <p className="text-3xl font-bold text-success mt-2">Rp 5.000.000</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700">Pengumuman</h3>
          <p className="text-3xl font-bold text-accent mt-2">3</p>
        </div>
      </div>
    </div>
  );
};
