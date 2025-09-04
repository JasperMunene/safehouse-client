import ChatWidget from './components/ChatWidget';
import { Shield, Heart, Users, Phone, MapPin, Clock } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Header Navigation */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/safehouse-logo.png" alt="SafeHouse Logo" className="w-12 h-12 rounded-xl shadow-md" />
              <div>
                <h1 className="text-xl font-bold text-[#133550]">SafeHouse</h1>
                <p className="text-sm text-slate-600">Safe Space for Students</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#resources" className="text-gray-700 hover:text-[#133550] transition-colors font-medium">Resources</a>
              <a href="#support" className="text-gray-700 hover:text-[#133550] transition-colors font-medium">Support</a>
              <a href="#contact" className="text-gray-700 hover:text-[#133550] transition-colors font-medium">Contact</a>
              <button className="bg-gradient-to-r from-[#133550] to-[#1e4a66] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200 font-medium">
                Get Help Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-16 pb-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#133550] to-[#1e4a66] bg-clip-text text-transparent mb-6">
              You Are Not Alone
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed text-center">
              SafeHouse provides a secure, confidential space for students in Ethiopia facing gender-based violence. 
              We offer emotional support, resources, and guidance to help you navigate difficult situations safely.
            </p>
          </div>
          
          {/* Emergency Alert */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-6 mb-12 shadow-xl">
            <div className="flex items-center gap-4 mb-4">
              <Phone className="w-8 h-8" />
              <div>
                <h3 className="text-xl font-bold">Emergency Support</h3>
                <p className="text-red-100">If you're in immediate danger, please contact emergency services</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="font-semibold mb-1">Emergency Hotline</p>
                <p className="text-2xl font-bold">+251-911-123456</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <p className="font-semibold mb-1">SafeHouse Crisis Line</p>
                <p className="text-2xl font-bold">+251-911-123456</p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-[#133550]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Emotional Support</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Confidential counseling and emotional support from trained professionals who understand your situation
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Safe & Secure</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Your privacy and safety are our top priority. All communications are encrypted and confidential
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Community Support</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Connect with other survivors and access peer support groups in a safe, moderated environment
              </p>
            </div>
          </div>
          
          {/* Resources Section */}
          <div id="resources" className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Resources & Support</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-6 h-6 text-[#133550]" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Safety Planning</h4>
                <p className="text-sm text-gray-600">Personal safety strategies and emergency planning</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Heart className="w-6 h-6 text-[#133550]" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Counseling</h4>
                <p className="text-sm text-gray-600">Professional trauma-informed counseling services</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl border border-emerald-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Support Groups</h4>
                <p className="text-sm text-gray-600">Peer support and community healing circles</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl border border-amber-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Safe Spaces</h4>
                <p className="text-sm text-gray-600">Physical safe locations and temporary shelter</p>
              </div>
            </div>
          </div>
          
          {/* How We Help Section */}
          <div id="support" className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How We Support You</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <Clock className="w-6 h-6 text-[#133550]" />
                  24/7 Crisis Support
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our trained counselors are available around the clock to provide immediate emotional support and crisis intervention.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#133550] rounded-full"></div>
                    Immediate crisis intervention
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#133550] rounded-full"></div>
                    Emotional support and validation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#133550] rounded-full"></div>
                    Safety planning assistance
                  </li>
                </ul>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <Users className="w-6 h-6 text-[#1e4a66]" />
                  Comprehensive Care
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We provide holistic support including legal guidance, medical referrals, and educational advocacy.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1e4a66] rounded-full"></div>
                    Legal advocacy and referrals
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1e4a66] rounded-full"></div>
                    Medical care coordination
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1e4a66] rounded-full"></div>
                    Educational support services
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Contact Information */}
          <div id="contact" className="bg-gradient-to-r from-[#133550] to-[#1e4a66] rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl">
            <h2 className="text-3xl font-bold mb-6">Get Support Today</h2>
            <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
              Reach out through any of these channels. All communications are confidential and secure.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <Phone className="w-8 h-8 text-white mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Crisis Hotline</h4>
                <p className="text-slate-200">+251-911-123456</p>
                <p className="text-sm text-slate-300 mt-1">Available 24/7</p>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <Heart className="w-8 h-8 text-white mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Chat Support</h4>
                <p className="text-slate-200">Click the chat icon</p>
                <p className="text-sm text-slate-300 mt-1">Instant messaging</p>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <MapPin className="w-8 h-8 text-white mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Safe Location</h4>
                <p className="text-slate-200">Addis Ababa Center</p>
                <p className="text-sm text-slate-300 mt-1">Walk-in welcome</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-4 font-medium">
              Need someone to talk to right now?
            </p>
            <p className="text-sm text-gray-500">
              Our AI support assistant is available 24/7 for immediate emotional support and guidance.
            </p>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#133550] to-[#1e4a66] rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">SafeHouse</h3>
                  <p className="text-gray-400 text-sm">Safe Space for Students</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Providing comprehensive support and resources for students in Ethiopia facing gender-based violence. 
                Your safety, healing, and empowerment are our mission.
              </p>
              <p className="text-sm text-gray-400">
                © 2025 SafeHouse Ethiopia. All rights reserved.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#resources" className="hover:text-slate-300 transition-colors">Resources</a></li>
                <li><a href="#support" className="hover:text-slate-300 transition-colors">Support Services</a></li>
                <li><a href="#contact" className="hover:text-slate-300 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Emergency</h4>
              <div className="space-y-3">
                <div className="bg-red-600/20 border border-red-500/30 rounded-lg p-3">
                  <p className="text-sm font-semibold text-red-300">Crisis Hotline</p>
                  <p className="text-white font-bold">+251-911-123456</p>
                </div>
                <div className="bg-orange-600/20 border border-orange-500/30 rounded-lg p-3">
                  <p className="text-sm font-semibold text-orange-300">Emergency Services</p>
                  <p className="text-white font-bold">991</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Chat Widget for Emotional Support */}
      <ChatWidget />
    </div>
  );
}

export default App;