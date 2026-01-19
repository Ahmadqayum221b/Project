import React, { useState } from 'react';
import { X, Menu, Mail, Plus, Gift, Users, Calendar, ChevronRight, ChevronLeft, LogOut, Globe } from 'lucide-react';

export default function RabetClone() {
  const [showBanner, setShowBanner] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [showSidebar, setShowSidebar] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const games = {
    hot: [
      { name: 'SUPER CHARGE', image: '🦀', vip: true },
      { name: 'PATTI', image: '🃏', vip: false },
      { name: 'FORTUNE GEMS', image: '💎', vip: false },
      { name: 'CHICKEN CROSS', image: '🐔', vip: true },
      { name: 'CHICKEN ROAD', image: '🐓', vip: true },
      { name: 'BIG DOGUE', image: '🐕', vip: false },
      { name: 'PLINKO', image: '🎯', vip: false },
      { name: 'JACKPOT JOKER', image: '🤡', vip: true },
      { name: 'FORTUNE GEMS', image: '💰', vip: true },
    ],
    slots: [
      { name: 'MONEY COMES', image: '💵', vip: true },
      { name: 'JACKPOT JOKER', image: '🃏', vip: true },
      { name: 'OLYMPUS', image: '⚡', vip: false },
      { name: 'COLOREX SLOTS', image: '🎰', vip: true },
      { name: 'GOLDEN SHOWDOWN', image: '🤠', vip: false },
      { name: 'KINGS BOUNTY', image: '👑', vip: false },
    ],
    poker: [
      { name: 'PATTI', image: '🃏', vip: false },
      { name: 'RUMMY', image: '🎴', vip: false },
      { name: 'PENALTY KICK', image: '⚽', vip: false },
      { name: 'MINES', image: '💣', vip: false },
      { name: 'KENO', image: '🎱', vip: true },
      { name: 'HOLDEM', image: '♠️', vip: false },
    ],
    pg: [
      { name: 'FORTUNE TIGER', image: '🐯', vip: true },
      { name: 'FORTUNE OX', image: '🐂', vip: false },
      { name: 'FORTUNE RABBIT', image: '🐰', vip: false },
      { name: 'FORTUNE MOUSE', image: '🐭', vip: false },
      { name: 'DRAGON HATCH', image: '🐉', vip: false },
      { name: 'WILD BANDITO', image: '🤠', vip: false },
    ],
    massBet: [
      { name: 'BIG DOGUE', image: '🎮', vip: false },
      { name: 'BSAT T WAR', image: '⚔️', vip: false },
      { name: 'PENALTY KICK', image: '⚽', vip: false },
      { name: 'ULTIMATE TEXAS', image: '🎯', vip: false },
      { name: 'JHANDI MUNDA', image: '🎲', vip: false },
      { name: '3 PATTI', image: '🃏', vip: false },
    ],
    jili: [
      { name: 'MONEY COMES', image: '💵', vip: false },
      { name: 'FORTUNE GEMS', image: '💎', vip: false },
      { name: 'FORTUNE GEMS 2', image: '💰', vip: false },
      { name: 'SUPER ACE', image: '🎰', vip: false },
      { name: 'BIG BASS BONANZA', image: '🐟', vip: false },
      { name: 'WAYS', image: '🌟', vip: false },
    ],
    fishing: [
      { name: 'AIR STAR', image: '✈️', vip: true },
      { name: 'HAPPY FISHING', image: '🦈', vip: true },
      { name: 'BOMBING FISHING', image: '🐠', vip: true },
      { name: 'BOOM LEGEND', image: '💥', vip: true },
      { name: 'DINOSAUR TYCOON', image: '🦖', vip: true },
      { name: 'DRAGON FORTUNE', image: '🐲', vip: true },
    ],
    video: [
      { name: 'GRAND CASINO HOLDEM', image: '👩', vip: true },
      { name: '6+POKER', image: '👨', vip: true },
      { name: 'BAC BO', image: '👩', vip: true },
      { name: 'BACCARAT CONTROL', image: '👩', vip: true },
      { name: 'BACCARAT PERFECT PAIR', image: '👩', vip: true },
      { name: 'BACCARAT SQUEEZE', image: '👩', vip: true },
    ],
  };

  const categoryTabs = [
    { id: 'all', icon: '🎮', label: 'ALL' },
    { id: 'hot', icon: '🔥', label: 'HOT' },
    { id: 'slots', icon: '🎰', label: 'SLOTS' },
    { id: 'poker', icon: '🃏', label: 'POKER' },
    { id: 'pg', icon: '🎯', label: 'PG' },
    { id: 'mass', icon: '⚽', label: 'Mass Bet' },
    { id: 'jili', icon: '💎', label: 'JILI' },
  ];

  const GameCard = ({ game }) => (
    <div className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer transform hover:scale-105 transition-all">
      <div className="aspect-[3/4] bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center">
        <span className="text-6xl">{game.image}</span>
      </div>
      {game.vip && (
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          VIP1
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
        <p className="text-white font-bold text-sm text-center">{game.name}</p>
      </div>
    </div>
  );

  const GameSection = ({ title, games, icon }) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3 px-4">
        <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl px-4 py-2">
          <span className="text-2xl">{icon}</span>
          <h2 className="text-white font-bold text-lg">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 bg-purple-800/50 rounded-lg flex items-center justify-center hover:bg-purple-700 transition-all">
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button className="w-8 h-8 bg-purple-800/50 rounded-lg flex items-center justify-center hover:bg-purple-700 transition-all">
            <ChevronRight size={20} className="text-white" />
          </button>
          <button className="w-8 h-8 bg-purple-800/50 rounded-lg flex items-center justify-center hover:bg-purple-700 transition-all">
            <div className="grid grid-cols-2 gap-0.5">
              <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
            </div>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 px-4">
        {games.slice(0, 6).map((game, i) => (
          <GameCard key={i} game={game} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-indigo-900 text-white font-sans relative">
      {/* Sidebar */}
      <div className={`fixed inset-0 z-50 transition-all duration-300 ${showSidebar ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${showSidebar ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setShowSidebar(false)}
        ></div>
        <div className={`absolute left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-indigo-950 to-purple-950 shadow-2xl transition-transform duration-300 ${showSidebar ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6">
            <button 
              onClick={() => setShowSidebar(false)}
              className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <X size={20} />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center border-2 border-white/20">
                  <span className="text-2xl">🐶</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-indigo-950"></div>
              </div>
              <div>
                <p className="text-white font-bold">Rabet897513</p>
                <p className="text-purple-300 text-sm">ID: 897513</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white text-xs font-bold px-2 py-0.5 rounded">VIP 1</span>
                </div>
              </div>
            </div>

            {/* VIP Progress */}
            <div className="bg-purple-900/30 rounded-xl p-4 mb-6 border border-purple-500/30">
              <p className="text-white text-sm mb-2">Just ₹200 to VIP1!</p>
              <div className="w-full bg-purple-950 rounded-full h-2 mb-2">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style={{width: '30%'}}></div>
              </div>
              <p className="text-purple-300 text-xs">Bet ₹0 / ₹10</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {[
                { icon: '💳', label: 'Deposit' },
                { icon: '💰', label: 'Withdraw' },
                { icon: '👥', label: 'Invite' },
                { icon: '✓', label: 'Check-in' },
                { icon: '👑', label: 'VIP' },
                { icon: '📊', label: 'Bets' },
                { icon: '📱', label: 'Bind Phone', badge: 'NEW' },
                { icon: '🎁', label: 'Events' },
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center gap-1 relative">
                  <div className="w-12 h-12 bg-purple-800/50 rounded-xl flex items-center justify-center hover:bg-purple-700 transition-all">
                    <span className="text-xl">{action.icon}</span>
                  </div>
                  {action.badge && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded">{action.badge}</span>
                  )}
                  <span className="text-white text-xs">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Language & Logout */}
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 bg-purple-900/30 rounded-xl hover:bg-purple-800/50 transition-all">
                <div className="flex items-center gap-2">
                  <Globe size={20} className="text-purple-300" />
                  <span className="text-white">language</span>
                </div>
                <span className="text-purple-300">English</span>
              </button>
              <button className="w-full flex items-center gap-2 p-3 bg-purple-900/30 rounded-xl hover:bg-purple-800/50 transition-all">
                <LogOut size={20} className="text-purple-300" />
                <span className="text-white">Log Out</span>
              </button>
            </div>

            {/* Version */}
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <div className="text-blue-400 font-bold text-lg mb-1">Rabet</div>
              <div className="text-purple-400 text-xs">v1.0.68</div>
            </div>
          </div>
        </div>
      </div>

      {/* Download Banner */}
      {showBanner && (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">R</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">
                Download to get ₹30. Login in app to claim.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black font-bold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all">
              Download
            </button>
            <button 
              onClick={() => setShowBanner(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <button 
          onClick={() => setShowSidebar(true)}
          className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg"
        >
          <Menu className="text-white" size={24} />
        </button>

        <div className="flex items-center gap-3 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 rounded-2xl px-4 py-2 backdrop-blur-sm border border-purple-500/30">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-xl">🐶</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-purple-900"></div>
          </div>
          <div>
            <p className="text-white font-bold text-sm">Rabet897513</p>
            <p className="text-purple-300 text-xs">ID: 897513</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xs text-yellow-400 font-semibold">VIP 0</span>
            </div>
          </div>
        </div>

        <button className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative">
          <Mail className="text-white" size={24} />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
        </button>
      </div>

      {/* Balance Section */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-full px-4 py-2 border border-yellow-500/30">
          <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">₹</span>
          </div>
          <span className="text-white font-bold text-lg">50.00</span>
        </div>
        <button className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
          <Plus className="text-white" size={24} />
        </button>
      </div>

      {/* Video Promo Bar */}
      <div className="mx-4 my-3">
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👍</span>
            <span className="text-white font-bold">Rabet Video intro • MP4</span>
          </div>
          <div className="flex gap-2">
            <button className="text-white hover:text-gray-200">⛶</button>
            <button className="text-white hover:text-gray-200">⛶</button>
          </div>
        </div>
      </div>

      {/* Main Promo Slider */}
      <div className="px-4 py-3">
        <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-white text-4xl font-black mb-2">FIRST TOP-UP</h2>
              <div className="bg-pink-500 inline-block px-4 py-1 rounded-full mb-3">
                <p className="text-white font-bold">Rebate Up To</p>
              </div>
              <h1 className="text-yellow-300 text-7xl font-black drop-shadow-2xl">200%!</h1>
            </div>
            <div className="text-8xl drop-shadow-2xl">
              💰
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === 0 ? 'w-8 bg-white' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 min-w-max">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              className="flex items-center gap-2 bg-gradient-to-br from-purple-800/50 to-indigo-800/50 rounded-xl px-4 py-2 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 transition-all shadow-lg whitespace-nowrap"
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-white text-sm font-semibold">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Game Sections */}
      <div className="py-4">
        <GameSection title="HOT" games={games.hot} icon="🔥" />
        <GameSection title="SLOTS" games={games.slots} icon="🎰" />
        <GameSection title="POKER" games={games.poker} icon="🃏" />
        <GameSection title="PG" games={games.pg} icon="🎯" />
        <GameSection title="Mass Bet" games={games.massBet} icon="⚽" />
        <GameSection title="JILI" games={games.jili} icon="💎" />
        <GameSection title="Fishing" games={games.fishing} icon="🎣" />
        <GameSection title="Video" games={games.video} icon="📹" />
        
        {/* Sports Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-4">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl px-4 py-2">
              <span className="text-2xl">⚽</span>
              <h2 className="text-white font-bold text-lg">SPORTS</h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 bg-purple-800/50 rounded-lg flex items-center justify-center">
                <ChevronLeft size={20} className="text-white" />
              </button>
              <button className="w-8 h-8 bg-purple-800/50 rounded-lg flex items-center justify-center">
                <ChevronRight size={20} className="text-white" />
              </button>
            </div>
          </div>
          <div className="px-4">
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { flag: '🇮🇳', sport: 'Cricket' },
                { flag: '🇦🇺', sport: 'Cricket' },
                { flag: '🏏', sport: 'Cricket' },
                { flag: '🇵🇰', sport: 'Cricket' },
                { flag: '🏴󐁧󐁢󐁥󐁮󐁧󐁿', sport: 'Soccer' },
                { flag: '🇿🇦', sport: 'Cricket' },
              ].map((item, i) => (
                <div key={i} className="relative rounded-2xl overflow-hidden shadow-lg">
                  <div className="aspect-video bg-gradient-to-br from-green-600 to-blue-700 flex items-center justify-center">
                    <span className="text-6xl">{item.flag}</span>
                  </div>
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                    VIP3
                  </div>
                </div>
              ))}
            </div>
            
            {/* Provider Logos */}
            <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 rounded-2xl p-4 backdrop-blur-sm border border-purple-500/30">
              <div className="grid grid-cols-4 gap-4">
                {['bsn', 'CMD', 'CQ9', 'JDB', 'JILI', 'PG SOFT', 'RICH88', 'SBOBET', 'PRAGMATIC', 'PLAYTECH', 'CASINO'].map((provider, i) => (
                  <div key={i} className="bg-purple-950/50 rounded-lg p-2 flex items-center justify-center">
                    <span className="text-yellow-500 font-bold text-xs">{provider}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-40">
        <button className="relative w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
          <Gift className="text-white" size={28} />
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            Once Only
          </span>
        </button>
        <button className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
          <Gift className="text-white" size={28} />
        </button>
        <button className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
          <span className="text-3xl">😊</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-indigo-950 via-purple-950/95 to-transparent backdrop-blur-lg border-t border-purple-500/30 z-40">
        <div className="flex justify-around items-center p-4">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'home' ? 'scale-110' : ''
            }`}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                activeTab === 'home'
                  ? 'bg-gradient-to-br from-purple-600 to-indigo-600 shadow-2xl shadow-purple-500/50'
                  : 'bg-purple-900/30'
              }`}
            >
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <span className={`text-xs font-semibold ${activeTab === 'home' ? 'text-white' : 'text-gray-400'}`}>
              HOME
            </span>
          </button>

          <button
            onClick={() => setActiveTab('vip')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
              <span className="text-2xl">👑</span>
            </div>
            <span className="text-xs text-gray-400 font-semibold">VIP</span>
          </button>

          <button
            onClick={() => setActiveTab('withdraw')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
              <span className="text-2xl">💳</span>
            </div>
            <span className="text-xs text-gray-400 font-semibold">Withdraw</span>
          </button>

          <button
            onClick={() => setActiveTab('agent')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
              <Users className="text-gray-400" size={24} />
            </div>
            <span className="text-xs text-gray-400 font-semibold">Agent</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
              <Gift className="text-gray-400" size={24} />
            </div>
            <span className="text-xs text-gray-400 font-semibold">Events</span>
          </button>
        </div>
      </div>

      {/* Spacer for bottom nav */}
      <div className="h-24"></div>
    </div>
  );
}