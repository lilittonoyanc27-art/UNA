import React, { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  Sparkles, 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  HelpCircle, 
  Shuffle, 
  Check, 
  X, 
  Award, 
  Info, 
  AlertTriangle, 
  Timer,
  ChevronRight,
  BookOpenCheck,
  Star,
  Activity,
  Flame,
  Languages
} from 'lucide-react';
import { theoryBlocks, TheorySection } from './theoryData';
import { 
  game1Questions, 
  game2Words, 
  game3Sentences, 
  game4Pairs, 
  game5ErrorCases, 
  game6Challenges,
  Game1Question,
  Game2Word,
  Game3Sentence,
  Game4Pair,
  Game5ErrorCase,
  Game6Challenge
} from './gamesData';

// --- Types ---
interface GameScore {
  completed: boolean;
  stars: number;
  highScore?: number;
  lastAccuracy?: number;
}

interface Scores {
  [gameId: number]: GameScore;
}

const DEFAULT_SCORES: Scores = {
  1: { completed: false, stars: 0 },
  2: { completed: false, stars: 0 },
  3: { completed: false, stars: 0 },
  4: { completed: false, stars: 0 },
  5: { completed: false, stars: 0 },
  6: { completed: false, stars: 0, highScore: 0 }
};

interface CardItem {
  id: string;
  text: string;
  type: 'spanish' | 'armenian';
  pairId: number;
  isMatched: boolean;
}

