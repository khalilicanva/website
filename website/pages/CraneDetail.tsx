import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Clock, Weight, Ruler, Phone, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS, MOCK_CRANES } from '../constants';
import { Language } from '../types';

interface CraneDetailProps {
  language: Language;
}

const CraneDetail: React.FC<CraneDetailProps> = ({ language }) => {
  const { id } = useParams();
  const t = (key: string) => TRANSLATIONS[key][language];
  
  const crane = MOCK_CRANES.find(c => c.id === id);

  if (!crane) return <div className="p-10 text-center">Crane not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/browse" className="inline-flex items-center text-gray-500 hover:text-industrial-blue mb-6">
        <ArrowLeft size={20} className="mr-2 rtl:ml-2 rtl:rotate-180" />
        {language === 'en' ? 'Back to Browse' : 'بازگشت به لیست'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Images */}
        <div className="lg:col-span-2 space-y-4">
            <div className="bg-gray-200 rounded-xl overflow-hidden h-96">
                <img src={crane.images[0]} alt={crane.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
                 {/* Thumbnail placeholders */}
                 {[...Array(3)].map((_, i) => (
                     <div key={i} className="bg-gray-200 rounded-lg h-24 overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition">
                        <img src={crane.images[0]} alt="thumb" className="w-full h-full object-cover" />
                     </div>
                 ))}
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-6">
                <h2 className="text-xl font-bold text-charcoal mb-4">{t('description')}</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {crane.description}
                </p>
            </div>
        </div>

        {/* Right Column - Details & Contact */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-charcoal mb-1">{crane.title}</h1>
                        <div className="flex items-center text-gray-500 text-sm">
                            <MapPin size={16} className="mr-1 rtl:ml-1" />
                            {crane.location}
                        </div>
                    </div>
                    <span className="bg-industrial-blue text-white px-3 py-1 rounded text-sm font-bold uppercase">
                        {crane.listingType}
                    </span>
                </div>

                <div className="text-3xl font-bold text-industrial-blue mb-6 border-b border-gray-100 pb-6">
                    ${crane.price.toLocaleString()}
                    {crane.listingType === 'rent' && <span className="text-sm text-gray-400 font-normal"> / month</span>}
                </div>

                <div className="space-y-3 mb-6">
                     <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-500 flex items-center"><Weight size={16} className="mr-2 rtl:ml-2"/> {t('capacity')}</span>
                        <span className="font-bold">{crane.capacity} {t('tons')}</span>
                     </div>
                     <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-500 flex items-center"><Ruler size={16} className="mr-2 rtl:ml-2"/> Boom</span>
                        <span className="font-bold">{crane.boomLength} m</span>
                     </div>
                     <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-500 flex items-center"><Calendar size={16} className="mr-2 rtl:ml-2"/> Year</span>
                        <span className="font-bold">{crane.year}</span>
                     </div>
                     <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-500 flex items-center"><Clock size={16} className="mr-2 rtl:ml-2"/> Hours</span>
                        <span className="font-bold">{crane.hours || '-'} hr</span>
                     </div>
                </div>

                <button className="w-full bg-construction-yellow text-industrial-blue font-bold py-3 rounded-lg hover:bg-yellow-400 transition flex items-center justify-center space-x-2 rtl:space-x-reverse">
                    <Phone size={20} />
                    <span>{t('contactOwner')}</span>
                </button>
            </div>

            {/* Safety Box */}
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start space-x-3 rtl:space-x-reverse">
                <ShieldCheck className="text-industrial-blue flex-shrink-0" size={24} />
                <div>
                    <h4 className="font-bold text-industrial-blue text-sm">Safety First</h4>
                    <p className="text-xs text-blue-800 mt-1">
                        Always inspect the crane in person before transferring any funds. JARSARI is not responsible for transactions.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CraneDetail;
