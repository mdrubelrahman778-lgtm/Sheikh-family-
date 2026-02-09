
import React, { useState, useEffect, useMemo } from 'react';
import { Member, Moment, ViewMode } from './types';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './components/Home';
import MemberGrid from './components/MemberGrid';
import FamilyTree from './components/FamilyTree';
import Feed from './components/Feed';
import AIChat from './components/AIChat';
import MemberForm from './components/MemberForm';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('home');
  const [members, setMembers] = useState<Member[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Load data from LocalStorage on mount
  useEffect(() => {
    const savedMembers = localStorage.getItem('sheikhFamily_members');
    const savedMoments = localStorage.getItem('sheikhFamily_moments');

    if (savedMembers) {
      setMembers(JSON.parse(savedMembers));
    } else {
      // Initial Sample Data
      const initial: Member[] = [
        { 
          id: '1', 
          name: "মৃত শেখ জানু মিয়া", 
          profession: "পূর্বপুরুষ / সমাজসেবক", 
          bio: "বংশীয় আদিপুরুষদের একজন। অত্যন্ত ধর্মপ্রাণ মানুষ ছিলেন এবং গ্রামের শিক্ষায় বিশাল অবদান রেখেছিলেন।", 
          gender: 'male' 
        },
        { 
          id: '2', 
          name: "শেখ আরাফ আল-মারজান", 
          profession: "সফটওয়্যার ইঞ্জিনিয়ার", 
          fatherName: "শেখ জানু মিয়া",
          bio: "এই ওয়েবসাইটের নির্মাতা এবং বর্তমান প্রজন্মের প্রতিনিধি। তিনি প্রযুক্তির মাধ্যমে বংশীয় ঐতিহ্য রক্ষা করতে আগ্রহী।", 
          gender: 'male' 
        }
      ];
      setMembers(initial);
      localStorage.setItem('sheikhFamily_members', JSON.stringify(initial));
    }

    if (savedMoments) {
      setMoments(JSON.parse(savedMoments));
    }
  }, []);

  // Update localStorage when state changes
  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem('sheikhFamily_members', JSON.stringify(members));
    }
  }, [members]);

  useEffect(() => {
    if (moments.length > 0) {
      localStorage.setItem('sheikhFamily_moments', JSON.stringify(moments));
    }
  }, [moments]);

  const addMember = (member: Member) => {
    setMembers(prev => [member, ...prev]);
    setIsFormOpen(false);
  };

  const addMoment = (moment: Moment) => {
    setMoments(prev => [moment, ...prev]);
  };

  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.bio.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [members, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation activeView={view} onViewChange={setView} />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        {view === 'home' && <Home onViewChange={setView} />}
        
        {view === 'members' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm">
              <div className="relative w-full max-w-md">
                <input 
                  type="text" 
                  placeholder="নাম বা পেশা দিয়ে খুঁজুন..." 
                  className="w-full pl-10 pr-4 py-2 border-2 border-[#d4af37] rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a3a3a]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
              </div>
              <button 
                onClick={() => setIsFormOpen(true)}
                className="bg-[#d4af37] text-white px-6 py-2 rounded-full font-bold hover:bg-[#b8860b] transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                নতুন সদস্য যোগ করুন
              </button>
            </div>

            <MemberGrid 
              members={filteredMembers} 
              onSearchByRelation={(name) => setSearchQuery(name)}
            />
          </div>
        )}

        {view === 'tree' && (
          <FamilyTree members={members} />
        )}

        {view === 'feed' && (
          <Feed 
            moments={moments} 
            members={members}
            onAddMoment={addMoment} 
          />
        )}
      </main>

      {isFormOpen && (
        <MemberForm 
          onClose={() => setIsFormOpen(false)} 
          onSave={addMember}
          existingMembers={members}
        />
      )}

      <AIChat familyContext={members.map(m => `${m.name} (${m.profession})`).join(', ')} />

      <footer className="bg-[#1a3a3a] text-white py-12 px-4 mt-12 border-t-4 border-[#d4af37]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h3 className="text-2xl font-bold">শেখ পরিবার (Sheikh Family)</h3>
          <p className="text-gray-300">বালিদিয়া, মহম্মদপুর, মাগুরা</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-[#d4af37] transition-colors"><i className="fab fa-facebook text-xl"></i></a>
            <a href="#" className="hover:text-[#d4af37] transition-colors"><i className="fab fa-twitter text-xl"></i></a>
            <a href="#" className="hover:text-[#d4af37] transition-colors"><i className="fab fa-instagram text-xl"></i></a>
          </div>
          <div className="pt-6 border-t border-gray-700 text-sm opacity-60">
            <p>&copy; 2024-2026 Sheikh Family Archive | All Rights Reserved.</p>
            <p className="italic mt-1">Designed & Created with Honor by Sheikh Araf Al-Marzan</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
