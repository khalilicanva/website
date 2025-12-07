import React from 'react';
import { User } from '../types';
import { TRANSLATIONS } from '../constants';

interface DashboardProps {
    language: 'en' | 'fa';
    user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ language, user }) => {
    const t = (key: string) => TRANSLATIONS[key][language];

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-charcoal mb-8">{t('dashboard')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold mb-4">Profile</h2>
                    <div className="space-y-2">
                        <p className="text-gray-500 text-sm">Name</p>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-gray-500 text-sm mt-2">Email</p>
                        <p className="font-medium">{user.email}</p>
                        <p className="text-gray-500 text-sm mt-2">Role</p>
                        <p className="font-medium uppercase bg-gray-100 inline-block px-2 py-1 rounded text-xs">{user.role}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 md:col-span-2">
                    <h2 className="text-lg font-bold mb-4">My Listings</h2>
                    <div className="text-center py-10 bg-gray-50 rounded border border-dashed border-gray-300">
                        <p className="text-gray-500">You don't have any active listings.</p>
                        <button className="mt-4 text-industrial-blue font-semibold hover:underline">Create a new listing</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
