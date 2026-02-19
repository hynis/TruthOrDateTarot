
import React, { useState, useCallback } from 'react';
import { CARDS_BY_MODE, LUCKY_CARDS } from './constants';
import { GameCard as IGameCard, CardType, Player, GamePhase, GameMode } from './types';
import TarotReader from './components/TarotReader';
import GameCard from './components/GameCard';
import SpinWheel from './components/SpinWheel';
import ModeSelection from './components/ModeSelection';

const App: React.FC = () => {
  const [currentCard, setCurrentCard] = useState<IGameCard | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [history, setHistory] = useState<IGameCard[]>([]);
  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: 'Player 1' },
    { id: '2', name: 'Player 2' }
  ]);
  const [activePlayer, setActivePlayer] = useState<Player | null>(null);
  const [gameState, setGameState] = useState<GamePhase>('setup');
  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);
  const [showPlayerConfig, setShowPlayerConfig] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const playSound = (type: 'draw' | 'reveal' | 'lucky' | 'click' | 'spin' | 'win') => {
    const sounds = {
      draw: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
      reveal: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
      lucky: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
      spin: 'https://assets.mixkit.co/active_storage/sfx/646/646-preview.mp3',
      win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'
    };
    const audio = new Audio(sounds[type]);
    audio.volume = 0.4;
    audio.play().catch(() => {});
  };

  const handlePlayerSelected = (player: Player) => {
    setActivePlayer(player);
    setGameState('draw');
  };

  const handleModeSelected = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameState('select');
    playSound('click');
  };

  const generateCard = useCallback(() => {
    if (isAnimating || showPlayerConfig || !activePlayer || !selectedMode) return;
    
    setIsAnimating(true);
    playSound('draw');
    
    setTimeout(() => {
      const rand = Math.random();
      let type: CardType;
      let cardData;
      let color = '';
      let icon = '';

      const modePool = CARDS_BY_MODE[selectedMode];

      if (rand < 0.45) {
        type = 'TRUTH';
        cardData = modePool.truth[Math.floor(Math.random() * modePool.truth.length)];
        color = 'bg-gradient-to-b from-indigo-900 to-purple-950';
        icon = 'fa-solid fa-eye';
        playSound('reveal');
      } else if (rand < 0.90) {
        type = 'DARE';
        cardData = modePool.dare[Math.floor(Math.random() * modePool.dare.length)];
        color = 'bg-gradient-to-b from-slate-900 to-rose-950';
        icon = 'fa-solid fa-hand-holding-magic';
        playSound('reveal');
      } else {
        type = 'LUCKY';
        cardData = LUCKY_CARDS[Math.floor(Math.random() * LUCKY_CARDS.length)];
        color = 'bg-gradient-to-b from-slate-900 to-amber-950';
        icon = 'fa-solid fa-sun';
        playSound('lucky');
      }

      const newCard: IGameCard = {
        ...cardData,
        id: Math.random().toString(36).substr(2, 9),
        type,
        color,
        icon
      };

      setCurrentCard(newCard);
      setHistory(prev => [newCard, ...prev].slice(0, 20));
      setIsAnimating(false);
      setGameState('result');
    }, 800);
  }, [isAnimating, showPlayerConfig, activePlayer, selectedMode]);

  const closeCard = () => {
    const isLuckyExtraTurn = currentCard?.content.includes('lượt nữa');
    setCurrentCard(null);
    
    if (isLuckyExtraTurn) {
      setGameState('draw');
    } else {
      setGameState('select');
      setActivePlayer(null);
    }
  };

  const addPlayer = () => {
    const newName = `Player ${players.length + 1}`;
    setPlayers([...players, { id: Date.now().toString(), name: newName }]);
    playSound('click');
  };

  const removePlayer = (id: string) => {
    if (players.length <= 2) return;
    setPlayers(players.filter(p => p.id !== id));
  };

  const updatePlayerName = (id: string, name: string) => {
    setPlayers(players.map(p => p.id === id ? { ...p, name } : p));
  };

  const resetGame = () => {
    setGameState('setup');
    setSelectedMode(null);
    setActivePlayer(null);
    setCurrentCard(null);
    playSound('click');
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden font-outfit">
      <div className="absolute inset-0 stars-overlay opacity-20 pointer-events-none"></div>
      
      <main className="relative z-10 h-screen flex flex-col items-center justify-between py-8 px-6">
        {/* Header */}
        <div className="w-full flex justify-between items-center max-w-4xl">
          <button 
            onClick={() => setShowPlayerConfig(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl transition-all hover:bg-white/10"
          >
            <i className="fa-solid fa-users text-purple-400 text-xs"></i>
            <span className="text-[10px] font-bold tracking-widest uppercase">{players.length} Players</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-2xl font-black font-cinzel tracking-[0.3em] text-white">
              TAROT <span className="text-purple-500">Z</span>
            </h1>
            {selectedMode && gameState !== 'setup' && gameState !== 'mode_select' && (
              <p className="text-[8px] font-bold text-amber-500 tracking-[0.4em] uppercase">{selectedMode} MODE</p>
            )}
          </div>

          <button 
            onClick={() => setShowHistory(true)}
            className="w-10 h-10 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10"
          >
             <i className="fa-solid fa-clock-rotate-left text-slate-400 text-xs"></i>
          </button>
        </div>

        {/* Dynamic Center Stage */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-lg">
          
          {gameState === 'setup' && (
            <div className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]">
              <div className="w-24 h-24 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto border border-purple-500/50 animate-pulse">
                <i className="fa-solid fa-sparkles text-3xl text-purple-400"></i>
              </div>
              <h2 className="text-2xl font-cinzel font-bold tracking-widest uppercase">TAROT Z</h2>
              <p className="text-slate-500 text-sm max-w-[200px] mx-auto leading-relaxed">Khám phá bí mật và thử thách cùng hội bạn.</p>
              <button 
                onClick={() => setGameState('mode_select')}
                className="px-10 py-4 bg-purple-600 rounded-full font-black text-xs tracking-widest shadow-xl shadow-purple-900/40 hover:scale-105 active:scale-95 transition-all"
              >
                KHAI MỞ VẬN MỆNH
              </button>
            </div>
          )}

          {gameState === 'mode_select' && !showPlayerConfig && (
            <ModeSelection onSelect={handleModeSelected} />
          )}

          {gameState === 'select' && !showPlayerConfig && (
            <SpinWheel players={players} onResult={handlePlayerSelected} playSound={playSound} />
          )}

          {gameState === 'draw' && activePlayer && !showPlayerConfig && (
            <div className="text-center space-y-8 animate-[fadeIn_0.5s_ease-out]">
               <div className="space-y-2">
                 <p className="text-purple-400 text-[10px] font-bold tracking-[0.4em] uppercase">Vận mệnh đang gọi tên</p>
                 <h2 className="text-4xl font-black font-cinzel">{activePlayer.name}</h2>
               </div>
               <div className="glass-panel p-8 rounded-[2.5rem] border-white/5 shadow-2xl">
                 <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                   Mời <span className="text-white font-bold">{activePlayer.name}</span> hãy chạm vào lá bài linh hồn...
                 </p>
               </div>
            </div>
          )}

          {/* Player Setup Dialog */}
          {showPlayerConfig && (
            <div className="w-full bg-slate-900/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-3xl space-y-6 tarot-card-animation">
               <div className="flex justify-between items-center">
                 <h3 className="font-cinzel font-bold text-lg tracking-widest">THÀNH VIÊN</h3>
                 <button onClick={() => setShowPlayerConfig(false)} className="text-slate-500 hover:text-white"><i className="fa-solid fa-xmark"></i></button>
               </div>
               <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                 {players.map((p, idx) => (
                   <div key={p.id} className="flex items-center gap-3 group">
                     <span className="text-purple-500 font-bold text-xs">{idx + 1}.</span>
                     <input 
                       value={p.name} 
                       onChange={(e) => updatePlayerName(p.id, e.target.value)}
                       className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 text-white"
                       placeholder="Tên người chơi..."
                     />
                     {players.length > 2 && (
                       <button onClick={() => removePlayer(p.id)} className="text-slate-600 hover:text-rose-500 transition-colors">
                         <i className="fa-solid fa-trash text-xs"></i>
                       </button>
                     )}
                   </div>
                 ))}
               </div>
               <div className="space-y-3 pt-2">
                 <button onClick={addPlayer} className="w-full py-3 border border-dashed border-purple-500/30 rounded-xl text-xs font-bold text-purple-400 hover:bg-purple-500/10">
                   + THÊM NGƯỜI
                 </button>
                 <button onClick={() => setShowPlayerConfig(false)} className="w-full py-4 bg-purple-600 rounded-xl text-xs font-black tracking-widest">
                   XÁC NHẬN
                 </button>
                 <button onClick={resetGame} className="w-full py-2 text-[8px] font-bold text-slate-600 hover:text-slate-400 tracking-[0.3em] uppercase transition-colors">
                   RESET TRÒ CHƠI
                 </button>
               </div>
            </div>
          )}
        </div>

        {/* Footer/Trigger */}
        <div className="w-full flex justify-center pb-2">
          {gameState === 'draw' && activePlayer && !showPlayerConfig && (
            <TarotReader onClick={generateCard} isAnimating={isAnimating} />
          )}
          {gameState === 'select' && (
            <button 
              onClick={() => setGameState('mode_select')}
              className="text-[9px] font-bold text-slate-600 hover:text-purple-400 tracking-[0.2em] uppercase transition-all"
            >
              <i className="fa-solid fa-chevron-left mr-2"></i> Đổi chế độ chơi
            </button>
          )}
        </div>
      </main>

      {/* History Drawer */}
      {showHistory && (
        <div className="fixed inset-0 z-[60] flex justify-end">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowHistory(false)}></div>
           <div className="relative w-full max-w-xs bg-slate-900 border-l border-white/10 p-6 flex flex-col h-full animate-[slideInRight_0.3s_ease-out]">
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-cinzel font-bold text-purple-400 tracking-widest">LỊCH SỬ</h3>
                <button onClick={() => setShowHistory(false)} className="text-slate-400"><i className="fa-solid fa-x"></i></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {history.length === 0 ? (
                  <p className="text-slate-600 text-sm text-center italic mt-20">Chưa có vận mệnh nào được rút...</p>
                ) : (
                  history.map((card) => (
                    <div key={card.id} className={`p-4 rounded-2xl border border-white/5 ${card.color} bg-opacity-30`}>
                      <div className="flex items-center gap-2 mb-2">
                        <i className={`${card.icon} text-xs opacity-60`}></i>
                        <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">{card.type}</span>
                      </div>
                      <p className="text-sm font-medium leading-relaxed">{card.content}</p>
                    </div>
                  ))
                )}
              </div>
           </div>
        </div>
      )}

      {/* Card Reveal Overlay */}
      {currentCard && activePlayer && (
        <GameCard card={currentCard} playerName={activePlayer.name} onClose={closeCard} />
      )}

      {/* Global Loading Spinner */}
      {isAnimating && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center">
           <div className="w-32 h-32 border-2 border-purple-500/20 rounded-full animate-ping"></div>
        </div>
      )}
    </div>
  );
};

export default App;
