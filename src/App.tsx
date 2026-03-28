import { useState, useRef } from 'react';
import { Volume2, Play, Pause } from 'lucide-react';

function App() {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setIsLoading(true);
    setError('');
    setMessage('');
    setAudioUrl('');

    try {
      const response = await fetch(
        'https://dhanushiya04.app.n8n.cloud/webhook/46fa06a0-3c7c-4a1b-9550-7b0fa647b495',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: topic }),
        }
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      if (data.audioFile) {
        setAudioUrl(data.audioFile);
        setMessage('Podcast is ready! Click play to listen');
        setTopic('');
        setIsPlaying(false);
      } else {
        throw new Error('No audio file in response');
      }
    } catch (err) {
      setError('Oops! Something went wrong. Please try again');
      console.error('Error generating podcast:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Podcast Generator
            </h1>
            <p className="text-gray-600 text-sm md:text-base">Create amazing podcasts instantly</p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Type podcast topic here..."
              className="w-full px-6 py-4 text-lg rounded-2xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none transition-colors placeholder-gray-400"
              onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
              disabled={isLoading}
            />

            <button
              onClick={handleGenerate}
              disabled={!topic.trim() || isLoading}
              className="w-full px-6 py-4 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl"
            >
              <Volume2 className="w-6 h-6" />
              Generate Podcast
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 min-h-[200px] flex items-center justify-center">
            {isLoading ? (
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
                </div>
                <p className="text-gray-600 font-medium">Creating podcast... please wait!</p>
              </div>
            ) : error ? (
              <div className="text-center space-y-2">
                <p className="text-2xl font-semibold text-red-500">{error}</p>
              </div>
            ) : audioUrl ? (
              <div className="w-full space-y-4">
                <p className="text-center text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                  {message}
                </p>
                <div className="flex items-center gap-4 bg-white rounded-2xl p-6 shadow-md">
                  <button
                    onClick={togglePlayPause}
                    className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-1" />
                    )}
                  </button>
                  <audio
                    ref={audioRef}
                    src={audioUrl}
                    onEnded={() => setIsPlaying(false)}
                    className="flex-1"
                  />
                  <span className="text-sm text-gray-600 flex-1 truncate">Your Podcast</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-400 text-lg">Podcast will appear here</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
