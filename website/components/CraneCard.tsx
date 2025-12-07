import React from 'react';
import { MapPin, Weight, Ruler, ArrowRight, Activity } from 'lucide-react';
import { Crane, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface CraneCardProps {
  crane: Crane;
  language: Language;
  onClick: (id: string) => void;
}

const CraneCard: React.FC<CraneCardProps> = ({ crane, language, onClick }) => {
  const t = (key: string) => TRANSLATIONS[key][language];

  return (
    <div 
        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-100 flex flex-col group h-full"
        onClick={() => onClick(crane.id)}
    >
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img 
            src={crane.images[0]} 
            alt={crane.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-industrial-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
            {crane.listingType === 'sale' ? t('sale') : t('rent')}
        </div>
        {crane.listingType === 'rent' && (
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
                 <p className="text-white text-sm font-semibold">{t('rent')}: ${crane.price}/day</p>
            </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
             <h3 className="text-lg font-bold text-charcoal line-clamp-1 group-hover:text-steel-grey transition-colors">{crane.title}</h3>
             <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded text-gray-600">{crane.year}</span>
        </div>

        <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin size={14} className="mr-1 rtl:ml-1" />
            <span>{crane.location}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
            <div className="flex items-center bg-gray-50 p-2 rounded">
                <Weight size={16} className="text-construction-yellow mr-2 rtl:ml-2" />
                <span className="font-semibold">{crane.capacity} {t('tons')}</span>
            </div>
             <div className="flex items-center bg-gray-50 p-2 rounded">
                <Ruler size={16} className="text-construction-yellow mr-2 rtl:ml-2" />
                <span>{crane.boomLength}m Boom</span>
            </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
             <span className="text-xl font-bold text-industrial-blue">
                ${crane.price.toLocaleString()}
                {crane.listingType === 'sale' ? '' : '/mo'}
             </span>
             <button className="text-steel-grey hover:text-industrial-blue flex items-center text-sm font-medium transition-colors">
                {t('details')} <ArrowRight size={16} className="ml-1 rtl:mr-1 rtl:rotate-180" />
             </button>
        </div>
      </div>
    </div>
  );
};

export default CraneCard;
