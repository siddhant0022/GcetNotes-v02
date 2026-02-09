import { motion } from 'framer-motion';

export const Dashboard = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Total Notes</h3>
          <p className="text-3xl font-bold gradient-text">-</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Pending Approval</h3>
          <p className="text-3xl font-bold text-yellow-500">-</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-green-500">-</p>
        </div>
      </div>
    </div>
  </div>
);

export const Pending = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Pending Approvals</h1>
      <p className="text-gray-600 dark:text-gray-400">List of notes waiting for approval</p>
    </div>
  </div>
);

export const Users = () => (
  <div className="min-h-screen pt-20 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">User Management</h1>
      <p className="text-gray-600 dark:text-gray-400">Manage platform users</p>
    </div>
  </div>
);
