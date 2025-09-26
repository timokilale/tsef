import React from 'react';
import './FlowingAwards.css';

const ReviewPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-light dark:text-text-dark min-h-screen">
      <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden">
        <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 text-primary">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" />
                  </svg>
                </div>
                <h1 className="text-xl font-bold tracking-tight">MJASIRIAMALI JASIRI AWARDS</h1>
              </div>
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
                  <span>EN</span>
                  <span className="text-zinc-400 dark:text-zinc-500">|</span>
                  <span>SW</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-extrabold tracking-tighter">Review Your Application</h2>
              <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">Please review the details below. This is your chance to make sure everything is perfect before submission.</p>
            </div>

            <div className="space-y-8">
              {/* Personal Information */}
              <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 flex justify-between items-center">
                  <h3 className="font-bold text-xl text-primary flex items-center gap-3">
                    <span className="material-symbols-outlined">person</span> Personal Information
                  </h3>
                  <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                    <span className="material-symbols-outlined text-base">edit</span> Edit
                  </button>
                </div>
                <div className="border-t border-zinc-200 dark:border-zinc-700 p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">First Name</p><p className="font-medium">Juma</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Last Name</p><p className="font-medium">Khamis</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Email</p><p className="font-medium">juma.khamis@example.com</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Mobile Number</p><p className="font-medium">+255 789 654 321</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Location</p><p className="font-medium">Zanzibar, Tanzania</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Gender</p><p className="font-medium">Male</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Date of Birth</p><p className="font-medium">15-08-1990</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Age Bracket</p><p className="font-medium">31-40</p></div>
                </div>
              </div>

              {/* Entrepreneurship Details */}
              <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 flex justify-between items-center">
                  <h3 className="font-bold text-xl text-primary flex items-center gap-3">
                    <span className="material-symbols-outlined">business_center</span> Entrepreneurship Details
                  </h3>
                  <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                    <span className="material-symbols-outlined text-base">edit</span> Edit
                  </button>
                </div>
                <div className="border-t border-zinc-200 dark:border-zinc-700 p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Type of Entrepreneurship</p><p className="font-medium">Agribusiness</p></div>
                  <div><p className="text-sm text-zinc-500 dark:text-zinc-400">Uploaded Video</p><p className="font-medium flex items-center gap-2 text-green-600 dark:text-green-400"><span className="material-symbols-outlined text-lg rounded-full">check_circle</span> video_pitch.mp4</p></div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                  <div className="p-6 flex justify-between items-center">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-3"><span className="material-symbols-outlined">school</span> Education</h3>
                    <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"><span className="material-symbols-outlined text-base">edit</span> Edit</button>
                  </div>
                  <div className="border-t border-zinc-200 dark:border-zinc-700 p-6">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Education Level</p>
                    <p className="font-medium">Bachelor's Degree</p>
                  </div>
                </div>
                <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                  <div className="p-6 flex justify-between items-center">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-3"><span className="material-symbols-outlined">payments</span> Payment</h3>
                    <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"><span className="material-symbols-outlined text-base">edit</span> Edit</button>
                  </div>
                  <div className="border-t border-zinc-200 dark:border-zinc-700 p-6">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Uploaded Slip</p>
                    <p className="font-medium flex items-center gap-2 text-green-600 dark:text-green-400"><span className="material-symbols-outlined text-lg rounded-full">check_circle</span> payment_slip.pdf</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                  <div className="p-6 flex justify-between items-center">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-3"><span className="material-symbols-outlined">account_box</span> Passport Photo</h3>
                    <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"><span className="material-symbols-outlined text-base">edit</span> Edit</button>
                  </div>
                  <div className="border-t border-zinc-200 dark:border-zinc-700 p-6">
                    <p className="font-medium flex items-center gap-2 text-green-600 dark:text-green-400"><span className="material-symbols-outlined text-lg rounded-full">check_circle</span> passport_photo.jpg</p>
                  </div>
                </div>
                <div className="bg-background-light dark:bg-background-dark/50 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden">
                  <div className="p-6 flex justify-between items-center">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-3"><span className="material-symbols-outlined">category</span> Registration</h3>
                    <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"><span className="material-symbols-outlined text-base">edit</span> Edit</button>
                  </div>
                  <div className="border-t border-zinc-200 dark:border-zinc-700 p-6">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Category & Fee</p>
                    <p className="font-medium">Individual - TZS 50,000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12 text-sm text-zinc-500 dark:text-zinc-400">
              <p>A copy of your responses will be sent to your email once submitted.</p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto flex-shrink-0 relative group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-background-dark rounded-lg bg-primary overflow-hidden transition-all duration-300 ease-in-out hover:scale-105">
                <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative">Submit Application</span>
              </button>
              <button className="w-full sm:w-auto flex-shrink-0 group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg bg-transparent border border-zinc-200 dark:border-zinc-700 transition-all duration-300 ease-in-out hover:bg-primary/10 dark:hover:bg-primary/20">
                <span className="relative">Go Back to Edit</span>
              </button>
            </div>
          </div>
        </main>

        <footer className="w-full relative py-12 mt-16">
          <div className="container mx-auto px-6 text-center text-zinc-500 dark:text-zinc-400">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" />
                </svg>
              </div>
            </div>
            <p className="font-bold text-lg">Tanzania Small Scale Entrepreneurs Foundation (TSEF)</p>
            <p className="mt-2 text-sm">P.O. Box 12345, Dar es Salaam, Tanzania | info@tsef.or.tz | +255 123 456 789</p>
            <p className="mt-6 text-xs">© 2024 TSEF. All rights reserved. Empowering Tanzanian Entrepreneurs.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ReviewPage;
