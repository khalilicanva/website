import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Languages, Construction, User as UserIcon, LogOut, Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  logout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, language, setLanguage, user, logout }) => {
  const t = (key: string) => TRANSLATIONS[key][language];
  const isRTL = language === 'fa';
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen flex flex-col font-sans ${isRTL ? 'font-[Vazirmatn]' : 'font-[Inter]'}`}>
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-industrial-blue text-white shadow-lg border-b border-steel-grey/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
              <div className="bg-construction-yellow p-2 rounded-lg text-industrial-blue group-hover:scale-105 transition-transform">
                <Construction size={32} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight">JARSARI</span>
                <span className="text-xs text-gray-400 -mt-1">{language === 'en' ? 'Crane Marketplace' : 'جرسریع | بازار جرثقیل'}</span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              <Link to="/" className="hover:text-construction-yellow transition-colors">{t('home')}</Link>
              <Link to="/browse" className="hover:text-construction-yellow transition-colors">{t('browse')}</Link>
              <Link to="/post" className="hover:text-construction-yellow transition-colors">{t('post')}</Link>
              
              {user ? (
                 <div className="relative group">
                    <button className="flex items-center space-x-2 rtl:space-x-reverse hover:text-construction-yellow">
                        <UserIcon size={18} />
                        <span>{user.name}</span>
                    </button>
                    <div className="absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-48 bg-white rounded-md shadow-xl py-1 hidden group-hover:block text-charcoal">
                        <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-100">{t('dashboard')}</Link>
                        <button onClick={logout} className="block w-full text-left rtl:text-right px-4 py-2 hover:bg-gray-100 text-red-600">
                            Logout
                        </button>
                    </div>
                 </div>
              ) : (
                <Link to="/login" className="hover:text-construction-yellow transition-colors">{t('login')}</Link>
              )}

              {/* Language Switcher */}
              <button 
                onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
                className="flex items-center space-x-1 rtl:space-x-reverse bg-steel-grey/50 hover:bg-steel-grey px-3 py-1 rounded-full text-sm transition-colors"
              >
                <Languages size={16} />
                <span className="uppercase">{language}</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
                 <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                 </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
            <div className="md:hidden bg-industrial-blue border-t border-steel-grey/30">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <Link to="/" className="block px-3 py-2 rounded-md hover:bg-steel-grey">{t('home')}</Link>
                    <Link to="/browse" className="block px-3 py-2 rounded-md hover:bg-steel-grey">{t('browse')}</Link>
                    <Link to="/post" className="block px-3 py-2 rounded-md hover:bg-steel-grey">{t('post')}</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="block px-3 py-2 rounded-md hover:bg-steel-grey">{t('dashboard')}</Link>
                            <button onClick={logout} className="block w-full text-left rtl:text-right px-3 py-2 rounded-md hover:bg-steel-grey text-red-400">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="block px-3 py-2 rounded-md hover:bg-steel-grey">{t('login')}</Link>
                    )}
                     <button 
                        onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
                        className="w-full text-left rtl:text-right px-3 py-2 text-construction-yellow"
                    >
                        Switch Language ({language === 'en' ? 'FA' : 'EN'})
                    </button>
                </div>
            </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
                        <Construction className="text-construction-yellow" size={24} />
                        <span className="text-xl font-bold">JARSARI</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        {language === 'en' 
                        ? 'The premier digital marketplace for industrial cranes. Buy, sell, and rent with confidence.'
                        : 'اولین و بزرگترین بازار آنلاین جرثقیل‌های صنعتی. خرید، فروش و اجاره با اطمینان.'}
                    </p>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 text-construction-yellow">{language === 'en' ? 'Quick Links' : 'دسترسی سریع'}</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><Link to="/browse" className="hover:text-white transition">{t('browse')}</Link></li>
                        <li><Link to="/post" className="hover:text-white transition">{t('post')}</Link></li>
                        <li><Link to="/login" className="hover:text-white transition">{t('login')}</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 text-construction-yellow">{language === 'en' ? 'Contact' : 'تماس با ما'}</h3>
                    <ul className="space-y-2 text-gray-300 text-sm">
                        <li>info@jarsari.com</li>
                        <li>+98 21 8888 1234</li>
                        <li>Tehran, Iran</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 text-construction-yellow">{language === 'en' ? 'Newsletter' : 'خبرنامه'}</h3>
                    <div className="flex flex-col space-y-2">
                        <input type="email" placeholder="Email / ایمیل" className="bg-gray-800 border border-gray-700 p-2 rounded focus:outline-none focus:border-construction-yellow" />
                        <button className="bg-construction-yellow text-industrial-blue font-bold py-2 rounded hover:bg-yellow-400 transition">
                            {language === 'en' ? 'Subscribe' : 'عضویت'}
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} JARSARI. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
