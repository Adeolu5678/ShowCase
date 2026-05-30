import { useState } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  ChevronDown, 
  Plane, 
  Clock, 
  Shield, 
  MapPin, 
  Sparkles, 
  Volume2, 
  VolumeX 
} from 'lucide-react';

// Sample Routes for the Interactive Rates Calculator
interface FlightRoute {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  lightJetPrice: number;
  midSizePrice: number;
  heavyJetPrice: number;
}

const FLIGHT_ROUTES: FlightRoute[] = [
  {
    id: 'nyc-mia',
    from: 'New York (TEB)',
    to: 'Miami (OPF)',
    distance: '1,090 miles',
    duration: '2h 45m',
    lightJetPrice: 9500,
    midSizePrice: 14200,
    heavyJetPrice: 22000,
  },
  {
    id: 'la-aspen',
    from: 'Los Angeles (VNY)',
    to: 'Aspen (ASE)',
    distance: '730 miles',
    duration: '1h 55m',
    lightJetPrice: 7200,
    midSizePrice: 11000,
    heavyJetPrice: 18500,
  },
  {
    id: 'lon-par',
    from: 'London (FAB)',
    to: 'Paris (LBG)',
    distance: '215 miles',
    duration: '0h 45m',
    lightJetPrice: 3800,
    midSizePrice: 5900,
    heavyJetPrice: 9800,
  },
  {
    id: 'dxb-ruh',
    from: 'Dubai (DWC)',
    to: 'Riyadh (RUH)',
    distance: '540 miles',
    duration: '1h 30m',
    lightJetPrice: 5900,
    midSizePrice: 8800,
    heavyJetPrice: 14500,
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState<FlightRoute>(FLIGHT_ROUTES[0]);
  const [selectedJetType, setSelectedJetType] = useState<'light' | 'mid' | 'heavy'>('light');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getJetPrice = () => {
    switch (selectedJetType) {
      case 'light': return selectedRoute.lightJetPrice;
      case 'mid': return selectedRoute.midSizePrice;
      case 'heavy': return selectedRoute.heavyJetPrice;
    }
  };

  const faqs = [
    {
      q: "How does SkyElite make private aviation 'accessible'?",
      a: "Through our proprietary empty-leg matching system, optimized fleet dispatching, and strategic regional hub operations, we reduce idle ground time and ferry flight expenses, passing savings of up to 40% directly onto our members without ever compromising on safety or service."
    },
    {
      q: "What safety standards does SkyElite adhere to?",
      a: "Safety is our paramount absolute. We operate strictly under FAA Part 135 regulations. Every aircraft and crew undergoes dual ARG/US and Wyvern independent audits, maintaining safety scores that place us in the top 1% of all global operators."
    },
    {
      q: "Can I book a single charter without a membership?",
      a: "Yes, our 'On-Demand' program allows anyone to book direct private charters instantly. However, our SkyElite Reserve Membership offers guaranteed availability, priority booking windows, and fixed hourly rates."
    },
    {
      q: "What is your pet policy?",
      a: "We are proudly 100% pet-friendly. Your companion is treated as a first-class passenger and is fully welcome to travel beside you in the main cabin on all flights."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-[#202A36] selection:bg-[#202A36] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO & cinematically loaded background video */}
      <section id="hero" className="relative h-screen overflow-hidden flex flex-col">
        {/* Fullscreen Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            muted={isMuted}
            loop
            playsInline
            className="w-full h-full object-cover filter brightness-95"
            style={{ pointerEvents: 'none' }}
          >
            <source 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>
          
          {/* High-end glassmorphism semi-transparent overlay */}
          <div className="absolute inset-0 bg-white/35 backdrop-blur-[2.5px] pointer-events-none" />
        </div>

        {/* Video Audio Control Overlay (Floating Micro-interaction) */}
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute bottom-10 right-8 z-30 p-3 rounded-full bg-white/70 hover:bg-white border border-gray-200/50 backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 group text-gray-700 hover:text-gray-900"
          title={isMuted ? "Unmute Cinematic Tour" : "Mute Video"}
          aria-label={isMuted ? "Unmute Video" : "Mute Video"}
        >
          {isMuted ? (
            <VolumeX size={18} className="transition-transform group-hover:rotate-6" />
          ) : (
            <Volume2 size={18} className="animate-pulse" />
          )}
        </button>

        {/* 2. HEADER/NAV BAR */}
        <header className="relative z-40 w-full max-w-7xl mx-auto px-6 md:px-8 py-6 flex items-center justify-between">
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <Plane size={24} className="text-[#202A36] transform -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            <span className="text-2xl font-semibold text-gray-900 tracking-tight">SkyElite</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-10">
            {['Story', 'Rates', 'Benefits', 'FAQ'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button 
              onClick={() => scrollToSection('rates')}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#202A36] text-white hover:bg-[#1a2229] hover:scale-[1.03] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Hamburger button */}
          <button 
            className="md:hidden p-2 text-gray-900 hover:text-gray-600 focus:outline-none transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed top-20 left-4 right-4 z-50 p-6 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200/50 shadow-xl animate-fade-in-scale">
            <div className="flex flex-col space-y-5">
              {['Story', 'Rates', 'Benefits', 'FAQ'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-lg font-medium text-left text-gray-900 hover:text-gray-600 py-1 transition-colors"
                >
                  {item}
                </button>
              ))}
              <div className="h-px bg-gray-100 my-2" />
              <button 
                onClick={() => scrollToSection('rates')}
                className="w-full text-center py-3 font-semibold rounded-full bg-[#202A36] text-white hover:bg-[#1a2229] transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>
        )}

        {/* 3. HERO CONTENT */}
        <div className="flex-1 max-w-7xl mx-auto px-6 md:px-8 w-full flex items-center z-10">
          <div className="w-full text-left -mt-80 animate-fade-in-scale">
            <span className="text-sm font-semibold text-gray-600 tracking-widest mb-4 block uppercase">
              Private Jets
            </span>
            
            {/* Overlapping Text Design */}
            <div className="overlap-container mb-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter block">
                Premium.
              </h1>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-semibold text-[#202A36] leading-none tracking-tighter block -mt-2 md:-mt-3 lg:-mt-4">
                Accessible.
              </h1>
            </div>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl font-light leading-relaxed">
              Your dedication deserves recognition. SkyElite brings premium private charter flight availability with transparent pricing and unmatched service standards.
            </p>

            <div className="flex flex-row space-x-4">
              <button 
                onClick={() => scrollToSection('story')}
                className="px-8 py-3 rounded-full bg-gray-200/80 text-gray-800 font-medium hover:bg-gray-300 transition-all duration-300 hover:scale-[1.03] hover:shadow-md cursor-pointer"
              >
                Discover
              </button>
              <button 
                onClick={() => scrollToSection('rates')}
                className="px-8 py-3 rounded-full bg-[#202A36] text-white font-medium hover:bg-[#1a2229] transition-all duration-300 hover:scale-[1.03] hover:shadow-lg flex items-center gap-2 cursor-pointer"
              >
                Book Now
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1.5 opacity-70 animate-bounce cursor-pointer z-10" onClick={() => scrollToSection('story')}>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Scroll</span>
          <ChevronDown size={14} className="text-gray-700" />
        </div>
      </section>

      {/* 4. STORY SECTION */}
      <section id="story" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                The Heritage
              </span>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 leading-tight">
                Redefining the sky on your own terms.
              </h2>
              <p className="text-gray-600 font-light leading-relaxed">
                Founded by a collective of aerospace veterans and premium hospitality leaders, SkyElite was created to bridge the vast gap between high-end commercial aviation and the bespoke efficiency of private jets.
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                We believe private flight shouldn't be gated behind convoluted memberships or hidden broker fees. By deploying a precision-managed light and mid-size fleet, we optimize flight routing and present unmatched luxury.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6">
                <div>
                  <h3 className="text-3xl font-semibold text-[#202A36]">99.8%</h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Dispatch Reliability</p>
                </div>
                <div>
                  <h3 className="text-3xl font-semibold text-[#202A36]">15k+</h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Hours Flown</p>
                </div>
                <div>
                  <h3 className="text-3xl font-semibold text-[#202A36]">45m</h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Avg. Boarding Time</p>
                </div>
              </div>
            </div>

            {/* Premium Interactive Hover Cards for Craftsmanship */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-full bg-[#202A36]/5 flex items-center justify-center text-[#202A36] mb-6 group-hover:bg-[#202A36] group-hover:text-white transition-colors duration-300">
                  <Shield size={20} />
                </div>
                <h4 className="text-lg font-semibold mb-2">Safety Audited</h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Dual ARG/US Platinum and Wyvern Wingman credentials, checking every detail before take-off.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-full bg-[#202A36]/5 flex items-center justify-center text-[#202A36] mb-6 group-hover:bg-[#202A36] group-hover:text-white transition-colors duration-300">
                  <Clock size={20} />
                </div>
                <h4 className="text-lg font-semibold mb-2">Instant Response</h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Fly in as little as 4 hours from confirmation. Dynamic digital flight logistics at your disposal.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-full bg-[#202A36]/5 flex items-center justify-center text-[#202A36] mb-6 group-hover:bg-[#202A36] group-hover:text-white transition-colors duration-300">
                  <MapPin size={20} />
                </div>
                <h4 className="text-lg font-semibold mb-2">Strategic Access</h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Land at 5,000+ airports worldwide, bypassing the congestion of major regional hubs.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-full bg-[#202A36]/5 flex items-center justify-center text-[#202A36] mb-6 group-hover:bg-[#202A36] group-hover:text-white transition-colors duration-300">
                  <Sparkles size={20} />
                </div>
                <h4 className="text-lg font-semibold mb-2">Bespoke Concierge</h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Curated catering, personalized cabin layout, and direct tarmac transportation options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE RATES CALCULATOR SECTION */}
      <section id="rates" className="py-24 bg-gray-50 relative border-t border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Route & Pricing
            </span>
            <h2 className="text-4xl font-light tracking-tight text-gray-900 mt-2">
              Transparent Flight Estimator
            </h2>
            <p className="text-gray-500 font-light mt-3">
              No hidden fees. Pick your destination and jet classification to review standard direct pricing estimates.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200/60 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto">
            {/* Form Side */}
            <div className="p-8 lg:p-12 lg:col-span-7 space-y-8">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">
                  Select Popular Route
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FLIGHT_ROUTES.map((route) => (
                    <button
                      key={route.id}
                      onClick={() => setSelectedRoute(route)}
                      className={`p-4 rounded-xl text-left border transition-all duration-200 ${
                        selectedRoute.id === route.id 
                          ? 'border-[#202A36] bg-[#202A36]/5 text-gray-900 font-medium' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-600'
                      }`}
                    >
                      <div className="text-sm font-semibold">{route.from} to {route.to}</div>
                      <div className="text-xs text-gray-400 mt-1">{route.distance} // {route.duration}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">
                  Select Jet Cabin Size
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { type: 'light', label: 'Light Jet', capacity: '6-7 Seats' },
                    { type: 'mid', label: 'Midsize', capacity: '8-9 Seats' },
                    { type: 'heavy', label: 'Heavy Jet', capacity: '12-16 Seats' }
                  ].map((jet) => (
                    <button
                      key={jet.type}
                      onClick={() => setSelectedJetType(jet.type as any)}
                      className={`p-4 rounded-xl text-center border transition-all duration-200 ${
                        selectedJetType === jet.type 
                          ? 'border-[#202A36] bg-[#202A36]/5 text-[#202A36] font-semibold' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-500'
                      }`}
                    >
                      <div className="text-sm">{jet.label}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{jet.capacity}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Input Flight Request Modal Trigger */}
              <div className="pt-2">
                <a 
                  href="mailto:concierge@skyelite.com?subject=Custom Private Flight Inquiry"
                  className="inline-flex items-center text-sm font-medium text-[#202A36] hover:text-[#1a2229] gap-1 group"
                >
                  Need a custom dynamic destination route? 
                  <span className="underline group-hover:no-underline font-semibold ml-1">Contact Concierge</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Display Side */}
            <div className="bg-[#202A36] text-white p-8 lg:p-12 lg:col-span-5 flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">
                  Estimated Summary
                </span>
                
                <div>
                  <span className="text-xs text-gray-400 block uppercase">Selected Flight</span>
                  <div className="text-lg font-light mt-1">
                    {selectedRoute.from} <span className="text-gray-400 mx-1">→</span> {selectedRoute.to}
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-400 block uppercase">Class & Capacity</span>
                  <div className="text-sm font-light mt-1 uppercase tracking-wide">
                    {selectedJetType === 'light' ? 'Light Cabin Jet (6-7 Pax)' : selectedJetType === 'mid' ? 'Super Midsize Jet (8-9 Pax)' : 'Heavy Corporate Cabin (12-16 Pax)'}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <span className="text-xs text-gray-400 block uppercase">Guaranteed Rate</span>
                  <div className="flex items-baseline mt-2">
                    <span className="text-4xl md:text-5xl font-light tracking-tight text-white">
                      ${getJetPrice().toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-400 ml-2">USD</span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 font-light">
                    *Estimated all-inclusive rate including taxes, landing permits, and catering.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <button 
                  onClick={() => alert(`Inquiry initiated for flight from ${selectedRoute.from} to ${selectedRoute.to} on a ${selectedJetType} cabin jet. A SkyElite agent will contact you shortly!`)}
                  className="w-full py-4 text-center text-xs font-semibold uppercase tracking-wider rounded-full bg-white text-[#202A36] hover:bg-gray-100 transition-colors shadow-md hover:scale-[1.02] duration-300"
                >
                  Request Flight Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS SECTION */}
      <section id="benefits" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              The Experience
            </span>
            <h2 className="text-4xl font-light tracking-tight text-gray-900 mt-2">
              Unrivaled Cabin Comfort
            </h2>
            <p className="text-gray-500 font-light mt-3">
              Every detail optimized to provide a frictionless travel experience tailored to your exact needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 p-8 hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[320px] group">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase block mb-1">01 // Gastronomy</span>
                <h3 className="text-xl font-medium mb-3">Curated Catering</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Bespoke in-flight dining, curated by top Michelin-starred regional chefs. Custom dietary and beverage menus prepared with fresh local sourcing.
                </p>
              </div>
              <div className="h-1 bg-gray-200 w-full rounded-full overflow-hidden mt-6">
                <div className="h-full bg-[#202A36] w-1/3 group-hover:w-full transition-all duration-500" />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 p-8 hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[320px] group">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase block mb-1">02 // Connectivity</span>
                <h3 className="text-xl font-medium mb-3">AeroNET Starlink Wi-Fi</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Maintain complete connection with absolute high-speed low-latency satellite internet. Seamless video conferencing, streaming, and work options mid-air.
                </p>
              </div>
              <div className="h-1 bg-gray-200 w-full rounded-full overflow-hidden mt-6">
                <div className="h-full bg-[#202A36] w-1/2 group-hover:w-full transition-all duration-500" />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 p-8 hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[320px] group">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase block mb-1">03 // Hospitality</span>
                <h3 className="text-xl font-medium mb-3">Pet-Friendly Cabins</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Your loyal companions travel comfortably beside you in the cabin. Personalized pet dining, safety harnesses, and dedicated space are standard.
                </p>
              </div>
              <div className="h-1 bg-gray-200 w-full rounded-full overflow-hidden mt-6">
                <div className="h-full bg-[#202A36] w-2/3 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section id="faq" className="py-24 bg-gray-50 border-t border-gray-200/50">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Support
            </span>
            <h2 className="text-4xl font-light tracking-tight text-gray-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-gray-200/50 overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                  <ChevronDown 
                    size={16} 
                    className={`text-gray-400 transform transition-transform duration-300 ${activeFaq === index ? 'rotate-180 text-gray-700' : ''}`} 
                  />
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    activeFaq === index ? 'max-h-48 border-t border-gray-100' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 py-5 text-sm text-gray-500 font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PREMIUM LEAN FOOTER (as required by AGENTS.md) */}
      <footer className="py-8 bg-white border-t border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Plane size={18} className="text-[#202A36] transform -rotate-45" />
            <span className="text-base font-semibold text-gray-900 tracking-tight">SkyElite</span>
          </div>
          
          <p className="text-xs text-gray-400 font-light text-center">
            &copy; {new Date().getFullYear()} SkyElite Private Aviation. Built for Showcase 8. All rights reserved.
          </p>

          <div className="flex items-center space-x-6 text-xs text-gray-400">
            <span className="hover:text-gray-600 cursor-pointer transition-colors" onClick={() => alert("Terms of Service simulated for showcase purposes.")}>Terms</span>
            <span className="hover:text-gray-600 cursor-pointer transition-colors" onClick={() => alert("Privacy Policy simulated for showcase purposes.")}>Privacy</span>
            <span className="hover:text-gray-600 cursor-pointer transition-colors" onClick={() => scrollToSection('hero')}>Top</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
