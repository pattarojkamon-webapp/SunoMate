import React, { useState } from 'react';
import { LinkIcon, FileText, Sparkles, Loader2 } from './Icons';
import { analyzeWebContent } from '../services/geminiService';
import { WebContentResult } from '../types';

interface ContentImporterProps {
  onImport: (summary: string) => void;
}

const ContentImporter: React.FC<ContentImporterProps> = ({ onImport }) => {
  const [activeTab, setActiveTab] = useState<'url' | 'text'>('url');
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImport = async () => {
    if (!inputValue.trim()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await analyzeWebContent(inputValue, activeTab === 'url');
      onImport(`Based on content about "${result.themes.join(', ')}": ${result.summary}`);
    } catch (err) {
      setError("Failed to process content. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 mb-8 border border-suno-secondary/30 bg-gradient-to-b from-suno-card to-suno-dark">
      <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-yellow-400" />
        Import Inspiration
      </h3>
      
      <div className="flex gap-4 mb-4 border-b border-white/10">
        <button
          onClick={() => setActiveTab('url')}
          className={`pb-2 px-1 text-sm font-medium transition-colors ${activeTab === 'url' ? 'text-suno-accent border-b-2 border-suno-accent' : 'text-gray-400 hover:text-white'}`}
        >
          <span className="flex items-center gap-2"><LinkIcon className="w-4 h-4" /> From URL</span>
        </button>
        <button
          onClick={() => setActiveTab('text')}
          className={`pb-2 px-1 text-sm font-medium transition-colors ${activeTab === 'text' ? 'text-suno-accent border-b-2 border-suno-accent' : 'text-gray-400 hover:text-white'}`}
        >
          <span className="flex items-center gap-2"><FileText className="w-4 h-4" /> From Text</span>
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'url' ? (
          <input
            type="url"
            placeholder="https://example.com/article"
            className="w-full p-3 rounded-lg glass-input text-sm"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        ) : (
          <textarea
            placeholder="Paste poem, story, or article text here..."
            className="w-full p-3 rounded-lg glass-input text-sm min-h-[100px]"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        )}

        {error && <p className="text-red-400 text-xs">{error}</p>}

        <button
          onClick={handleImport}
          disabled={isLoading || !inputValue}
          className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-all flex justify-center items-center gap-2 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Analyze & Extract Vibe"}
        </button>
      </div>
    </div>
  );
};

export default ContentImporter;
