import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { ChevronLeft, KeyRound, Sparkles, Globe, Tag, Music, Info, Share2, Printer, Copy } from 'lucide-react';

function SongDetail() {
    const { song } = usePage().props;
    
    const lyrics = song.lyrics || [];
    const categories = song.categories || [];  
    const [activeLyricId, setActiveLyricId] = useState(
        lyrics.length ? lyrics[0].id : null
    );
    
    const activeLyric = lyrics.find(
        lyric => lyric.id === activeLyricId
    ); 



  const copyLyricsToClipboard = () => {
    if (activeLyric) {
      navigator.clipboard.writeText(activeLyric.content);
    }
  };



  if (!song) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 space-y-4" id="song-not-found-state">
        <Music className="w-16 h-16 text-slate-300 mx-auto" />
        <h2 className="text-2xl font-extrabold text-slate-900">Song Not Found</h2>
        <p className="text-slate-500 font-medium">
          The song you are looking for might have been moved, set to draft, or does not exist.
        </p>
        <button
          onClick={() => router.visit(route('songs.index'))}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-colors"
        >
          Back to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in" id="song-detail-root">
    <Head title={song.title} />

      {/* Back button */}
      <button
        id="detail-back-btn"
        onClick={() => router.visit(route('songs.index'))}
        className="flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Directory</span>
      </button>

      {/* Main Grid: Info + Sheet/Lyrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* LEFT COLUMN: Metadata Sheets */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            <div>
              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {song.genre?.name || 'General'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
                {song.title}
              </h1>
              <p className="text-slate-500 text-base font-semibold">
                by {song.artist}
              </p>
            </div>

            {/* Pivot Category list */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => router.visit(route('categories.show', cat.slug))}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}

            {/* Meta Cards List */}
            <div className="border-t border-slate-100 pt-5 space-y-4">
              {song.original_key && (
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Original Key</p>
                    <p className="text-sm font-bold text-slate-800">{song.original_key}</p>
                  </div>
                </div>
              )}

              {song.style?.name&& (
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-violet-50 text-violet-600 rounded-xl">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Music Style</p>
                    <p className="text-sm font-bold text-slate-800">{song.style?.nam}</p>
                  </div>
                </div>
              )}

              {song.language?.name && (
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Language</p>
                    <p className="text-sm font-bold text-slate-800">{song.language?.name}</p>
                  </div>
                </div>
              )}

              {song.album && (
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Album Name</p>
                    <p className="text-sm font-bold text-slate-800">{song.album}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Transpose & Capo Info Sheet */}
            {song.transpose && (
              <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-amber-800 font-bold text-xs uppercase tracking-wider">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Performance / Transpose Guide</span>
                </div>
                <p className="text-slate-700 text-xs font-semibold leading-relaxed">
                  {song.transpose}
                </p>
              </div>
            )}
          </div>

          {/* Meaning / Story Card */}
          {song.idea && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider text-slate-400">Theme / Song Meaning</h3>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                "{song.idea}"
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Lyrics Reader & Chord Version Tabs */}
        <div className="space-y-6 lg:col-span-2">
          {/* Header Action / Tabs */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-slate-900">Song Lyrics Sheet</h2>
                <p className="text-xs text-slate-500 font-semibold">Switch arrangements and formats below</p>
              </div>

              {/* Utility buttons */}
              <div className="flex gap-2">
                <button
                  id="lyric-copy-btn"
                  onClick={copyLyricsToClipboard}
                  disabled={lyrics.length === 0}
                  className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-indigo-600 transition-colors border border-slate-200 bg-white"
                  title="Copy Lyrics"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  id="lyric-print-btn"
                  onClick={() => window.print()}
                  className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-indigo-600 transition-colors border border-slate-200 bg-white"
                  title="Print Lyrics"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabs for Multiple Versions */}
            {lyrics.length > 1 && (
              <div className="flex flex-wrap gap-2" id="lyrics-versions-tabs">
                {lyrics.map(lyr => (
                  <button
                    key={lyr.id}
                    id={`lyric-tab-${lyr.id}`}
                    onClick={() => setActiveLyricId(lyr.id)}
                    className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all ${
                      activeLyricId === lyr.id
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lyr.version_label || 'Alternate Version'}
                  </button>
                ))}
              </div>
            )}

            {/* Lyrics Content Display Block */}
            {lyrics.length > 0 && activeLyric ? (
              <div className="relative bg-amber-50/40 rounded-2xl p-6 sm:p-8 border border-amber-100/50 max-h-[700px] overflow-y-auto">
                <p className="text-xs font-bold text-amber-800/60 uppercase tracking-widest mb-4 border-b border-amber-100/50 pb-2">
                  Arrangement: {activeLyric.version_label || 'Original'}
                </p>
                <div
                  id="lyric-text-content"
                  className="text-slate-800 leading-8 text-base md:text-lg whitespace-pre-wrap font-sans tracking-wide pr-2"
                >
                  {activeLyric.content}
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-slate-400 space-y-2">
                <Music className="w-12 h-12 mx-auto text-slate-300" />
                <p className="font-semibold text-sm">No lyrics content available for this song.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

SongDetail.layout = (page) => (
    <PublicLayout>
        {page}
    </PublicLayout>
);

export default SongDetail;
