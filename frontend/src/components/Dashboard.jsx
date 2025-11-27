import React, { useEffect, useState } from 'react';
import api from '../api';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const StatCard = ({ title, value, type }) => {
    const isIncome = type === 'income';
    const isExpense = type === 'expense';

    let gradient = 'from-blue-500 to-blue-600';
    let icon = <DollarSign className="text-white opacity-80" size={24} />;

    if (isIncome) {
        gradient = 'from-emerald-500 to-teal-500';
        icon = <TrendingUp className="text-white opacity-80" size={24} />;
    } else if (isExpense) {
        gradient = 'from-rose-500 to-pink-500';
        icon = <TrendingDown className="text-white opacity-80" size={24} />;
    }

    return (
        <div className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${gradient} shadow-lg text-white transform transition-transform hover:scale-105`}>
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium opacity-90 mb-1">{title}</p>
                    <h3 className="text-3xl font-bold">Rp {value.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    {icon}
                </div>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const [data, setData] = useState({
        total_income: 0,
        total_expense: 0,
        balance: 0,
        expense_by_category: {}
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await api.get('/transactions/dashboard');
            setData(response.data);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    const chartData = Object.keys(data.expense_by_category).map(key => ({
        name: key,
        value: data.expense_by_category[key]
    }));

    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981', '#3b82f6'];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>
                <p className="text-slate-500 mt-2">Welcome back, here's your financial summary.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Income" value={data.total_income} type="income" />
                <StatCard title="Total Expense" value={data.total_expense} type="expense" />
                <StatCard title="Current Balance" value={data.balance} type="balance" />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-violet-600 rounded-full"></span>
                    Expense Breakdown
                </h3>
                <div className="h-80 w-full">
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => `Rp ${value.toLocaleString()}`}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <div className="bg-slate-50 p-4 rounded-full mb-3">
                                <DollarSign size={32} />
                            </div>
                            <p>No expense data available yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
