import React, { useState } from 'react';
import { Upload, Sparkles, AlertCircle } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language, User } from '../types';
import { generateCraneDescription } from '../services/geminiService';

interface PostProps {
  language: Language;
  user: User;
}

const Post: React.FC<PostProps> = ({ language, user }) => {
  const t = (key: string) => TRANSLATIONS[key][language];

  const [loadingAI, setLoadingAI] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    year: 2024,
    type: 'mobile',
    capacity: 0,
    price: 0,
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateDescription = async () => {
    if (!formData.brand || !formData.model) {
      alert(language === 'en' ? 'Please enter Brand and Model first.' : 'لطفا ابتدا برند و مدل را وارد کنید.');
      return;
    }
    setLoadingAI(true);
    const desc = await generateCraneDescription({
      brand: formData.brand,
      model: formData.model,
      year: Number(formData.year),
      type: formData.type,
      capacity: Number(formData.capacity)
    }, language);
    setFormData(prev => ({ ...prev, description: desc }));
    setLoadingAI(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-charcoal mb-2">{t('post')}</h1>
        <p className="text-gray-500 mb-8 text-sm">
            {language === 'en' ? 'Fill in the details below to list your crane.' : 'برای ثبت آگهی، مشخصات زیر را تکمیل کنید.'}
        </p>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Brand</label>
                    <input name="brand" value={formData.brand} onChange={handleInputChange} type="text" className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors" placeholder="Liebherr" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Model</label>
                    <input name="model" value={formData.model} onChange={handleInputChange} type="text" className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors" placeholder="LTM 11200" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{t('capacity')} (Tons)</label>
                    <input name="capacity" value={formData.capacity} onChange={handleInputChange} type="number" className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                    <input name="year" value={formData.year} onChange={handleInputChange} type="number" className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{t('craneType')}</label>
                    <select name="type" value={formData.type} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors">
                        <option value="mobile">Mobile Crane</option>
                        <option value="tower">Tower Crane</option>
                        <option value="crawler">Crawler Crane</option>
                    </select>
                </div>
            </div>

            {/* AI Description Generator */}
            <div className="relative">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-semibold text-gray-700">{t('description')}</label>
                    <button 
                        type="button"
                        onClick={handleGenerateDescription}
                        disabled={loadingAI}
                        className="flex items-center space-x-2 rtl:space-x-reverse text-xs bg-industrial-blue/5 text-industrial-blue px-3 py-1.5 rounded-full hover:bg-industrial-blue/10 transition disabled:opacity-50"
                    >
                        {loadingAI ? (
                             <span>{t('loading')}</span>
                        ) : (
                            <>
                                <Sparkles size={14} className="text-construction-yellow" />
                                <span className="font-semibold">{t('generateAI')}</span>
                            </>
                        )}
                    </button>
                </div>
                <textarea 
                    name="description" 
                    value={formData.description} 
                    onChange={handleInputChange} 
                    className="w-full bg-gray-50 border border-gray-200 p-3 rounded focus:outline-none focus:border-industrial-blue transition-colors h-32" 
                    placeholder="Enter detailed description..."
                ></textarea>
                <div className="flex items-start mt-2 text-xs text-gray-400">
                    <AlertCircle size={14} className="mr-1 mt-0.5 flex-shrink-0" />
                    <span>AI-generated content should be reviewed for accuracy.</span>
                </div>
            </div>

            {/* Images - Mock Upload */}
            <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Images</label>
                 <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition cursor-pointer">
                    <Upload size={32} className="mb-2" />
                    <span className="text-sm">Click to upload or drag and drop</span>
                    <span className="text-xs text-gray-400 mt-1">JPG, PNG up to 10MB</span>
                 </div>
            </div>

            <div className="pt-4">
                <button className="w-full bg-construction-yellow text-industrial-blue font-bold p-4 rounded-lg hover:bg-yellow-400 transition-colors shadow-md">
                    {t('submit')}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default Post;
