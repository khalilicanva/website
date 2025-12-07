import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Search } from 'lucide-react';
import CraneCard from '../components/CraneCard';
import { TRANSLATIONS, MOCK_CRANES } from '../constants';
import { Language } from '../types';

interface HomeProps {
  language: Language;
}

const Home: React.FC<HomeProps> = ({ language }) => {
  const t = (key: string) => TRANSLATIONS[key][language];
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-industrial-blue h-[600px] flex items-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Crane Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-industrial-blue via-industrial-blue/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    {t('heroTitle')}
                </h1>
                <p className="text-xl text-gray-300 mb-8 font-light">
                    {t('heroSubtitle')}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link 
                        to="/post" 
                        className="bg-construction-yellow text-industrial-blue font-bold px-8 py-4 rounded-lg hover:bg-yellow-400 transition-all transform hover:-translate-y-1 shadow-lg text-center flex items-center justify-center"
                    >
                        {t('heroCTA')}
                        <ArrowRight className="ml-2 rtl:mr-2 rtl:rotate-180" size={20} />
                    </Link>
                    <Link 
                        to="/browse" 
                        className="bg-white/10 backdrop-blur-md text-white border border-white/30 font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition-all text-center"
                    >
                        {t('browse')}
                    </Link>
                </div>

                {/* Quick Stats / Trust Indicators */}
                <div className="mt-12 flex items-center space-x-6 rtl:space-x-reverse text-gray-300 text-sm">
                    <div className="flex items-center">
                        <CheckCircle size={16} className="text-construction-yellow mr-2 rtl:ml-2" />
                        <span>Verified Dealers</span>
                    </div>
                    <div className="flex items-center">
                        <CheckCircle size={16} className="text-construction-yellow mr-2 rtl:ml-2" />
                        <span>Secure Payments</span>
                    </div>
                     <div className="flex items-center">
                        <CheckCircle size={16} className="text-construction-yellow mr-2 rtl:ml-2" />
                        <span>24/7 Support</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Quick Search Bar (Floating) */}
      <div className="relative -mt-10 z-20 max-w-5xl mx-auto px-4">
        <div className="bg-white p-6 rounded-lg shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-end">
             <div className="flex-grow w-full">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('search')}</label>
                <input type="text" placeholder={t('titlePlaceholder')} className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-steel-grey" />
             </div>
             <div className="w-full md:w-1/4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('capacity')}</label>
                <select className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-steel-grey">
                    <option>Any</option>
                    <option>0 - 50 Tons</option>
                    <option>50 - 150 Tons</option>
                    <option>150+ Tons</option>
                </select>
             </div>
             <button onClick={() => navigate('/browse')} className="w-full md:w-auto bg-industrial-blue text-white p-3 rounded font-bold hover:bg-opacity-90 transition flex items-center justify-center min-w-[120px]">
                <Search size={20} className="mr-2 rtl:ml-2" />
                {t('search')}
             </button>
        </div>
      </div>

      {/* Featured Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-charcoal">{t('featured')}</h2>
            <Link to="/browse" className="text-steel-grey hover:text-industrial-blue font-semibold flex items-center">
                {t('browse')} <ArrowRight size={18} className="ml-1 rtl:mr-1 rtl:rotate-180" />
            </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_CRANES.map(crane => (
                <CraneCard 
                    key={crane.id} 
                    crane={crane} 
                    language={language} 
                    onClick={(id) => navigate(`/crane/${id}`)} 
                />
            ))}
        </div>
      </section>

      {/* Info/Services Section */}
      <section className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                  <div className="p-6">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-industrial-blue">
                          <Search size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{language === 'en' ? 'Find the Perfect Crane' : 'یافتن جرثقیل مناسب'}</h3>
                      <p className="text-gray-600 leading-relaxed">
                          {language === 'en' 
                            ? 'Access thousands of listings from trusted sellers across the region.'
                            : 'دسترسی به هزاران آگهی از فروشندگان معتبر در سراسر منطقه.'}
                      </p>
                  </div>
                  <div className="p-6">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-industrial-blue">
                          <CheckCircle size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{language === 'en' ? 'Verified Quality' : 'کیفیت تضمین شده'}</h3>
                      <p className="text-gray-600 leading-relaxed">
                          {language === 'en' 
                            ? 'We vet our dealers to ensure high-quality machinery and safe transactions.'
                            : 'ما فروشندگان را بررسی می‌کنیم تا از کیفیت ماشین‌آلات و امنیت معاملات اطمینان حاصل کنیم.'}
                      </p>
                  </div>
                  <div className="p-6">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-industrial-blue">
                          <ArrowRight size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{language === 'en' ? 'Sell Faster' : 'فروش سریع‌تر'}</h3>
                      <p className="text-gray-600 leading-relaxed">
                          {language === 'en' 
                            ? 'Use our AI-powered tools to create compelling listings and reach more buyers.'
                            : 'با ابزارهای هوشمند ما آگهی‌های جذاب بسازید و به خریداران بیشتری دسترسی پیدا کنید.'}
                      </p>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
