import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import { LayoutDashboard, List, PlusCircle, Wallet } from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center px-6 py-4 transition-all duration-300 group ${isActive
        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg'
        : 'text-slate-500 hover:bg-slate-50 hover:text-violet-600'
        }`}
    >
      <Icon className={`mr-3 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : ''}`} size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-2xl hidden md:flex flex-col z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2 rounded-xl shadow-lg">
            <Wallet className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600">
            FinApp
          </h1>
        </div>

        <nav className="mt-6 flex-1">
          <SidebarLink to="/" icon={LayoutDashboard} label="Dashboard" />
          <SidebarLink to="/transactions" icon={List} label="Transactions" />
          <SidebarLink to="/add" icon={PlusCircle} label="Add Transaction" />
        </nav>

        <div className="p-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-4 text-white shadow-xl">
            <p className="text-xs text-slate-400 mb-1">Current User</p>
            <p className="font-semibold">Ramdan</p>
          </div>
        </div>
      </aside>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-lg border-t border-slate-200 flex justify-around p-4 z-50 shadow-lg">
        <Link to="/" className="flex flex-col items-center text-slate-500 hover:text-violet-600 transition-colors">
          <LayoutDashboard size={24} />
        </Link>
        <Link to="/transactions" className="flex flex-col items-center text-slate-500 hover:text-violet-600 transition-colors">
          <List size={24} />
        </Link>
        <Link to="/add" className="flex flex-col items-center text-violet-600">
          <div className="bg-violet-100 p-2 rounded-full">
            <PlusCircle size={24} />
          </div>
        </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Header Background */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-50 to-slate-50 -z-10" />

        <div className="p-8 md:p-12 mb-20 md:mb-0 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<TransactionList />} />
            <Route path="/add" element={<TransactionForm />} />
            <Route path="/edit/:id" element={<TransactionForm />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
