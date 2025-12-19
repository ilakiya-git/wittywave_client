const AdminDashBoard = () => {
  return (
    <section className="min-h-screen bg-gray-100 px-10 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">
          Admin Overview
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Quick statistics of the platform
        </p>
      </header>

      <div className="flex flex-wrap gap-6">
        <div className="flex-1 min-w-[220px] bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wide opacity-80">
            Total Memes
          </p>
          <h2 className="text-4xl font-bold mt-2">1,234</h2>
        </div>

        <div className="flex-1 min-w-[220px] bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wide opacity-80">
            Active Users
          </p>
          <h2 className="text-4xl font-bold mt-2">567</h2>
        </div>

        <div className="flex-1 min-w-[220px] bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm uppercase tracking-wide opacity-80">
            Downloads
          </p>
          <h2 className="text-4xl font-bold mt-2">8,901</h2>
        </div>
      </div>
    </section>
  );
};

export default AdminDashBoard;
