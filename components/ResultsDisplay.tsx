import React, { useState } from 'react';
import { GeneratedSong, GeneratedSection } from '../types';
import { Copy, ExternalLink, Music, PlayCircle, Check } from './Icons';

interface ResultsDisplayProps {
  song: GeneratedSong;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ song }) => {
  const [copiedStyle, setCopiedStyle] = useState(false);
  const [copiedLyrics, setCopiedLyrics] = useState(false);

  const copyToClipboard = (text: string, isStyle: boolean) => {
    navigator.clipboard.writeText(text);
    if (isStyle) {
      setCopiedStyle(true);
      setTimeout(() => setCopiedStyle(false), 2000);
    } else {
      setCopiedLyrics(true);
      setTimeout(() => setCopiedLyrics(false), 2000);
    }
  };

  const openSuno = () => {
    window.open('https://suno.com/create', '_blank');
  };

  const fullLyrics = song.lyrics.map(s => `[${s.type}]\n${s.content}`).join('\n\n');

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Header Result */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-suno-accent bg-gradient-to-r from-suno-card to-transparent">
        <h2 className="text-3xl font-display font-bold text-white mb-2">{song.title}</h2>
        <p className="text-sm text-gray-400 italic mb-4">{song.explanation}</p>
        
        {/* Style Prompt Box */}
        <div className="bg-black/40 p-4 rounded-xl border border-white/10 relative group">
          <label className="text-xs uppercase tracking-wider text-suno-secondary font-bold mb-2 block">
            Suno Style Prompt
          </label>
          <p className="text-suno-accent font-mono text-sm leading-relaxed pr-8">
            {song.stylePrompt}
          </p>
          <div className="flex gap-2 mt-4">
             <button
              onClick={() => copyToClipboard(song.stylePrompt, true)}
              className="flex-1 py-2 bg-suno-secondary hover:bg-suno-secondary/80 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              {copiedStyle ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedStyle ? "Copied!" : "Copy Style"}
            </button>
            <button
              onClick={openSuno}
              className="flex-1 py-2 bg-white text-black hover:bg-gray-200 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Open Suno
            </button>
          </div>
        </div>
      </div>

      {/* Lyrics Display */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold text-lg">Lyrics Sheet</h3>
          </div>
          <button 
             onClick={() => copyToClipboard(fullLyrics, false)}
             className="text-xs flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
          >
            {copiedLyrics ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copiedLyrics ? "Copied" : "Copy All"}
          </button>
        </div>
        <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto custom-scrollbar">
          {song.lyrics.map((section: GeneratedSection, idx: number) => (
            <div key={idx} className="relative pl-4 border-l-2 border-white/10 hover:border-suno-accent transition-colors">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-suno-dark border-2 border-gray-600 flex items-center justify-center">
                 <div className="w-1.5 h-1.5 rounded-full bg-suno-accent"></div>
              </span>
              <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest">{section.type}</h4>
              <p className="whitespace-pre-line leading-relaxed text-gray-200 font-sans text-lg">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
