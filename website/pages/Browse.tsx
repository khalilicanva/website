import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter } from 'lucide-react';
import CraneCard from '../components/CraneCard';
import { TRANSLATIONS, MOCK_CRANES } from '../constants';
import { Language } from '../types';

interface BrowseProps {
  language: Language;
}

const Browse: React.FC<BrowseProps> = ({ language }) => {
  const t = (key: string) => TRANSLATIONS[key][language];
  const navigate = useNavigate();

  // Simple local state for filters (in a real app, use URL params or complex state)
  const [filterType, setFilterType] = useState('all');
  const [filterListing, setFilterListing] = useState('all');

  const filteredCranes = MOCK_CRANES.filter(c => {
    if (filterType !== 'all' && c.type !== filterType) return false;
    if (filterListing !== 'all' && c.listingType !== filterListing) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-charcoal">{t('browse')}</h1>
        <div className="flex items-center space-x-2 rtl:space-x-reverse bg-white p-2 rounded shadow-sm border border-gray-200">
            <Filter size={18} className="text-gray-400" />
            <span className="text-sm font-semibold text-gray-500 hidden sm:inline">{t('filter')}:</span>
            
            <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-transparent text-sm font-semibold text-industrial-blue focus:outline-none cursor-pointer"
            >
                <option value="all">All Types</option>
                <option value="mobile">Mobile</option>
                <option value="tower">Tower</option>
                <option value="crawler">Crawler</option>
            </select>
            
            <div className="w-px h-4 bg-gray-300 mx-2"></div>

            <select 
                value={filterListing} 
                onChange={(e) => setFilterListing(e.target.value)}
                className="bg-transparent text-sm font-semibold text-industrial-blue focus:outline-none cursor-pointer"
            >
                <option value="all">Sale & Rent</option>
                <option value="sale">{t('sale')}</option>
                <option value="rent">{t('rent')}</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCranes.map(crane => (
          <CraneCard 
            key={crane.id} 
            crane={crane} 
            language={language} 
            onClick={(id) => navigate(`/crane/${id}`)}
          />
        ))}
        {filteredCranes.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">
                <p>No cranes found matching your filters.</p>
                <button 
                    onClick={() => {setFilterType('all'); setFilterListing('all')}}
                    className="mt-4 text-industrial-blue underline"
                >
                    Clear Filters
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
