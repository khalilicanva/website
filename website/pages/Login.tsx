import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Construction } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface LoginProps {
    language: 'en' | 'fa';
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ language, onLogin }) => {
    const t = (key: string) => TRANSLATIONS[key][language];
    const navigate = useNavigate();
    const [isPhone, setIsPhone] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center">
                     <div className="bg-industrial-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-construction-yellow">
                        <Construction size={32} />
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        {language === 'en' ? 'Welcome Back' : 'خوش آمدید'}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        {language === 'en' ? 'Sign in to access your dashboard' : 'برای دسترسی به پنل وارد شوید'}
                    </p>
                </div>
                
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        {isPhone ? (
                            <div>
                                <label className="sr-only">Phone Number</label>
                                <input type="tel" required className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-industrial-blue focus:border-industrial-blue focus:z-10 sm:text-sm" placeholder="Phone Number (+98...)" />
                            </div>
                        ) : (
                             <div className="space-y-4">
                                <div>
                                    <label className="sr-only">Email address</label>
                                    <input type="email" required className="appearance-none rounded-t-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-industrial-blue focus:border-industrial-blue focus:z-10 sm:text-sm" placeholder="Email address" />
                                </div>
                                <div>
                                    <label className="sr-only">Password</label>
                                    <input type="password" required className="appearance-none rounded-b-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-industrial-blue focus:border-industrial-blue focus:z-10 sm:text-sm" placeholder="Password" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                         <button type="button" onClick={() => setIsPhone(!isPhone)} className="font-medium text-industrial-blue hover:text-industrial-blue/80">
                            {isPhone ? (language === 'en' ? 'Use Email' : 'استفاده از ایمیل') : (language === 'en' ? 'Use Phone Number' : 'استفاده از شماره موبایل')}
                         </button>
                         <a href="#" className="font-medium text-gray-400 hover:text-gray-500">
                            {language === 'en' ? 'Forgot password?' : 'فراموشی رمز؟'}
                         </a>
                    </div>

                    <div>
                        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-industrial-blue bg-construction-yellow hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors">
                            {language === 'en' ? 'Sign in' : 'ورود'}
                        </button>
                    </div>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <button type="button" className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <span>Google</span>
                            </button>
                             <button type="button" className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <span>LinkedIn</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