export default function App() {
  // --- States ---
  const [activeTab, setActiveTab] = useState<'theory' | 'games' | 'progress'>('theory');
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>('intro');
  const [activeGameId, setActiveGameId] = useState<number | null>(null);
  
  // Progress/Scores persistence
  const [scores, setScores] = useState<Scores>(() => {
    const saved = localStorage.getItem('spanish_articles_scores');
    return saved ? JSON.parse(saved) : DEFAULT_SCORES;
  });

  useEffect(() => {
    localStorage.setItem('spanish_articles_scores', JSON.stringify(scores));
  }, [scores]);

  const updateScore = (gameId: number, completed: boolean, stars: number, extra?: Partial<GameScore>) => {
    setScores(prev => {
      const current = prev[gameId] || { completed: false, stars: 0 };
      const updatedStars = Math.max(current.stars, stars);
      const isCompleted = current.completed || completed;
      
      const updated: GameScore = {
        completed: isCompleted,
        stars: updatedStars,
        ...extra
      };
      
      if (extra?.highScore !== undefined) {
        updated.highScore = Math.max(current.highScore || 0, extra.highScore);
      }

      return {
        ...prev,
        [gameId]: updated
      };
    });
  };

  const resetProgress = () => {
    if (confirm("Ցանկանո՞ւմ եք ջնջել ձեր ամբողջ առաջընթացը և սկսել նորից։")) {
      setScores(DEFAULT_SCORES);
    }
  };

  // --- Total Stars ---
  const totalStarsEarned = (Object.values(scores) as GameScore[]).reduce((acc, curr) => acc + curr.stars, 0);
  const totalCompletedGames = (Object.values(scores) as GameScore[]).filter(g => g.completed).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-indigo-100 selection:text-indigo-900 pb-12">
      {/* Modern, elegant header with subtle glassmorphism */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 shadow-2xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveGameId(null); setActiveTab('theory'); }}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 text-white flex items-center justify-center font-display font-bold text-lg relative overflow-hidden group shadow-xs">
              <Languages className="w-5 h-5 text-white z-20 absolute filter drop-shadow-sm group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <h1 className="font-sans font-extrabold text-base md:text-lg text-slate-800 tracking-tight flex items-center gap-2 leading-tight">
                Իսպաներենի Արտիկլներ
              </h1>
              <p className="text-[10px] md:text-xs text-slate-500 font-semibold leading-normal">Ինտերակտիվ տեսություն և 6 ուսուցողական խաղ</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center bg-slate-100/90 p-1 rounded-2xl border border-slate-200" id="main-navigation">
            <button
              onClick={() => { setActiveTab('theory'); setActiveGameId(null); }}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'theory' && activeGameId === null
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Տեսություն
            </button>
            <button
              onClick={() => { setActiveTab('games'); }}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                (activeTab === 'games' || activeGameId !== null)
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              6 Խաղեր
            </button>
            <button
              onClick={() => { setActiveTab('progress'); setActiveGameId(null); }}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'progress'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              Առաջընթաց
            </button>
          </nav>

          {/* Stars widget */}
          <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl text-amber-700 font-sans font-extrabold text-xs shadow-2xs hover:bg-amber-500/15 hover:scale-102 transition-all cursor-pointer">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 stroke-[1.5]" />
            <span>{totalStarsEarned} / 18 ★</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:py-8 flex flex-col">
        <AnimatePresence mode="wait">
          {activeGameId !== null ? (
            <motion.div
              key="active-game"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 flex flex-col"
            >
              {/* Back to games bar */}
              <div className="mb-6 flex justify-between items-center bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm">
                <button
                  onClick={() => setActiveGameId(null)}
                  className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  ← Վերադառնալ խաղերի ցանկ
                </button>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200/50 px-3.5 py-1.5 rounded-xl uppercase tracking-wider">
                    Խաղ {activeGameId}
                  </span>
                </div>
              </div>

              {/* Game Wrapper render */}
              <div className="flex-1">
                {activeGameId === 1 && <Game1ChooseArticle updateScore={updateScore} scoreState={scores[1]} onBack={() => setActiveGameId(null)} />}
                {activeGameId === 2 && <Game2GenderSorting updateScore={updateScore} scoreState={scores[2]} onBack={() => setActiveGameId(null)} />}
                {activeGameId === 3 && <Game3FillBlank updateScore={updateScore} scoreState={scores[3]} onBack={() => setActiveGameId(null)} />}
                {activeGameId === 4 && <Game4PairMatcher updateScore={updateScore} scoreState={scores[4]} onBack={() => setActiveGameId(null)} />}
                {activeGameId === 5 && <Game5ErrorFixer updateScore={updateScore} scoreState={scores[5]} onBack={() => setActiveGameId(null)} />}
                {activeGameId === 6 && <Game6SpeedChallenge updateScore={updateScore} scoreState={scores[6]} onBack={() => setActiveGameId(null)} />}
              </div>
            </motion.div>
          ) : activeTab === 'theory' ? (
            <motion.div
              key="theory-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              {/* Sidebar Menu */}
              <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-1">Բաժիններ</h3>
                {theoryBlocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setSelectedTheoryId(block.id)}
                    className={`text-left px-4 py-3.5 rounded-2xl border font-bold text-sm transition-all flex items-center justify-between group cursor-pointer ${
                      selectedTheoryId === block.id
                        ? 'bg-indigo-600 border-transparent text-white shadow-xs'
                        : 'bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpenCheck className={`w-4 h-4 ${selectedTheoryId === block.id ? 'text-white' : 'text-slate-400'}`} />
                      <span className="break-words max-w-[150px] sm:max-w-none">{block.title}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform ${selectedTheoryId === block.id ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                ))}
                
                {/* Visual guide banner styled as modern promo */}
                <div className="mt-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 text-white p-5 rounded-3xl shadow-sm text-center relative overflow-hidden border border-white/10" id="explore-games-promo">
                  <div className="absolute top-0 right-0 p-2 text-2xl font-bold opacity-10 select-none">🇪🇸</div>
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="text-3xl mb-1 filter drop-shadow-sm">🇪🇸</span>
                    <h4 className="font-sans font-bold text-base tracking-tight">Պատրա՞ստ եք խաղալու</h4>
                    <p className="text-xs text-indigo-50 mt-2 font-medium max-w-[210px] leading-relaxed break-words">Յուրացրե՛ք տեսությունը, ապա անցե՛ք 6 գունագեղ ու կենդանի խաղերին՝ ստուգելու ձեր գիտելիքները։</p>
                    <button
                      onClick={() => setActiveTab('games')}
                      className="mt-4 bg-white text-indigo-600 hover:bg-indigo-50 text-xs px-4 py-2.5 rounded-xl font-bold hover:scale-102 transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      Անցնել խաղերին <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Theory Content Viewer */}
              <div className="md:col-span-8 lg:col-span-9">
                {theoryBlocks.map((block) => {
                  if (block.id !== selectedTheoryId) return null;
                  return (
                    <motion.div
                      key={block.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border border-slate-250/70 rounded-3xl p-5 md:p-8 shadow-sm flex flex-col gap-6 break-words"
                    >
                      <div>
                        <span className="text-[10px] md:text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200/50 px-3 py-1 rounded-md uppercase tracking-wider inline-block">
                          Իսպաներենի տեսություն
                        </span>
                        <h2 className="font-display font-bold text-xl md:text-3xl text-slate-800 mt-3 break-words leading-tight">
                          {block.title}
                        </h2>
                        <p className="text-slate-500 mt-1 font-semibold text-xs md:text-sm break-words">{block.subtitle}</p>
                      </div>

                      {/* Content paragraphs */}
                      <div className="flex flex-col gap-4 text-slate-700 leading-relaxed text-sm md:text-base font-medium break-words">
                        {block.content.map((p, idx) => (
                          <p key={idx} className="break-words hyphens-auto">{p}</p>
                        ))}
                      </div>

                      {/* Tables if any with horizontal scroll safety */}
                      {block.tables && block.tables.map((table, tIdx) => (
                        <div key={tIdx} className="overflow-x-auto border border-slate-200 rounded-2xl shadow-2xs mt-3 bg-white max-w-full">
                          <table className="min-w-[500px] w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-slate-50/75 border-b border-slate-200">
                                {table.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="px-4 py-3.5 text-xs font-bold text-slate-700 tracking-wide uppercase">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-4 py-3 text-xs md:text-sm font-semibold text-slate-600 break-words">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}

                      {/* Examples with Armenian values */}
                      {block.examples && block.examples.length > 0 && (
                        <div className="mt-4">
                          <h4 className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest mb-3">Կիրառության Օրինակներ</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {block.examples.map((ex, exIdx) => (
                              <motion.div
                                whileHover={{ scale: 1.01, y: -1 }}
                                key={exIdx} 
                                className="bg-slate-50/40 border border-slate-200/80 rounded-2xl p-4 flex flex-col gap-1.5 shadow-2xs hover:shadow-xs hover:border-indigo-200 transition-all"
                              >
                                <span className="font-sans font-extrabold text-[#FF6B6B] text-base md:text-lg break-words">{ex.spanish}</span>
                                <span className="text-xs md:text-sm font-bold text-slate-700 break-words">→ {ex.armenian}</span>
                                {ex.explanation && (
                                  <span className="text-[11px] md:text-xs text-slate-500 mt-1 italic border-t border-slate-100 pt-1.5 font-medium break-words leading-relaxed">
                                    {ex.explanation}
                                  </span>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : activeTab === 'games' ? (
            <motion.div
              key="games-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Headline */}
              <div className="text-center mb-8 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                <span className="text-[10px] md:text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200/50 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block">
                  Գիտելիքների ինտերակտիվ ստուգում
                </span>
                <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-850 mt-3">6 Ուսուցողական Խաղեր</h2>
                <p className="text-slate-500 max-w-lg mx-auto text-xs md:text-sm mt-2 font-medium leading-relaxed">
                  Գնահատե՛ք ձեր առաջընթացը և ստացե՛ք ձեր արժանի 3 աստղերը յուրաքանչյուր խաղում։
                </p>
              </div>

              {/* Games Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Game Card 1 */}
                <GameSelectorCard
                  id={1}
                  title="1․ Արտիկլների ընտրություն"
                  subtitle="Selección de Artículos"
                  description="Ընտրե՛ք ճիշտ որոշյալ կամ անորոշ արտիկլը տրված իսպաներեն բառերի համար՝ հայերեն հուշումներով։"
                  icon={<HelpCircle className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[1]}
                  onClick={() => setActiveGameId(1)}
                />

                {/* Game Card 2 */}
                <GameSelectorCard
                  id={2}
                  title="2․ Գենդերային տեսակավորում"
                  subtitle="Clasificación de Géneros"
                  description="Տեսակավորե՛ք գոյականները ըստ իրենց սեռի՝ 'Masculino' կամ 'Femenino' զամբյուղներում։"
                  icon={<Shuffle className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[2]}
                  onClick={() => setActiveGameId(2)}
                />

                {/* Game Card 3 */}
                <GameSelectorCard
                  id={3}
                  title="3․ Նախադասությունների լրացում"
                  subtitle="Completar Frases"
                  description="Տեղադրե՛ք ճիշտ արտիկլները նախադասությունների բաց թողնված տեղերում՝ ըստ համատեքստի երանգների։"
                  icon={<BookOpenCheck className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[3]}
                  onClick={() => setActiveGameId(3)}
                />

                {/* Game Card 4 */}
                <GameSelectorCard
                  id={4}
                  title="4․ Հոդերի զուգադրում (Pairs)"
                  subtitle="Emparejar Artículos"
                  description="Մտապահե՛ք և զուգակցե՛ք իսպաներեն արտիկլները իրենց հայերեն քերականական հատկանիշների հետ։"
                  icon={<Activity className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[4]}
                  onClick={() => setActiveGameId(4)}
                />

                {/* Game Card 5 */}
                <GameSelectorCard
                  id={5}
                  title="5․ Սխալների ուղղում"
                  subtitle="Corregir Errores"
                  description="Գտե՛ք սխալ կազմված արտիկլներով արտահայտությունները և ուղղե՛ք դրանք՝ սովորելով բացառություններ։"
                  icon={<AlertTriangle className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[5]}
                  onClick={() => setActiveGameId(5)}
                />

                {/* Game Card 6 */}
                <GameSelectorCard
                  id={6}
                  title="6․ Արագության մարտահրավեր"
                  subtitle="Reto de Velocidad"
                  description="Արագ որոշե՛ք՝ արդյոք տրված հոդ + գոյական զույգը ճիշտ է, թե սխալ։ 30 վայրկյան ժամանակով։"
                  icon={<Timer className="w-6 h-6 text-[#2D3436]" />}
                  score={scores[6]}
                  onClick={() => setActiveGameId(6)}
                />
              </div>
            </motion.div>
          ) : (
            /* Progress Tab */
            <motion.div
              key="progress-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white border border-slate-200 rounded-3xl p-5 md:p-8 shadow-sm max-w-4xl mx-auto w-full"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h2 className="font-sans font-extrabold text-xl md:text-2xl text-slate-800">Ուսումնական Առաջընթաց</h2>
                  <p className="text-slate-500 text-xs md:text-sm mt-1 font-semibold">Այստեղ կարող եք տեսնել ձեր բոլոր ձեռքբերումները 6 խաղերից։</p>
                </div>
                <button
                  onClick={resetProgress}
                  className="bg-white hover:bg-rose-50 text-rose-600 hover:text-rose-700 text-xs px-4 py-2.5 rounded-xl font-bold border border-rose-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Մաքրել արդյունքները
                </button>
              </div>

              {/* Stats Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-center text-[#2D3436]">
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 shadow-2xs">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Հավաքած Աստղեր</span>
                  <div className="text-2xl md:text-3xl font-extrabold text-[#2D3436] mt-2.5 flex items-center justify-center gap-1.5">
                    {totalStarsEarned} <span className="text-xl text-amber-500 filter drop-shadow-xs">★</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5 font-bold">առավելագույնը՝ 18</p>
                </div>

                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 shadow-2xs">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Ավարտված Խաղեր</span>
                  <div className="text-2xl md:text-3xl font-extrabold text-[#2D3436] mt-2.5">
                    {totalCompletedGames} / 6
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5 font-bold">խաղացված տարբեր խաղեր</p>
                </div>

                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 shadow-2xs">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Միջին Ակտիվություն</span>
                  <div className="text-xl md:text-2xl font-extrabold text-[#2D3436] mt-3 flex items-center justify-center gap-1.5">
                    <Flame className="w-5 h-5 text-rose-500" />
                    <span className="text-base text-rose-650 font-bold">Գերազանց</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5 font-bold">շարունակե՛ք մարզել ուղեղը</p>
                </div>
              </div>

              {/* Detailed Game Achievements list */}
              <div className="mt-4 flex flex-col gap-4">
                <h4 className="font-sans font-bold text-slate-400 text-xs uppercase tracking-widest mb-1">Խաղերի արդյունքներ</h4>
                {[1, 2, 3, 4, 5, 6].map((id) => {
                  const gameScore = scores[id] || { completed: false, stars: 0 };
                  const names = [
                    "",
                    "Արտիկլների ընտրություն (Multiple Choice)",
                    "Գենդերային տեսակավորում (Sorting)",
                    "Նախադասությունների լրացում (Fill the Blank)",
                    "Հոդերի զուգադրում (Pairs Matching)",
                    "Սխալների ուղղում (Corregir Errores)",
                    "Արագության մարտահրավեր (True/False Run)"
                  ];

                  const hoverBorders = [
                    "",
                    "hover:border-teal-400",
                    "hover:border-orange-450",
                    "hover:border-amber-400",
                    "hover:border-rose-400",
                    "hover:border-purple-400",
                    "hover:border-slate-400"
                  ];

                  return (
                    <div 
                      key={id} 
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-2xl bg-white transition-all gap-4 shadow-3xs ${hoverBorders[id]}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center font-bold text-slate-800 text-xs border border-slate-200">
                          {id}
                        </span>
                        <div>
                          <p className="font-bold text-slate-800 text-sm sm:text-base leading-snug">{names[id]}</p>
                          <div className="text-[11px] font-semibold mt-1">
                            {gameScore.completed ? (
                              <span className="text-teal-700 bg-teal-50 border border-teal-200/50 px-2.5 py-0.5 rounded-md text-[10px]">Կատարված է</span>
                            ) : (
                              <span className="text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-md text-[10px]">Դեռ չի խաղացվել</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 sm:ml-auto">
                        {gameScore.highScore !== undefined && (
                          <div className="text-right">
                            <p className="text-[9px] uppercase font-bold text-slate-400">Ռեկորդ</p>
                            <p className="text-xs font-bold text-slate-700">{gameScore.highScore} միավոր</p>
                          </div>
                        )}
                        <div className="flex items-center gap-0.5 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200">
                          {[1, 2, 3].map((starIdx) => (
                            <Star 
                              key={starIdx} 
                              className={`w-4 h-4 ${starIdx <= gameScore.stars ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} 
                            />
                          ))}
                        </div>
                        <button
                          onClick={() => setActiveGameId(id)}
                          className="w-24 bg-slate-900 hover:bg-indigo-650 text-white text-xs font-bold py-2 rounded-xl border border-transparent transition-all cursor-pointer shadow-3xs text-center"
                        >
                          {gameScore.completed ? 'Կրկնել' : 'Խաղալ'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Elegant Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-4 mt-12 text-center text-xs text-slate-500 font-semibold">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Իսպաներենի Որոշյալ և Անորոշ Հոդերի Ուսուցում</p>
          <div className="flex gap-4">
            <span className="hover:text-indigo-600 transition-colors cursor-pointer" onClick={() => { setActiveTab('theory'); setActiveGameId(null); }}>Տեսություն</span>
            <span className="hover:text-teal-600 transition-colors cursor-pointer" onClick={() => setActiveTab('games')}>6 Խաղեր</span>
            <span className="hover:text-purple-600 transition-colors cursor-pointer" onClick={() => setActiveTab('progress')}>Առաջընթաց</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components (Helpers & Cards) ---

interface SelectorCardProps {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  score: GameScore | undefined;
  onClick: () => void;
}

function GameSelectorCard({ id, title, subtitle, description, icon, score, onClick }: SelectorCardProps) {
  const isCompleted = score?.completed || false;
  const stars = score?.stars || 0;

  // Elegant modern gradients and border colors
  const hoverBorders = [
    "",
    "hover:border-teal-405 focus:ring-teal-100",
    "hover:border-orange-400 focus:ring-orange-100",
    "hover:border-amber-400 focus:ring-amber-100",
    "hover:border-rose-450 focus:ring-rose-100",
    "hover:border-purple-400 focus:ring-purple-100",
    "hover:border-indigo-400 focus:ring-indigo-100"
  ];

  const iconClasses = [
    "",
    "bg-teal-50 text-teal-600 border border-teal-100",
    "bg-orange-50 text-orange-600 border border-orange-100",
    "bg-amber-50 text-amber-600 border border-amber-100",
    "bg-rose-50 text-rose-600 border border-rose-100",
    "bg-purple-50 text-purple-600 border border-purple-100",
    "bg-indigo-50 text-indigo-600 border border-indigo-100"
  ];

  const borderStyle = hoverBorders[id] || "hover:border-slate-350";
  const iconStyle = iconClasses[id] || "bg-slate-50 text-slate-605 border border-slate-200";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 bg-white border border-slate-250/70 rounded-3xl p-5 shadow-xs ${borderStyle}`}
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-2xl transition-transform duration-300 group-hover:scale-105 ${iconStyle}`}>
            {icon}
          </div>
          {/* Stars display with custom soft box styles */}
          <div className="flex items-center gap-0.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-xl shadow-2xs">
            {[1, 2, 3].map((idx) => (
              <Star key={idx} className={`w-3.5 h-3.5 ${idx <= stars ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans font-extrabold text-slate-850 text-base md:text-lg leading-tight group-hover:text-indigo-600 transition-colors">
            {title}
          </h3>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 mt-1">{subtitle}</p>
          <p className="text-xs text-slate-505 font-semibold leading-relaxed mb-4">{description}</p>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex justify-between items-center mt-3">
        {isCompleted ? (
          <span className="text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-100/50 px-2.5 py-1 rounded-lg flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2]" /> Ավարտված
          </span>
        ) : (
          <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">Սպասում է խաղի</span>
        )}
        <button
          onClick={onClick}
          className="bg-slate-900 hover:bg-indigo-650 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-2xs cursor-pointer"
        >
          Խաղալ ⚡
        </button>
      </div>
    </motion.div>
  );
}


/* ==========================================
   GAME 1: CHOOSE THE CORRECT ARTICLE
   ========================================== */
interface GameProps {
  updateScore: (gameId: number, completed: boolean, stars: number, extra?: Partial<GameScore>) => void;
  scoreState: GameScore | undefined;
  onBack: () => void;
}

/* ==========================================
   GAME 1: CHOOSE THE CORRECT ARTICLE
   ========================================== */
interface GameProps {
  updateScore: (gameId: number, completed: boolean, stars: number, extra?: Partial<GameScore>) => void;
  scoreState: GameScore | undefined;
  onBack: () => void;
}

function Game1ChooseArticle({ updateScore, scoreState, onBack }: GameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = game1Questions[currentIdx];

  const handleOptionClick = (opt: string) => {
    if (isAnswerChecked) return;
    setSelectedOpt(opt);
  };

  const handleCheck = () => {
    if (!selectedOpt || isAnswerChecked) return;
    const isCorrect = selectedOpt === question.correctAnswer;
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
    setIsAnswerChecked(true);
  };

  const handleNext = () => {
    if (currentIdx < game1Questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswerChecked(false);
    } else {
      // Calculate finishes
      const finalStars = correctAnswers >= 8 ? 3 : correctAnswers >= 6 ? 2 : correctAnswers >= 4 ? 1 : 0;
      updateScore(1, true, finalStars, { lastAccuracy: (correctAnswers / game1Questions.length) * 100 });
      setIsFinished(true);
    }
  };

  // Reset Game
  const restartGame = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswerChecked(false);
    setCorrectAnswers(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return <GameFinishedScreen correct={correctAnswers} total={game1Questions.length} onBack={onBack} onRestart={restartGame} />;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-2xl mx-auto w-full break-words">
      {/* Title & Stats */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-sans font-extrabold text-base md:text-lg text-slate-800">Արտիկլների ընտրություն</h3>
          <p className="text-xs text-slate-500 font-semibold">Ընտրե՛ք ճիշտ որոշյալ կամ անորոշ արտիկլը</p>
        </div>
        <div className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
          {currentIdx + 1} / {game1Questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 p-0.5 h-2.5 rounded-full mb-6 overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-300 rounded-full" 
          style={{ width: `${((currentIdx) / game1Questions.length) * 100}%` }} 
        />
      </div>

      {/* Prompt Card */}
      <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 flex flex-col items-center justify-center text-center mb-6 relative">
        <span className="text-[9px] tracking-widest font-bold text-slate-400 bg-white border border-slate-100 px-2 py-0.5 rounded-md absolute top-3">ԳՈՅԱԿԱՆ</span>
        <h4 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-800 my-4 select-none tracking-wide bg-white border border-slate-200/85 px-5 py-3 rounded-2xl shadow-3xs">
          {question.noun}
        </h4>
        <p className="text-xs md:text-sm font-bold text-slate-500 break-words max-w-full">→ {question.armenianTranslation}</p>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {question.options.map((opt) => {
          const isSelected = selectedOpt === opt;
          const isCorrect = opt === question.correctAnswer;
          
          let btnClass = "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50/80 cursor-pointer shadow-2xs";
          if (isSelected && !isAnswerChecked) {
            btnClass = "bg-indigo-50 border-indigo-500 text-indigo-700 font-bold shadow-2xs";
          } else if (isAnswerChecked) {
            if (isCorrect) {
              btnClass = "bg-teal-50 border-teal-300 text-teal-700 font-bold";
            } else if (isSelected && !isCorrect) {
              btnClass = "bg-rose-50 border-rose-300 text-rose-700 font-bold";
            } else {
              btnClass = "bg-white border-slate-100 text-slate-300 opacity-40 cursor-not-allowed shadow-none";
            }
          }

          return (
            <button
              key={opt}
              onClick={() => handleOptionClick(opt)}
              disabled={isAnswerChecked}
              className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold transition-all text-center break-words ${btnClass}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Armenian explanation check block */}
      <AnimatePresence>
        {isAnswerChecked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`border rounded-2xl p-4 mb-6 text-xs md:text-sm leading-relaxed overflow-hidden ${
              selectedOpt === question.correctAnswer
                ? 'bg-teal-50/40 border-teal-200 text-teal-800'
                : 'bg-rose-50/40 border-rose-250 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-2 font-bold mb-1.5">
              {selectedOpt === question.correctAnswer ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>Ճիշտ է։</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-500" />
                  <span>Սխալ է (Ճիշտ պատասխանն է՝ {question.correctAnswer}):</span>
                </>
              )}
            </div>
            <p className="font-medium text-xs md:text-sm break-words hyphens-auto">{question.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button Controls */}
      <div className="flex justify-end pt-3 border-t border-slate-100">
        {!isAnswerChecked ? (
          <button
            onClick={handleCheck}
            disabled={!selectedOpt}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm tracking-wide transition-all cursor-pointer ${
              selectedOpt 
                ? 'bg-slate-900 hover:bg-indigo-600 text-white shadow-2xs' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            ՍՏՈՒԳԵԼ
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {currentIdx < game1Questions.length - 1 ? 'Հաջորդը' : 'Ավարտել'} 
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}


/* ==========================================
   GAME 2: GENDER SORTING
   ========================================== */
function Game2GenderSorting({ updateScore, scoreState, onBack }: GameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; explanation: string } | null>(null);
  const [gameFinished, setGameFinished] = useState(false);
  
  // To show historical categorizations
  const [categorized, setCategorized] = useState<{ word: string; gender: 'masculino' | 'femenino'; isCorrect: boolean }[]>([]);

  const currentItem = game2Words[currentIdx];

  const handleSort = (selectedGender: 'masculino' | 'femenino') => {
    if (feedback) return;
    
    const isCorrect = selectedGender === currentItem.gender;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setFeedback({
      isCorrect,
      explanation: currentItem.explanation
    });

    setCategorized(prev => [
      ...prev,
      {
        word: currentItem.word,
        gender: currentItem.gender,
        isCorrect
      }
    ]);
  };

  const handleNext = () => {
    if (currentIdx < game2Words.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setFeedback(null);
    } else {
      const finalStars = score >= 8 ? 3 : score >= 6 ? 2 : score >= 4 ? 1 : 0;
      updateScore(2, true, finalStars);
      setGameFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setFeedback(null);
    setCategorized([]);
    setGameFinished(false);
  };

  if (gameFinished) {
    return <GameFinishedScreen correct={score} total={game2Words.length} onBack={onBack} onRestart={restartGame} />;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-2xl mx-auto w-full break-words">
      {/* Description Header */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-sans font-extrabold text-base md:text-lg text-slate-800">Գենդերային տեսակավորում</h3>
          <p className="text-xs text-slate-500 font-semibold">Տեղավորե՛ք բառերը համապատասխան սեռի զամբյուղում</p>
        </div>
        <div className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
          {currentIdx + 1} / {game2Words.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2.5 p-0.5 rounded-full mb-6 overflow-hidden">
        <div 
          className="bg-orange-400 h-full transition-all duration-300 rounded-full" 
          style={{ width: `${(currentIdx / game2Words.length) * 100}%` }} 
        />
      </div>

      {/* Current item container */}
      <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 flex flex-col items-center justify-center text-center mb-6 min-h-[160px] relative">
        <span className="text-[9px] tracking-widest font-bold text-slate-400 bg-white border border-slate-200/55 px-2.5 py-1 rounded-md mb-2">
          ԻՍՊԱՆԵՐԵՆ ԲԱՌ
        </span>
        <h4 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-800 mb-1 select-all break-words leading-tight">
          {currentItem.word.split(' ')[0]}
        </h4>
        <p className="text-xs md:text-sm text-slate-500 font-bold break-words">{currentItem.word.substring(currentItem.word.indexOf('('))}</p>
        {currentItem.tip && (
          <span className="text-[10px] md:text-xs text-orange-700 bg-orange-50 border border-orange-100 rounded-xl px-3 py-1.5 mt-3 font-semibold break-words max-w-full">
            Հուշում՝ {currentItem.tip}
          </span>
        )}
      </div>

      {/* Category bins */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleSort('masculino')}
          disabled={!!feedback}
          className={`py-6 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border ${
            feedback 
              ? currentItem.gender === 'masculino'
                ? 'bg-teal-50 border-teal-300 text-teal-700 font-semibold shadow-2xs'
                : 'bg-white border-slate-100 text-slate-300 opacity-40 shadow-none'
              : 'bg-teal-50/35 text-teal-700 border-teal-200 font-semibold hover:bg-teal-50/75 hover:scale-101 active:scale-98 shadow-2xs'
          }`}
        >
          <span className="text-2xl mb-1.5">👨🏻‍💻</span>
          <span className="font-sans text-sm md:text-base font-bold">Արական սեռ</span>
          <span className="text-[9px] text-slate-400 mt-1 uppercase font-bold">Masculino (el/un)</span>
        </button>

        <button
          onClick={() => handleSort('femenino')}
          disabled={!!feedback}
          className={`py-6 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border ${
            feedback 
              ? currentItem.gender === 'femenino'
                ? 'bg-teal-50 border-teal-300 text-teal-700 font-semibold shadow-2xs'
                : 'bg-white border-slate-100 text-slate-300 opacity-40 shadow-none'
              : 'bg-rose-50/30 text-rose-700 border-rose-200 font-semibold hover:bg-rose-50/65 hover:scale-101 active:scale-98 shadow-2xs'
          }`}
        >
          <span className="text-2xl mb-1.5">👩🏼‍💻</span>
          <span className="font-sans text-sm md:text-base font-bold">Իգական սեռ</span>
          <span className="text-[9px] text-slate-400 mt-1 uppercase font-bold">Femenino (la/una)</span>
        </button>
      </div>

      {/* Explanatory notes */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`border rounded-2xl p-4 mb-6 text-xs md:text-sm leading-relaxed overflow-hidden ${
              feedback.isCorrect ? 'bg-teal-50/40 border-teal-200 text-teal-800' : 'bg-rose-50/40 border-rose-250 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-2 font-bold mb-1">
              {feedback.isCorrect ? <CheckCircle2 className="w-4 h-4 text-teal-600" /> : <XCircle className="w-4 h-4 text-rose-500" />}
              <span>{feedback.isCorrect ? "Գերազա՛նց է" : "Սխալ է"}</span>
            </div>
            <p className="font-medium text-xs md:text-sm break-words hyphens-auto">{feedback.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button Controls */}
      <div className="flex justify-between items-center mt-3 border-t border-slate-150 pt-4 gap-4">
        {/* Quick history dots */}
        <div className="flex flex-wrap gap-1.5">
          {game2Words.map((_, idx) => {
            const result = categorized[idx];
            let dotBg = "bg-slate-100 border border-slate-200";
            if (result) {
              dotBg = result.isCorrect ? "bg-teal-500 scale-110" : "bg-rose-500 scale-110";
            } else if (idx === currentIdx) {
              dotBg = "bg-amber-400 animate-pulse scale-120 shadow-2xs";
            }
            return <div key={idx} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${dotBg}`} />;
          })}
        </div>

        {feedback && (
          <button
            onClick={handleNext}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {currentIdx < game2Words.length - 1 ? 'Հաջորդը' : 'Ավարտել'} 
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}


/* ==========================================
   GAME 3: FILL IN THE BLANK
   ========================================== */
function Game3FillBlank({ updateScore, scoreState, onBack }: GameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const currentQuestion = game3Sentences[currentIdx];

  const handleOptionSelect = (opt: string) => {
    if (isChecked) return;
    setSelectedOpt(opt);
  };

  const handleCheck = () => {
    if (!selectedOpt || isChecked) return;
    if (selectedOpt === currentQuestion.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
    setIsChecked(true);
  };

  const handleNext = () => {
    if (currentIdx < game3Sentences.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsChecked(false);
    } else {
      const finalStars = correctCount >= 5 ? 3 : correctCount >= 4 ? 2 : correctCount >= 3 ? 1 : 0;
      updateScore(3, true, finalStars);
      setGameFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsChecked(false);
    setCorrectCount(0);
    setGameFinished(false);
  };

  if (gameFinished) {
    return <GameFinishedScreen correct={correctCount} total={game3Sentences.length} onBack={onBack} onRestart={restartGame} />;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-2xl mx-auto w-full break-words">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-sans font-extrabold text-base md:text-lg text-slate-800">Նախադասությունների լրացում</h3>
          <p className="text-xs text-slate-500 font-semibold">Տեղադրե՛ք համապատասխան արտիկլը համատեքստում</p>
        </div>
        <div className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
          {currentIdx + 1} / {game3Sentences.length}
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-slate-100 h-2.5 p-0.5 rounded-full mb-6 overflow-hidden">
        <div 
          className="bg-amber-500 h-full transition-all duration-300 rounded-full" 
          style={{ width: `${(currentIdx / game3Sentences.length) * 100}%` }} 
        />
      </div>

      {/* Sentence block */}
      <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-5 md:p-6 mb-6">
        <div className="flex items-center gap-2 text-[9px] text-slate-400 font-bold uppercase mb-3 bg-white px-2 py-0.5 border border-slate-200 rounded-md inline-block">
          <span>ԻՍՊԱՆԵՐԵՆ ՆԱԽԱԴԱՍՈՒԹՅՈՒՆ</span>
        </div>
        <div className="font-sans text-base md:text-lg text-slate-800 leading-relaxed font-bold break-words animate-[fadeIn_0.2s_ease-out]">
          {currentQuestion.sentenceBefore}{" "}
          <span className="inline-block bg-white border border-slate-250 text-slate-850 px-3 py-1 rounded-xl mx-1.5 min-w-[70px] text-center font-bold shadow-3xs text-xs md:text-sm select-none">
            {isChecked ? currentQuestion.correctAnswer : selectedOpt || "🤔"}
          </span>{" "}
          {currentQuestion.sentenceAfter}
        </div>
        <div className="mt-4 border-t border-slate-150 pt-3 flex flex-col gap-1">
          <span className="text-[9px] font-bold text-slate-400">ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ</span>
          <p className="text-xs md:text-sm font-semibold text-slate-600 break-words">{currentQuestion.armenianTranslation}</p>
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {currentQuestion.options.map((opt) => {
          const isSelected = selectedOpt === opt;
          const isCorrect = opt === currentQuestion.correctAnswer;
          
          let cardClass = "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50/80 cursor-pointer shadow-2xs";
          if (isSelected && !isChecked) {
            cardClass = "bg-indigo-50 border-indigo-400 text-indigo-700 font-bold shadow-2xs";
          } else if (isChecked) {
            if (isCorrect) {
              cardClass = "bg-teal-50 border-teal-300 text-teal-700 font-bold";
            } else if (isSelected && !isCorrect) {
              cardClass = "bg-rose-50 border-rose-300 text-rose-700 font-bold";
            } else {
              cardClass = "bg-white border-slate-100 text-slate-300 opacity-40 shadow-none cursor-not-allowed";
            }
          }

          return (
            <button
              key={opt}
              disabled={isChecked}
              onClick={() => handleOptionSelect(opt)}
              className={`py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${cardClass}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Feedback notes */}
      <AnimatePresence>
        {isChecked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0 }}
            className={`border rounded-2xl p-4 mb-6 text-xs md:text-sm leading-relaxed overflow-hidden ${
              selectedOpt === currentQuestion.correctAnswer
                ? 'bg-teal-50/40 border-teal-200 text-teal-800'
                : 'bg-rose-50/40 border-rose-250 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold mb-1.5">
              {selectedOpt === currentQuestion.correctAnswer ? (
                <Check className="w-4 h-4 text-teal-650" />
              ) : (
                <X className="w-4 h-4 text-rose-550" />
              )}
              <span>
                {selectedOpt === currentQuestion.correctAnswer ? "Ճիշտ լուծում" : `Կարգավորում՝ (Ճիշտ տարբերակն էր՝ ${currentQuestion.correctAnswer})`}
              </span>
            </div>
            <p className="font-medium text-xs md:text-sm break-words hyphens-auto">{currentQuestion.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button Controls */}
      <div className="flex justify-end pt-3 border-t border-slate-150">
        {!isChecked ? (
          <button
            onClick={handleCheck}
            disabled={!selectedOpt}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm tracking-wide transition-all cursor-pointer ${
              selectedOpt 
                ? 'bg-slate-900 hover:bg-indigo-600 text-white shadow-2xs' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            ՍՏՈՒԳԵԼ
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {currentIdx < game3Sentences.length - 1 ? 'Հաջորդը' : 'Ավարտել'} 
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}


/* ==========================================
   GAME 4: PAIR MATCHER
   ========================================== */
function Game4PairMatcher({ updateScore, scoreState, onBack }: GameProps) {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const [matches, setMatches] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [errorIds, setErrorIds] = useState<string[]>([]);

  // Initialize and Shuffle cards
  useEffect(() => {
    initCards();
  }, []);

  const initCards = () => {
    const spanishList: CardItem[] = game4Pairs.map(p => ({
      id: `es-${p.id}`,
      text: p.spanish,
      type: 'spanish',
      pairId: p.pairId,
      isMatched: false
    }));

    const armenianList: CardItem[] = game4Pairs.map(p => ({
      id: `arm-${p.id}`,
      text: p.armenian,
      type: 'armenian',
      pairId: p.pairId,
      isMatched: false
    }));

    // Combine and shuffle
    const combined = [...spanishList, ...armenianList].sort(() => Math.random() - 0.5);
    setCards(combined);
    setTries(0);
    setMatches(0);
    setGameFinished(false);
    setSelectedCardId(null);
    setErrorIds([]);
  };

  const handleCardClick = (cardId: string) => {
    const clickedCard = cards.find(c => c.id === cardId);
    if (!clickedCard || clickedCard.isMatched || errorIds.length > 0) return;

    // If no card is selected yet
    if (selectedCardId === null) {
      setSelectedCardId(cardId);
      return;
    }

    // Already selected this card
    if (selectedCardId === cardId) {
      setSelectedCardId(null);
      return;
    }

    const previousCard = cards.find(c => c.id === selectedCardId);
    if (!previousCard) return;

    // We have a selection pair
    setTries(prev => prev + 1);

    // Can only match Spanish with Armenian (or vice versa) and they must have same pairId
    const isDifferentType = previousCard.type !== clickedCard.type;
    const isMatch = previousCard.pairId === clickedCard.pairId && isDifferentType;

    if (isMatch) {
      // Correct Match
      setCards(prev => prev.map(c => {
        if (c.id === clickedCard.id || c.id === previousCard.id) {
          return { ...c, isMatched: true };
        }
        return c;
      }));
      setMatches(prev => {
        const newScore = prev + 1;
        if (newScore === game4Pairs.length) {
          // Finished. Calculate stars based on tries (Max 8 perfect, let's say: tries <= 10 -> 3 stars, tries <= 13 -> 2 stars, otherwise 1)
          const stars = tries <= 9 ? 3 : tries <= 13 ? 2 : 1;
          updateScore(4, true, stars);
          setGameFinished(true);
        }
        return newScore;
      });
      setSelectedCardId(null);
    } else {
      // Incorrect Match - Flashes red
      setErrorIds([clickedCard.id, previousCard.id]);
      setSelectedCardId(null);
      
      setTimeout(() => {
        setErrorIds([]);
      }, 900);
    }
  };

  if (gameFinished) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm max-w-sm mx-auto w-full text-center">
        <Trophy className="w-14 h-14 text-amber-500 fill-amber-100 mx-auto mb-4" />
        <h3 className="font-sans font-extrabold text-2xl text-slate-800">Հրաշալի՛ է</h3>
        <p className="text-slate-500 text-xs md:text-sm mt-1 mb-6 font-semibold leading-relaxed">Դուք հաջողությամբ զուգակցեցիք բոլոր {game4Pairs.length} արտիկլները։</p>
        
        <div className="bg-slate-50/70 border border-slate-150 rounded-2xl p-4 mb-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">ՓՈՐՁԵՐԻ ՔԱՆԱԿ</p>
          <p className="text-2xl font-extrabold text-slate-800">{tries} փորձ</p>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={initCards}
            className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase py-2.5 rounded-xl transition-all border border-slate-205 cursor-pointer shadow-3xs"
          >
            Կրկնել
          </button>
          <button
            onClick={onBack}
            className="flex-1 bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs uppercase py-2.5 rounded-xl transition-all cursor-pointer shadow-2xs"
          >
            Վերադառնալ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-4xl mx-auto w-full">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="font-sans font-extrabold text-base md:text-lg text-slate-800">Հոդերի զուգադրում (Pairs Matcher)</h3>
          <p className="text-xs text-slate-500 font-semibold">Միացրե՛ք իսպաներեն արտիկլը իր հայերեն քերականական հատկության հետ</p>
        </div>
        <div className="flex gap-2.5 text-xs font-bold text-slate-650">
          <span className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
            Փորձեր՝ {tries}
          </span>
          <span className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-xl border border-teal-150">
            Միացված՝ {matches} / {game4Pairs.length}
          </span>
        </div>
      </div>

      {/* Grid of mixed cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 my-4">
        {cards.map((card) => {
          const isSelected = card.id === selectedCardId;
          const isError = errorIds.includes(card.id);
          
          let cardStyle = "bg-white border border-slate-200 text-slate-700 shadow-3xs hover:scale-[1.01] hover:border-slate-350 hover:bg-slate-50/40";
          if (card.isMatched) {
            cardStyle = "bg-teal-50/30 border border-teal-200 text-teal-850 scale-[0.99] opacity-90 cursor-not-allowed shadow-none";
          } else if (isSelected) {
            cardStyle = "bg-indigo-50 border border-indigo-450 text-indigo-750 font-bold scale-[1.01] shadow-2xs";
          } else if (isError) {
            cardStyle = "bg-rose-50 border border-rose-350 text-rose-750 font-bold scale-[0.98] duration-200 shadow-none";
          }

          return (
            <motion.button
              whileTap={{ scale: card.isMatched ? 1 : 0.98 }}
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={card.isMatched}
              className={`min-h-[90px] p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${cardStyle} overflow-hidden`}
            >
              <span className={`text-[9px] tracking-wider font-bold uppercase mb-1.5 ${
                card.type === 'spanish' ? 'text-orange-500' : 'text-indigo-500'
              }`}>
                {card.type === 'spanish' ? '🇪🇸 ISPANEREN' : '🇦🇲 Hayeren'}
              </span>
              <span className="text-xs md:text-sm font-bold font-sans leading-tight break-words max-w-full">{card.text}</span>
              {card.isMatched && (
                <span className="text-[9px] font-bold text-teal-650 bg-white border border-teal-150 px-2 py-0.5 rounded-md mt-1.5 flex items-center gap-0.5 shadow-3xs">
                  <Check className="w-3 h-3 text-teal-605" /> Կապված
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-slate-100 text-slate-400 text-xs font-semibold gap-3">
        <p>💡 Հուշում՝ Սեղմեք նախ մեկ իսպաներեն հոդ, ապա դրա հայերեն համապատասխանությունը։</p>
        <button
          onClick={initCards}
          className="text-slate-600 hover:text-indigo-650 font-bold flex items-center gap-1 hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Սկսել նորից
        </button>
      </div>
    </div>
  );
}


/* ==========================================
   GAME 5: FIND AND FIX THE ERROR
   ========================================== */
function Game5ErrorFixer({ updateScore, scoreState, onBack }: GameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const currentCase = game5ErrorCases[currentIdx];

  const handleSelect = (opt: string) => {
    if (isChecked) return;
    setSelectedOpt(opt);
  };

  const handleCheck = () => {
    if (!selectedOpt || isChecked) return;
    if (selectedOpt === currentCase.correctArticle) {
      setCorrectCount(prev => prev + 1);
    }
    setIsChecked(true);
  };

  const handleNext = () => {
    if (currentIdx < game5ErrorCases.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsChecked(false);
    } else {
      const finalStars = correctCount >= 5 ? 3 : correctCount >= 4 ? 2 : correctCount >= 3 ? 1 : 0;
      updateScore(5, true, finalStars);
      setGameFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsChecked(false);
    setCorrectCount(0);
    setGameFinished(false);
  };

  if (gameFinished) {
    return <GameFinishedScreen correct={correctCount} total={game5ErrorCases.length} onBack={onBack} onRestart={restartGame} />;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-2xl mx-auto w-full break-words">
      {/* Target header */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-sans font-extrabold text-base md:text-lg text-slate-800">Սխալների ուղղում (Find the Errors)</h3>
          <p className="text-xs text-slate-500 font-semibold">Բացահայտե՛ք սխալը և ընտրե՛ք ճիշտ տարբերակը</p>
        </div>
        <div className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
          {currentIdx + 1} / {game5ErrorCases.length}
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-slate-100 h-2.5 p-0.5 rounded-full mb-6 overflow-hidden">
        <div 
          className="bg-rose-500 h-full transition-all duration-300 rounded-full" 
          style={{ width: `${(currentIdx / game5ErrorCases.length) * 100}%` }} 
        />
      </div>

      {/* Incorrect card */}
      <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-5 md:p-6 mb-6">
        <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-md mb-2.5 inline-block">
          Սխալ կազմված արտահայտություն ⚠️
        </span>
        <div className="font-sans font-extrabold text-2xl text-rose-600 tracking-wide mt-2">
          {currentCase.incorrectPhrase}
        </div>
        {isChecked && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 border-t border-slate-150 pt-3"
          >
            <span className="text-[9px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-md mb-1.5 inline-block">ՃԻՇՏ ԿԱԶՄՈՒԹՅՈՒՆ</span>
            <p className="font-sans font-extrabold text-xl text-teal-650 mt-1">
              {currentCase.correctPhrase}
            </p>
          </motion.div>
        )}
      </div>

      {/* Options box */}
      <div className="mb-6">
        <span className="text-xs text-slate-500 font-bold mb-2.5 block tracking-wide">Ընտրե՛ք ճիշտ արտիկլը՝</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-1">
          {currentCase.options.map((opt) => {
            const isSelected = selectedOpt === opt;
            const isCorrect = opt === currentCase.correctArticle;

            let optClass = "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50/80 cursor-pointer shadow-3xs hover:border-slate-350";
            if (isSelected && !isChecked) {
              optClass = "bg-rose-50 border border-rose-450 text-rose-700 font-bold shadow-2xs";
            } else if (isChecked) {
              if (isCorrect) {
                 optClass = "bg-teal-50 border border-teal-300 text-teal-700 font-bold";
              } else if (isSelected && !isCorrect) {
                optClass = "bg-rose-50 border border-rose-350 text-rose-700 font-bold";
              } else {
                optClass = "bg-white border-slate-100 text-slate-300 opacity-40 shadow-none cursor-not-allowed";
              }
            }

            return (
              <button
                key={opt}
                disabled={isChecked}
                onClick={() => handleSelect(opt)}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all text-center ${optClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback & Rules */}
      <AnimatePresence>
        {isChecked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`border rounded-2xl p-4 mb-6 text-xs md:text-sm leading-relaxed overflow-hidden ${
              selectedOpt === currentCase.correctArticle
                ? 'bg-teal-50/40 border-teal-200 text-teal-800'
                : 'bg-rose-50/40 border-rose-250 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold mb-1.5">
              {selectedOpt === currentCase.correctArticle ? (
                <CheckCircle2 className="w-4 h-4 text-teal-605" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-550" />
              )}
              <span>{selectedOpt === currentCase.correctArticle ? "Լիովին Ճիշտ է" : "Սխալ է"}</span>
            </div>
            <p className="font-medium text-xs md:text-sm break-words hyphens-auto">{currentCase.armenianExplanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next controls */}
      <div className="flex justify-end pt-3 border-t border-slate-150">
        {!isChecked ? (
          <button
            onClick={handleCheck}
            disabled={!selectedOpt}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm tracking-wide transition-all cursor-pointer ${
              selectedOpt 
                ? 'bg-slate-900 hover:bg-rose-600 text-white shadow-2xs' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            ՈՒՂՂԵԼ
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            {currentIdx < game5ErrorCases.length - 1 ? 'Հաջորդը' : 'Ավարտել'} 
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}


/* ==========================================
   GAME 6: SPEED CHALLENGE
   ========================================== */
function Game6SpeedChallenge({ updateScore, scoreState, onBack }: GameProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [challengeQueue, setChallengeQueue] = useState<Game6Challenge[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameFinished, setGameFinished] = useState(false);
  const [history, setHistory] = useState<{ phrase: string; correct: boolean }[]>([]);
  const [accuracyFeedback, setAccuracyFeedback] = useState<'correct' | 'incorrect' | null>(null);

  // Initialize and shuffle speed challenge cards on mounting/clicking play
  const startChallenge = () => {
    const shuffled = [...game6Challenges].sort(() => Math.random() - 0.5);
    setChallengeQueue(shuffled);
    setCurrentIdx(0);
    setScore(0);
    setTimeLeft(30);
    setHistory([]);
    setGameFinished(false);
    setIsPlaying(true);
    setAccuracyFeedback(null);
  };

  // Timer Effect
  useEffect(() => {
    if (!isPlaying || gameFinished) return;
    
    if (timeLeft <= 0) {
      finishGame();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isPlaying, timeLeft, gameFinished]);

  const handleDecision = (userSayValid: boolean) => {
    if (gameFinished) return;
    const currentCard = challengeQueue[currentIdx];
    if (!currentCard) return;

    const isCorrect = userSayValid === currentCard.isValid;
    if (isCorrect) {
      setScore(prev => prev + 15);
      setAccuracyFeedback('correct');
    } else {
      setScore(prev => Math.max(0, prev - 5));
      setAccuracyFeedback('incorrect');
    }

    setHistory(prev => [
      ...prev,
      { phrase: currentCard.phrase, correct: isCorrect }
    ]);

    setTimeout(() => {
      setAccuracyFeedback(null);
      if (currentIdx < challengeQueue.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        // Shuffled array exhausted, let's load a brand new batch or wrap it up
        finishGame();
      }
    }, 280);
  };

  const finishGame = () => {
    setGameFinished(true);
    // Score thresholds for Stars: e.g. score >= 100 -> 3 stars, score >= 60 -> 2 stars, score >= 30 -> 1 star
    const stars = score >= 100 ? 3 : score >= 60 ? 2 : score >= 30 ? 1 : 0;
    updateScore(6, true, stars, { highScore: score });
  };

  if (!isPlaying) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm max-w-md mx-auto w-full text-center">
        <div className="w-16 h-16 bg-rose-50 border border-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Timer className="w-8 h-8 text-rose-550 animate-pulse" />
        </div>
        <h3 className="font-sans font-extrabold text-2xl text-slate-850">Արագության Մարտահրավեր</h3>
        <p className="text-slate-500 text-xs sm:text-sm mt-2 mb-6 leading-relaxed font-semibold">
          Դուք ունեք <strong>30 վայրկյան</strong>։ Նշե՛ք՝ արդյոք արտիկլի և գոյականի համադրությունը ճիշտ է։ Յուրաքանչյուր ճիշտը տալիս է +15 միավոր, սխալը՝ -5 միավոր։
        </p>
        
        {scoreState?.highScore !== undefined && scoreState.highScore > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-6 text-sm font-bold text-slate-705">
            🥇 Ձեր լավագույն արդյունքը՝ {scoreState.highScore} միավոր
          </div>
        )}

        <button
          onClick={startChallenge}
          className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs md:text-sm uppercase py-3.5 rounded-xl tracking-wider transition-all cursor-pointer shadow-2xs"
        >
          Սկսել Մարտահրավերը 🚀
        </button>
      </div>
    );
  }

  const activeCard = challengeQueue[currentIdx];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm max-w-lg mx-auto w-full">
      {gameFinished ? (
        <div className="text-center">
          <div className="w-14 h-14 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Award className="w-8 h-8 text-amber-500 fill-amber-100" />
          </div>
          <h3 className="font-sans font-extrabold text-2xl text-slate-800">Ժամանակն ավարտվեց՛</h3>
          <p className="text-slate-500 text-xs mt-1 mb-6 font-semibold">Հրաշալի արագություն և ակտիվություն։</p>

          <div className="bg-slate-50 border border-slate-205 rounded-2xl p-5 mb-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">ՁԵՐ ՄԻԱՎՈՐԸ</p>
            <p className="text-4xl font-extrabold text-slate-800 mt-2">{score} միավոր</p>
          </div>

          {/* Correct vs incorrect stats bar */}
          <div className="flex gap-2.5 mb-6">
            <div className="flex-1 bg-teal-50/40 border border-teal-150 p-2.5 text-center rounded-xl">
              <p className="text-[10px] text-teal-605 font-bold uppercase leading-none">Ճիշտ</p>
              <p className="text-base font-extrabold text-[#262626] mt-1">{history.filter(h => h.correct).length}</p>
            </div>
            <div className="flex-1 bg-rose-50/40 border border-rose-150 p-2.5 text-center rounded-xl">
              <p className="text-[10px] text-rose-550 font-bold uppercase leading-none">Սխալ</p>
              <p className="text-base font-extrabold text-[#262626] mt-1">{history.filter(h => !h.correct).length}</p>
            </div>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={startChallenge}
              className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase py-2.5 rounded-xl border border-slate-205 shadow-3xs cursor-pointer transition-all"
            >
              Կրկնել 🚀
            </button>
            <button
              onClick={onBack}
              className="flex-1 bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs uppercase py-2.5 rounded-xl transition-all cursor-pointer shadow-2xs"
            >
              Վերադառնալ
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Active play panel */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5 text-rose-600 font-bold text-xs bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-xl">
              <Timer className="w-3.5 h-3.5" />
              <span>{timeLeft} վրկ ⏱️</span>
            </div>
            <div className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
              Միավոր՝ {score} 🏆
            </div>
          </div>

          {/* Prompt card with visual indicator on correctness/incorrectness */}
          <div className={`border rounded-2xl p-8 text-center flex flex-col justify-center items-center min-h-[170px] transition-colors ${
            accuracyFeedback === 'correct' 
              ? 'bg-teal-50/45 border-teal-200 text-teal-850' 
              : accuracyFeedback === 'incorrect' 
                ? 'bg-rose-50/45 border-rose-200 text-rose-850' 
                : 'bg-slate-50/50 border-slate-150 text-slate-800'
          }`}>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 bg-white px-2.5 py-1 border border-slate-200 rounded-md">Կազմություն</span>
            <span className="font-sans font-extrabold text-2xl text-slate-800 mt-3 tracking-wide break-words max-w-full">
              {activeCard?.phrase}
            </span>
            <span className="text-xs font-semibold text-slate-500 mt-1">({activeCard?.translation})</span>
          </div>

          {/* Quick choices */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button
              onClick={() => handleDecision(true)}
              className="bg-teal-600 hover:bg-teal-750 text-white font-bold py-3.5 rounded-2xl transition-all text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Check className="w-4 h-4" /> Ճիշտ է (True)
            </button>
            <button
              onClick={() => handleDecision(false)}
              className="bg-rose-600 hover:bg-rose-750 text-white font-bold py-3.5 rounded-2xl transition-all text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <X className="w-4 h-4" /> Սխալ է (False)
            </button>
          </div>
        </>
      )}
    </div>
  );
}


/* ==========================================
   WIDGET: COMPLETE SCREEN
   ========================================== */
interface CompletionProps {
  correct: number;
  total: number;
  onBack: () => void;
  onRestart: () => void;
}

function GameFinishedScreen({ correct, total, onBack, onRestart }: CompletionProps) {
  const percent = Math.round((correct / total) * 100);
  let stars = 0;
  let title = "Փորձեք ևս մեկ անգամ";
  let subtitle = "Շարունակե՛ք կարդալ տեսությունը և հաղթահարե՛ք խնդիրները։";

  if (percent >= 100) {
    stars = 3;
    title = "Անթերի արդյունք 🌟";
    subtitle = "Դուք դարձաք հոդերի (արտիկլների) իսկական փորձագետ։";
  } else if (percent >= 75) {
    stars = 2;
    title = "Հիանալի՛ է ✨";
    subtitle = "Գերազանց աշխատանք, ընդամենը մի քանի սխալ։";
  } else if (percent >= 50) {
    stars = 1;
    title = "Լավ է 👍";
    subtitle = "Դուք ունեք լավ հիմք, բայց կարող եք ավելի լավ հանձնել։";
  }

  return (
    <div className="bg-white border border-slate-205 rounded-3xl p-6 sm:p-8 shadow-sm max-w-md mx-auto w-full text-center">
      {/* Stars box */}
      <div className="flex justify-center gap-1.5 mb-4">
        {[1, 2, 3].map((idx) => (
          <Star 
            key={idx} 
            className={`w-9 h-9 ${idx <= stars ? 'text-amber-400 fill-amber-400 scale-105 filter drop-shadow-[0_1.5px_2px_rgba(245,158,11,0.2)]' : 'text-slate-150'}`} 
          />
        ))}
      </div>

      <h3 className="font-sans font-extrabold text-2xl text-slate-800">{title}</h3>
      <p className="text-slate-500 text-xs sm:text-sm mt-1.5 mb-6 leading-relaxed px-2 font-semibold">{subtitle}</p>

      {/* Accuracy card */}
      <div className="bg-slate-55 border border-slate-150 rounded-2xl p-4 mb-6 flex justify-around">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 leading-none">ՃԻՇՏ</span>
          <p className="text-xl font-extrabold text-slate-800 mt-1">{correct} / {total}</p>
        </div>
        <div className="border-r border-slate-200" />
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 leading-none">ԱՐԴՅՈՒՆԱՎԵՏՈՒԹՅՈՒՆ</span>
          <p className="text-xl font-extrabold text-slate-800 mt-1">{percent}%</p>
        </div>
      </div>

      <div className="flex gap-2.5">
        <button
          onClick={onRestart}
          className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase py-2.5 border border-slate-205 rounded-xl shadow-3xs transition-all cursor-pointer"
        >
          Կրկնել
        </button>
        <button
          onClick={onBack}
          className="flex-1 bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs uppercase py-2.5 rounded-xl transition-all cursor-pointer shadow-2xs"
        >
          Վերադառնալ
        </button>
      </div>
    </div>
  );
}
