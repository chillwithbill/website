import React, { useState } from 'react';
import { Shield, Star, CheckCircle, AlertCircle, FileText, User, Mail, Upload, Utensils } from 'lucide-react';

export default function App() {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Banner */}
      <div className="bg-red-700 text-white text-center py-2 font-bold tracking-widest uppercase text-sm px-4">
        Serving Local Elected Officials
      </div>

      {/* Header */}
      <header className="bg-blue-900 text-white py-8 px-4 shadow-lg border-b-4 border-yellow-500">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <Shield className="w-12 h-12 text-yellow-500" />
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">Bill Weber's PBA Store</h1>
              <p className="text-blue-200 font-medium text-lg italic">Exclusive Support Network</p>
            </div>
          </div>
          <div className="bg-yellow-500 text-blue-900 px-6 py-2 rounded-full font-bold shadow-md transform hover:scale-105 transition">
            No Cash Required!
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Hero Section */}
        <section className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16 border border-slate-200">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                The Currency is Support.
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Welcome to the official store. We operate differently here: <strong className="text-blue-900">No cash payment required.</strong> 
                You pay exclusively with your <span className="bg-yellow-200 px-1 rounded">Letters of Support</span>. 
              </p>
              <div className="flex items-start space-x-3 mb-4 bg-blue-50 p-4 rounded-lg border border-blue-100">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700">
                  <strong>Step 1:</strong> Choose your PBA Card tier below.
                </p>
              </div>
              <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-lg border border-blue-100">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700">
                  <strong>Step 2:</strong> Fill out the sign-up form and submit your official letter of support as payment.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 bg-slate-200 relative min-h-[300px]">
              {/* Representative Photo for Bill Weber */}
              <img 
                src="https://commons.wikimedia.org/wiki/Special:FilePath/NYS_Senator_Bill_Weber_(cropped).jpg" 
                alt="NYS Senator Bill Weber" 
                className="absolute inset-0 w-full h-full object-cover object-top mix-blend-multiply opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-bold text-xl">Bill Weber</p>
                  <p className="text-yellow-400 text-sm font-medium">Store Founder & Advocate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Early Bird Promo */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center justify-between transform hover:scale-[1.01] transition duration-300 border border-orange-400">
            <div className="flex items-center space-x-6 mb-6 md:mb-0">
              <div className="bg-white/20 p-4 rounded-full flex-shrink-0">
                <Utensils className="w-10 h-10 text-yellow-300" />
              </div>
              <div>
                <div className="inline-block bg-yellow-400 text-red-900 text-xs font-black px-2 py-1 rounded uppercase tracking-widest mb-2">Limited Time</div>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-yellow-300 mb-1">Early Bird Special</h3>
                <p className="text-lg font-medium">Get FREE Chulent at the next "Chill with Bill" Event!</p>
                <p className="text-orange-100 text-sm mt-1 max-w-xl">Submit your letter of support today and receive an exclusive voucher for a complimentary serving of our famous chulent at the upcoming community gathering.</p>
              </div>
            </div>
            <div className="flex-shrink-0 md:ml-6 w-full md:w-auto">
              <button 
                onClick={() => document.getElementById('signup').scrollIntoView({ behavior: 'smooth' })}
                className="w-full md:w-auto bg-yellow-400 text-red-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-300 hover:shadow-xl transition transform hover:-translate-y-1 text-center"
              >
                Claim Offer
              </button>
            </div>
          </div>
        </section>

        {/* PBA Cards Showcase */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-blue-900 mb-3">Available PBA Cards</h2>
            <p className="text-slate-600">Select your tier. Price is fixed in Letters of Support.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Gold Card */}
            <div className="bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 rounded-2xl p-6 shadow-2xl text-blue-900 relative overflow-hidden transform hover:-translate-y-2 transition duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Shield className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <span className="font-black text-2xl uppercase tracking-widest">PBA</span>
                  <Star className="w-8 h-8 text-white fill-current" />
                </div>
                <h3 className="text-xl font-bold mb-1 text-white shadow-sm">Gold Supporter Shield</h3>
                <p className="text-yellow-900 font-medium mb-6">Official Member 2026</p>
                <div className="bg-white/90 backdrop-blur rounded-lg p-4 text-center">
                  <span className="block text-sm font-bold text-slate-500 uppercase mb-1">Price</span>
                  <span className="block text-lg font-black text-blue-900">2 Letters of Support</span>
                </div>
              </div>
            </div>

            {/* Silver Card */}
            <div className="bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500 rounded-2xl p-6 shadow-xl text-blue-900 relative overflow-hidden transform hover:-translate-y-2 transition duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Shield className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <span className="font-black text-2xl uppercase tracking-widest">PBA</span>
                  <Shield className="w-8 h-8 text-white fill-current" />
                </div>
                <h3 className="text-xl font-bold mb-1 text-white shadow-sm">Silver Member Card</h3>
                <p className="text-slate-800 font-medium mb-6">Official Member 2026</p>
                <div className="bg-white/90 backdrop-blur rounded-lg p-4 text-center">
                  <span className="block text-sm font-bold text-slate-500 uppercase mb-1">Price</span>
                  <span className="block text-lg font-black text-blue-900">1 Letter of Support</span>
                </div>
              </div>
            </div>

            {/* Window Decal */}
            <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden transform hover:-translate-y-2 transition duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Star className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <span className="font-black text-xl uppercase tracking-widest text-yellow-500">Family</span>
                  <div className="w-8 h-8 border-2 border-yellow-500 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1 text-white shadow-sm">Vehicle Window Decal</h3>
                <p className="text-blue-300 font-medium mb-6">Premium Vinyl 2026</p>
                <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 text-center">
                  <span className="block text-sm font-bold text-blue-200 uppercase mb-1">Price</span>
                  <span className="block text-lg font-black text-white">1 Brief Endorsement</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sign Up / Payment Form */}
        <section id="signup" className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 scroll-mt-8">
          <div className="bg-blue-900 p-6 text-white text-center">
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              <FileText className="w-6 h-6 text-yellow-500" />
              Sign Up & Submit Payment
            </h2>
            <p className="text-blue-200 text-sm mt-2">Upload your letter of support to claim your items.</p>
          </div>
          
          <div className="p-8">
            {formStatus === 'success' ? (
              <div className="text-center py-12">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-slate-800 mb-2">Payment Accepted!</h3>
                <p className="text-slate-600 text-lg">Your letter of support has been received. Your PBA Cards will be dispatched immediately.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 px-6 py-2 bg-blue-100 text-blue-800 rounded-lg font-semibold hover:bg-blue-200 transition"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-slate-400" />
                      </div>
                      <input required type="text" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none" placeholder="Hon. Jane Doe" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Official Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-slate-400" />
                      </div>
                      <input required type="email" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none" placeholder="official@gov.org" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Elected Office Held</label>
                  <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none" placeholder="e.g., Mayor, City Council Member, Senator" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Item to Claim</label>
                  <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none">
                    <option value="">-- Choose your PBA Item --</option>
                    <option value="gold">Gold Supporter Shield (Requires 2 Letters)</option>
                    <option value="silver">Silver Member Card (Requires 1 Letter)</option>
                    <option value="decal">Vehicle Window Decal (Requires 1 Endorsement)</option>
                  </select>
                </div>

                {/* Free Chulent Checkbox (Auto-checked for Early Birds) */}
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200 flex items-start gap-3">
                  <div className="mt-1">
                    <input type="checkbox" id="chulent-promo" defaultChecked className="w-5 h-5 text-orange-600 rounded border-orange-300 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label htmlFor="chulent-promo" className="font-bold text-orange-900 cursor-pointer">Include my FREE Chulent Voucher</label>
                    <p className="text-sm text-orange-700 mt-1">Valid for the upcoming "Chill with Bill" community event.</p>
                  </div>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 bg-slate-50 text-center hover:bg-slate-100 transition cursor-pointer">
                  <Upload className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                  <p className="font-semibold text-slate-700">Upload Letter of Support (PDF, DOCX)</p>
                  <p className="text-sm text-slate-500 mt-1">This serves as your official payment.</p>
                  <input type="file" className="hidden" id="file-upload" />
                  <label htmlFor="file-upload" className="mt-4 inline-block px-4 py-2 bg-white border border-slate-300 rounded shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
                    Browse Files
                  </label>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-800">
                    By submitting this form, you confirm that your letter of support is genuine and serves as full compensation for the requested PBA materials.
                  </p>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transform hover:-translate-y-1 transition duration-200 flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {formStatus === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing Payment...
                    </span>
                  ) : (
                    "Submit Letter & Claim Items"
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Footer / Coming Soon Banner */}
      <footer className="bg-slate-900 text-white mt-12 border-t-8 border-yellow-500">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-widest text-slate-700 uppercase opacity-50 mb-4 animate-pulse">
            For the public coming soon ......
          </h2>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Currently, the Bill Weber PBA Store is an exclusive service serving local elected officials. 
            Public access tiers and alternative payment methods are in development. Stay tuned.
          </p>
          <div className="mt-12 text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Bill Weber PBA Store. All rights reserved. Not actual legal tender.
          </div>
        </div>
      </footer>
    </div>
  );
}