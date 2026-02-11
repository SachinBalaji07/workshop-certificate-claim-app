
import React, { useState, useEffect } from 'react';

// List of workshops attended by the student
const WORKSHOP_LIST = [
  { id: 1, name: "Web Development 101", date: "Oct 12, 2023", teacher: "Mr. Raj", img: "💻" },
  { id: 2, name: "Python Programming", date: "Nov 05, 2023", teacher: "Ms. Priya", img: "🐍" },
  { id: 3, name: "UI/UX Design Basics", date: "Dec 20, 2023", teacher: "Mr. Arun", img: "🎨" }
];

export default function App() {
  const [view, setView] = useState('loading'); // loading -> login -> home -> success
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentWorkshop, setCurrentWorkshop] = useState(null);

  // Loading Screen Timer (Splash Screen)
  useEffect(() => {
    const timer = setTimeout(() => {
      setView('login');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Simple Login Function
  const doLogin = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      alert("Please enter your details first!");
    } else {
      setView('home');
    }
  };

  // Claim Button Function
  const claimCertificate = (item) => {
    setCurrentWorkshop(item);
    setView('success');
  };

  // 1. Loading Screen
  if (view === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-blue-700 text-white">
        <div className="bg-white p-6 rounded-2xl mb-4 shadow-xl">
           <div className="text-5xl">🎓</div>
        </div>
        <h1 className="text-3xl font-black tracking-tight">CertiClaim</h1>
        <p className="mt-2 opacity-80 text-sm">Loading your certificates...</p>
      </div>
    );
  }

  // 2. Login Page
  if (view === 'login') {
    return (
      <div className="flex flex-col items-center min-h-screen bg-gray-50 px-6 py-12">
        <div className="text-6xl mb-4">🔑</div>
        <h2 className="text-2xl font-bold text-gray-800">Student Portal</h2>
        <p className="text-gray-500 text-sm mb-8">Login to claim your certificates</p>
        
        <form onSubmit={doLogin} className="w-full max-w-sm space-y-4">
          <div className="bg-white p-2 rounded-xl border-2 border-gray-200">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full p-3 outline-none text-gray-700"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="bg-white p-2 rounded-xl border-2 border-gray-200">
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full p-3 outline-none text-gray-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95">
            LOGIN NOW
          </button>
        </form>

        <div className="mt-12 bg-blue-50 p-4 rounded-lg border border-blue-100 text-center">
          <p className="text-blue-800 text-xs font-bold mb-1">📱 TO RUN AS MOBILE APP:</p>
          <p className="text-blue-600 text-[10px]">
            Open this link in Chrome/Safari, then click "Add to Home Screen" 
            in your browser settings to use it like a real app!
          </p>
        </div>

        <p className="mt-auto text-gray-300 text-[10px] font-bold">
          DESIGNED BY: SACHIN BALAJI SR (7376231MZ141)
        </p>
      </div>
    );
  }

  // 3. Workshop List (Home)
  if (view === 'home') {
    return (
      <div className="min-h-screen bg-[#F0F2F5]">
        {/* Simple Top Header */}
        <div className="bg-white px-5 py-4 flex justify-between items-center border-b shadow-sm sticky top-0 z-10">
          <h1 className="font-black text-xl text-blue-700 uppercase italic">CertiClaim</h1>
          <button onClick={() => setView('login')} className="bg-red-100 text-red-600 text-[10px] px-3 py-1 rounded-full font-bold">Logout</button>
        </div>

        <div className="p-5">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-700">Hello, {email.split('@')[0]}!</h2>
            <p className="text-xs text-gray-500">Here are the workshops you attended:</p>
          </div>

          <div className="space-y-4">
            {WORKSHOP_LIST.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center">
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-3xl mr-4">
                  {item.img}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 leading-tight">{item.name}</h3>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase font-semibold">Date: {item.date}</p>
                  <button 
                    onClick={() => claimCertificate(item)}
                    className="mt-3 bg-green-500 text-white text-[11px] font-bold px-4 py-2 rounded-lg hover:bg-green-600 active:scale-90"
                  >
                    CLAIM CERTIFICATE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-10 text-center opacity-20">
          <p className="text-[8px] font-bold tracking-[5px]">APP VERSION 1.0.0</p>
        </div>
      </div>
    );
  }

  // 4. Success Page (Certificate View)
  if (view === 'success') {
    return (
      <div className="min-h-screen bg-white p-6 flex flex-col items-center justify-center">
        <div className="text-7xl mb-4 animate-bounce">🎊</div>
        <h2 className="text-2xl font-black text-green-600 mb-1">CONGRATULATIONS!</h2>
        <p className="text-gray-500 text-sm mb-8">Successfully Claimed!</p>

        {/* Beginner Style 'Handmade' Certificate */}
        <div className="w-full max-w-sm bg-orange-50 border-[10px] border-double border-orange-800 p-6 shadow-2xl relative">
          {/* Certificate Corner Icons */}
          <div className="absolute top-2 left-2 text-orange-800 text-xs">★</div>
          <div className="absolute top-2 right-2 text-orange-800 text-xs">★</div>
          <div className="absolute bottom-2 left-2 text-orange-800 text-xs">★</div>
          <div className="absolute bottom-2 right-2 text-orange-800 text-xs">★</div>

          <div className="text-center border border-orange-200 p-4">
            <h3 className="font-serif text-2xl font-bold text-orange-950 mb-4 underline decoration-orange-800">CERTIFICATE</h3>
            <p className="text-[10px] italic text-gray-600">This is proudly presented to</p>
            <p className="text-xl font-bold text-blue-900 my-3 uppercase border-b-2 border-dotted border-gray-400 inline-block px-4">
              {email.split('@')[0]}
            </p>
            <p className="text-[10px] text-gray-600">for active participation and completion of</p>
            <p className="text-md font-black text-gray-800 mt-2">{currentWorkshop?.name}</p>
            <p className="text-[8px] mt-1 text-gray-400">Conducted on {currentWorkshop?.date}</p>
            
            <div className="mt-8 flex justify-between px-4">
               <div className="text-center">
                 <div className="w-16 border-t border-gray-400 text-[8px] pt-1">DIRECTOR</div>
               </div>
               <div className="text-center">
                 <div className="w-16 border-t border-gray-400 text-[8px] pt-1">INSTRUCTOR</div>
               </div>
            </div>
            {/* Simple Logo at bottom of cert */}
            <div className="mt-6 text-orange-900 opacity-30 text-[8px] font-bold">CERTICLAIM OFFICIAL SEAL</div>
          </div>
        </div>

        <button 
          onClick={() => setView('home')}
          className="mt-10 bg-blue-600 text-white font-bold px-10 py-4 rounded-2xl shadow-lg active:scale-95"
        >
          DONE
        </button>

        <p className="mt-10 text-[10px] text-gray-300 font-bold">
          Student ID: 7376231MZ141
        </p>
      </div>
    );
  }

  return null;
}
