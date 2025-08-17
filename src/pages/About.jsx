import React from 'react';
import AboutImg from '../assets/images/hero1.jpg'; 
import AboutImage from '../assets/images/Hero.jpg'; 
import { Mail, Phone, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div
        className="relative min-h-[80vh] flex items-center"
        style={{
          backgroundImage: `url(${AboutImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="max-w-7xl mx-auto px-6 py-24 text-center relative z-10">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            ABOUT US
          </h1>
           <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
    BRAND HUNT TECHNICAL SERVICES L.L.C is committed to delivering top-tier technical solutions with precision and reliability. 
    With expertise across multiple trades, we serve residential and commercial clients throughout the UAE.
    Our mission is to ensure quality, safety, and customer satisfaction in every project we undertake.
  </p>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src={AboutImage}
              alt="Our team at work"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              BRAND HUNT TECHNICAL SERVICES L.L.C was founded with a vision to provide comprehensive, high-quality technical services to both residential and commercial clients across the United Arab Emirates. Since our establishment, we have grown to become a trusted name in the industry.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our journey began with a small team of dedicated professionals, and today we proudly employ over 50 skilled technicians and engineers specializing in various technical fields.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="ml-3 text-gray-700">15+ years of combined industry experience</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="ml-3 text-gray-700">Licensed and insured professionals</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="ml-3 text-gray-700">Quality materials and workmanship</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="ml-3 text-gray-700">24/7 emergency services</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We commit to delivering superior quality in every project, no matter the size or complexity.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Integrity</h3>
              <p className="text-gray-600">
                Honesty and transparency guide every interaction with our clients and partners.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Teamwork</h3>
              <p className="text-gray-600">
                Collaboration and mutual respect drive our success and foster innovation.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-24 bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-secondary rounded-full p-3 mb-4 text-white">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">Email Us</h3>
              <p className="text-gray-600">Sales@brandhunt.ae</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-secondary rounded-full p-3 mb-4 text-white">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">Call Us</h3>
              <p className="text-gray-600">00971508442283</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-secondary rounded-full p-3 mb-4 text-white">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">Visit Us</h3>
              <p className="text-gray-600">V09 Russian Cluster international City, Dubai, UAE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;