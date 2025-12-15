import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ContentImporter from './components/ContentImporter';
import ResultsDisplay from './components/ResultsDisplay';
import { GENRE_OPTIONS, MOOD_PRESETS, OCCASION_OPTIONS, LANGUAGE_OPTIONS } from './constants';
import { Genre, Occasion, SongParams, GeneratedSong } from './types';
import { generateSongContent } from './services/geminiService';
import { Sparkles, Loader2, Zap, Crown, Heart, Music } from './components/Icons';

const App: React.FC = () => {
  // Form State
  const [topic, setTopic] = useState("");
  const [genre, setGenre] = useState<Genre>(Genre.POP);
  const [mood, setMood] = useState(MOOD_PRESETS[0]);
  const [occasion, setOccasion] = useState<Occasion>(Occasion.PERSONAL);
  const [language, setLanguage] = useState(LANGUAGE_OPTIONS[0]);
  const [customContext, setCustomContext] = useState("");
  
  // App State
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedSong | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic && !customContext) {
      setError("Please enter a topic or import content.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const params: SongParams = {
        topic: topic || "A song inspired by the context",
        genre,
        mood,
        occasion,
        language,
        customContext
      };
      
      const generatedSong = await generateSongContent(params);
      setResult(generatedSong);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate song. Please check your inputs or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImportedContent = (summary: string) => {
    setCustomContext(summary);
    // Auto-fill topic if empty
    if (!topic) setTopic("Inspired by imported content");
  };

  const getOccasionIcon = (occ: Occasion) => {
    switch (occ) {
      case Occasion.ROYAL: return <Crown className="w-4 h-4 text-yellow-500" />;
      case Occasion.ROMANTIC: return <Heart className="w-4 h-4 text-pink-500" />;
      case Occasion.VIRAL: return <Zap className="w-4 h-4 text-cyan-500" />;
      default: return <Music className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-suno-dark text-suno-text font-sans overflow-x-hidden selection:bg-suno-accent selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-blob"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
         <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-pink-900/10 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto p-4 md:p-8">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN - CONTROLS */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Intro Text */}
            <div className="mb-6">
              <h2 className="text-3xl font-display font-bold text-white mb-2">Create Your Hit.</h2>
              <p className="text-gray-400 text-sm">Generate lyrics and style prompts optimized for Suno V3.</p>
            </div>

            {/* Import Module */}
            <ContentImporter onImport={handleImportedContent} />
            
            {/* Custom Context Display (if any) */}
            {customContext && (
               <div className="p-3 bg-white/5 border-l-2 border-green-500 rounded text-xs text-gray-300 mb-4 animate-fade-in">
                  <span className="font-bold text-green-400 block mb-1">Context Active</span>
                  {customContext.substring(0, 100)}...
                  <button onClick={() => setCustomContext("")} className="block mt-2 text-red-400 hover:text-red-300 underline">Clear Context</button>
               </div>
            )}

            {/* Main Form */}
            <div className="glass-panel p-6 rounded-2xl space-y-6">
              
              {/* Topic Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Song Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., A cyberpunk love story in Bangkok"
                  className="w-full p-4 rounded-xl glass-input text-lg placeholder:text-gray-600"
                />
              </div>

              {/* Occasion & Language */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Occasion</label>
                    <div className="relative">
                      <select 
                        value={occasion} 
                        onChange={(e) => setOccasion(e.target.value as Occasion)}
                        className="w-full p-3 rounded-lg glass-input appearance-none cursor-pointer"
                      >
                        {OCCASION_OPTIONS.map(opt => (
                          <option key={opt} value={opt} className="bg-suno-card">{opt}</option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-3 pointer-events-none">
                         {getOccasionIcon(occasion)}
                      </div>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Language</label>
                    <select 
                      value={language} 
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full p-3 rounded-lg glass-input appearance-none cursor-pointer"
                    >
                      {LANGUAGE_OPTIONS.map(opt => (
                        <option key={opt} value={opt} className="bg-suno-card">{opt}</option>
                      ))}
                    </select>
                 </div>
              </div>

              {/* Genre & Mood */}
              <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Genre Style</label>
                    <div className="grid grid-cols-2 gap-2">
                      {GENRE_OPTIONS.slice(0, 6).map((g) => (
                        <button
                          key={g}
                          onClick={() => setGenre(g)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-left ${
                            genre === g 
                              ? 'bg-suno-accent text-white shadow-[0_0_15px_rgba(255,0,85,0.5)]' 
                              : 'bg-white/5 text-gray-400 hover:bg-white/10'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Emotional Tone</label>
                    <select 
                      value={mood} 
                      onChange={(e) => setMood(e.target.value)}
                      className="w-full p-3 rounded-lg glass-input cursor-pointer"
                    >
                      {MOOD_PRESETS.map(m => (
                        <option key={m} value={m} className="bg-suno-card">{m}</option>
                      ))}
                    </select>
                 </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`
                  w-full py-4 rounded-xl font-bold text-lg tracking-wide uppercase transition-all
                  flex items-center justify-center gap-2 relative overflow-hidden group
                  ${isGenerating 
                    ? 'bg-gray-800 cursor-not-allowed text-gray-500' 
                    : 'bg-gradient-to-r from-suno-secondary to-suno-accent text-white hover:scale-[1.02] shadow-lg shadow-purple-900/50'}
                `}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Composing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Generate Song
                  </>
                )}
                {!isGenerating && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>}
              </button>
              
              {error && (
                <div className="p-3 rounded bg-red-900/30 border border-red-500/30 text-red-200 text-sm text-center">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN - RESULTS */}
          <div className="lg:col-span-8">
            {result ? (
              <ResultsDisplay song={result} />
            ) : (
              <div className="h-full min-h-[500px] glass-panel rounded-2xl flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-white/5">
                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <Music className="w-10 h-10 text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-300 mb-2">Ready to Compose</h3>
                <p className="text-gray-500 max-w-sm">
                  Fill out the parameters on the left to generate professional lyrics and style tags for your next AI hit.
                </p>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default App;
