// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   LogOut,
//   Search,
//   Play,
//   CheckCircle,
//   XCircle,
//   ExternalLink,
//   Shield
// } from 'lucide-react';

// const Dashboard: React.FC = () => {
//   const [url, setUrl] = useState('');
//   const [showResults, setShowResults] = useState(false);
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [similarityScore, setSimilarityScore] = useState<number | null>(null);
//   const [vidId, setVidId] = useState<string>('');

//   type FactCheck = {
//     claim: string;
//     status: 'verified' | 'false';
//     explanation: string;
//     sources: string[];
//   };

//   const [factChecks, setFactChecks] = useState<FactCheck[]>([]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (url) {
//       // Reset state before API call to ensure clean render
//       setShowResults(false);
//       setIsAnalyzing(true);
//       setFactChecks([]);
//       setVidId('');
//       setSimilarityScore(null);

//       try {
//         const res = await fetch('http://localhost:5001/chat', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
//           body: `user_message=${encodeURIComponent(url)}`
//         });
//         const data = await res.json();
//         setFactChecks([...data.fact_checks || []]); // clone array to force re-render
//         setVidId(data.vid_id || '');
//         setSimilarityScore(data.similarity_score ?? null);
//         setIsAnalyzing(false);
//         setShowResults(true);
//       } catch (err) {
//         console.error('Error analyzing:', err);
//         setIsAnalyzing(false);
//       }
//     }
//   };

//   const categorized = {
//     verified: factChecks.filter(fc => fc.status === 'verified'),
//     false: factChecks.filter(fc => fc.status === 'false')
//   };

//   const isNonFactual = similarityScore === null && factChecks.length === 1 && factChecks[0].claim === 'Non-Factual Content';

//   return (
//     <div className="min-h-screen bg-white">
//       <header className="flex justify-between items-center p-8 border-b border-gray-100">
//         <Link to="/" className="flex items-center space-x-3 group">
//           <Shield className="w-10 h-10 text-black group-hover:text-gray-600 transition-colors duration-300" />
//           <div className="logo-font text-3xl text-black group-hover:text-gray-600 transition-colors duration-300">
//             TruthLens
//           </div>
//         </Link>
//         <Link to="/" className="flex items-center space-x-2 px-6 py-3 border-2 border-black rounded-lg text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group">
//           <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
//           <span>Logout</span>
//         </Link>
//       </header>

//       <main className="px-8 pb-8">
//         {!showResults && !isAnalyzing ? (
//           <>
//             {/* ✅ Welcome Box */}
//             <div className="max-w-4xl mx-auto text-center py-16">
//               <div className="mb-16 slide-up">
//                 <h1 className="text-6xl font-bold text-black mb-4">
//                   Welcome back,
//                 </h1>
//                 <h2 className="text-6xl font-bold text-gradient mb-8">
//                   Truth Seeker!
//                 </h2>
                
//                 <div className="glass-card rounded-2xl p-8 max-w-3xl mx-auto mb-12 shadow-elegant">
//                   <p className="text-lg text-gray-600 leading-relaxed mb-4">
//                     FactGuard provides automated fact-checking for YouTube videos, but 
//                     please don't rely solely on our analysis. Always cross-check 
//                     information with other reputable sources, use critical thinking, and 
//                     report any inaccuracies you find.
//                   </p>
//                   <p className="text-black font-medium">
//                     Thank you for using FactGuard responsibly!
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* 🔍 Input Box */}
//             <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-8">
//               <form onSubmit={handleSubmit} className="relative flex items-center gap-4">
//                 <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
//                 <input
//                   type="url"
//                   placeholder="Enter YouTube URL to fact-check..."
//                   value={url}
//                   onChange={e => setUrl(e.target.value)}
//                   className="w-full pl-16 pr-6 py-5 glass-card rounded-2xl text-black placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-black transition-all duration-300 shadow-elegant"
//                 />
//                 <button type="submit" className="btn-primary px-8 py-4 rounded-2xl text-white font-semibold text-lg">
//                   Analyze
//                 </button>
//               </form>
//             </div>
//           </>
//         ) : isAnalyzing ? (
//           <div className="max-w-4xl mx-auto text-center py-16">
//             <div className="glass-card rounded-3xl p-12 shadow-elegant">
//               <div className="animate-spin w-16 h-16 border-4 border-gray-200 border-t-black rounded-full mx-auto mb-8"></div>
//               <h2 className="text-3xl font-bold text-black mb-4">Analyzing Video...</h2>
//               <p className="text-gray-600 text-lg">Our AI is fact-checking the content. This may take a few moments.</p>
//             </div>
//           </div>
//         ) : (
//           <div className="max-w-7xl mx-auto py-8 space-y-12">
//             <div className="grid lg:grid-cols-3 gap-8">
//               <div className="lg:col-span-2">
//                 <div className="glass-card rounded-2xl overflow-hidden shadow-elegant relative">
//                   <div className="aspect-video bg-black relative">
//                     <iframe
//                       width="100%"
//                       height="100%"
//                       src={vidId ? `https://www.youtube.com/embed/${vidId}` : ''}
//                       title="YouTube video player"
//                       frameBorder="0"
//                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                       allowFullScreen
//                       className="w-full h-full"
//                     ></iframe>
//                     <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
//                       <Play className="w-4 h-4" />
//                       <span>Analyzed</span>
//                     </div>
//                     {similarityScore !== null && (
//                       <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
//                         Cosine Similarity: {similarityScore}%
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-col justify-center gap-4">
//                 {isNonFactual ? (
//                   <div className="text-yellow-800 bg-yellow-100 p-4 rounded-xl border border-yellow-300 shadow-sm">
//                     <p className="text-lg font-semibold mb-1">⚠️ Non-Factual Content Detected</p>
//                     <p className="text-sm">{factChecks[0].explanation}</p>
//                   </div>
//                 ) : (
//                   <>
//                     {similarityScore !== null && (
//                       <div className="flex items-center gap-2 text-blue-700 font-semibold text-lg">
//                         <span>Accuracy Score:</span>
//                         <span>{similarityScore}%</span>
//                       </div>
//                     )}
//                     <div className="flex items-center gap-3">
//                       <CheckCircle className="text-green-500" />
//                       <span className="text-lg font-medium">Verified:</span>
//                       <span className="text-green-600 font-bold">{categorized.verified.length}</span>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <XCircle className="text-red-500" />
//                       <span className="text-lg font-medium">False:</span>
//                       <span className="text-red-600 font-bold">{categorized.false.length}</span>
//                     </div>
//                   </>
//                 )}

//                 <button
//                   className="btn-primary mt-6 px-6 py-3 rounded-xl text-white font-semibold"
//                   onClick={() => {
//                     setShowResults(false);
//                     setFactChecks([]);
//                     setUrl('');
//                     setVidId('');
//                     setSimilarityScore(null);
//                   }}
//                 >
//                   Analyze Another
//                 </button>
//               </div>
//             </div>

//             {!isNonFactual && categorized.verified.length > 0 && (
//               <div className="glass-card rounded-2xl p-6 shadow-elegant">
//                 <h3 className="text-2xl font-bold text-green-700 mb-4">✅ Verified (True) Facts</h3>
//                 <div className="space-y-6">
//                   {categorized.verified.map((check, index) => (
//                     <div key={index} className="bg-green-50 border-l-4 border-green-600 p-6 rounded-xl hover:bg-green-100 transition">
//                       <blockquote className="italic font-medium text-black mb-2">"{check.claim}"</blockquote>
//                       <p className="text-gray-700">{check.explanation}</p>
//                       {check.sources.length > 0 && (
//                         <div className="mt-2 flex flex-wrap gap-2">
//                           <span className="font-semibold text-gray-700 mr-2">Sources:</span>
//                           {check.sources.map((source, i) => (
//                             <a
//                               key={i}
//                               href={source}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="bg-black text-white px-3 py-1 rounded-full text-sm hover:bg-gray-800 transition"
//                             >
//                               Source {i + 1}
//                             </a>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {!isNonFactual && categorized.false.length > 0 && (
//               <div className="glass-card rounded-2xl p-6 shadow-elegant">
//                 <h3 className="text-2xl font-bold text-red-700 mb-4">❌ False Claims</h3>
//                 <div className="space-y-6">
//                   {categorized.false.map((check, index) => (
//                     <div key={index} className="bg-red-50 border-l-4 border-red-600 p-6 rounded-xl hover:bg-red-100 transition">
//                       <blockquote className="italic font-medium text-black mb-2">"{check.claim}"</blockquote>
//                       <p className="text-gray-700">{check.explanation}</p>
//                       {check.sources.length > 0 && (
//                         <div className="mt-2 flex flex-wrap gap-2">
//                           <span className="font-semibold text-gray-700 mr-2">Sources:</span>
//                           {check.sources.map((source, i) => (
//                             <a
//                               key={i}
//                               href={source}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="bg-black text-white px-3 py-1 rounded-full text-sm hover:bg-gray-800 transition"
//                             >
//                               Source {i + 1}
//                             </a>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LogOut,
  Search,
  Play,
  CheckCircle,
  XCircle,
  ExternalLink,
  Shield
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const [url, setUrl] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [similarityScore, setSimilarityScore] = useState<number | null>(null);
  const [vidId, setVidId] = useState<string>('');

  type FactCheck = {
    claim: string;
    status: 'verified' | 'false';
    explanation: string;
    sources: string[];
  };

  const [factChecks, setFactChecks] = useState<FactCheck[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      // Reset state before API call to ensure clean render
      setShowResults(false);
      setIsAnalyzing(true);
      setFactChecks([]);
      setVidId('');
      setSimilarityScore(null);

      try {
        const res = await fetch('http://localhost:5001/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `user_message=${encodeURIComponent(url)}`
        });
        const data = await res.json();
        setFactChecks([...data.fact_checks || []]); // clone array to force re-render
        setVidId(data.vid_id || '');
        setSimilarityScore(data.similarity_score ?? null);
        setIsAnalyzing(false);
        setShowResults(true);
      } catch (err) {
        console.error('Error analyzing:', err);
        setIsAnalyzing(false);
      }
    }
  };

  const categorized = {
    verified: factChecks.filter(fc => fc.status === 'verified'),
    false: factChecks.filter(fc => fc.status === 'false')
  };

  const isNonFactual = similarityScore === null && factChecks.length === 1 && factChecks[0].claim === 'Non-Factual Content';

  return (
    <div className="min-h-screen bg-white">
      <header className="flex justify-between items-center p-8 border-b border-gray-100">
        <Link to="/" className="flex items-center space-x-3 group">
          <Shield className="w-10 h-10 text-black group-hover:text-gray-600 transition-colors duration-300" />
          <div className="logo-font text-3xl text-black group-hover:text-gray-600 transition-colors duration-300">
            TruthLens
          </div>
        </Link>
        <Link to="/" className="flex items-center space-x-2 px-6 py-3 border-2 border-black rounded-lg text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group">
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          <span>Logout</span>
        </Link>
      </header>

      <main className="px-8 pb-8">
        {!showResults && !isAnalyzing ? (
          <>
            {/* ✅ Welcome Box */}
            <div className="max-w-4xl mx-auto text-center py-16">
              <div className="mb-16 slide-up">
                <h1 className="text-6xl font-bold text-black mb-4">
                  Welcome back,
                </h1>
                <h2 className="text-6xl font-bold text-gradient mb-8">
                  Truth Seeker!
                </h2>
                
                <div className="glass-card rounded-2xl p-8 max-w-3xl mx-auto mb-12 shadow-elegant">
                  <p className="text-lg text-gray-600 leading-relaxed mb-4">
                    Truthlens provides automated fact-checking for YouTube videos, but 
                    please don't rely solely on our analysis. Always cross-check 
                    information with other reputable sources, use critical thinking, and 
                    report any inaccuracies you find.
                  </p>
                  <p className="text-black font-medium">
                    Thank you for using Truthlens responsibly!
                  </p>
                </div>
              </div>
            </div>

            {/* 🔍 Input Box */}
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-8">
              <form onSubmit={handleSubmit} className="relative flex items-center gap-4">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                <input
                  type="url"
                  placeholder="Enter YouTube URL to fact-check..."
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  className="w-full pl-16 pr-6 py-5 glass-card rounded-2xl text-black placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-black transition-all duration-300 shadow-elegant"
                />
                <button type="submit" className="btn-primary px-8 py-4 rounded-2xl text-white font-semibold text-lg">
                  Analyze
                </button>
              </form>
            </div>
          </>
        ) : isAnalyzing ? (
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="glass-card rounded-3xl p-12 shadow-elegant">
              <div className="animate-spin w-16 h-16 border-4 border-gray-200 border-t-black rounded-full mx-auto mb-8"></div>
              <h2 className="text-3xl font-bold text-black mb-4">Analyzing Video...</h2>
              <p className="text-gray-600 text-lg">Our AI is fact-checking the content. This may take a few moments.</p>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto py-8 space-y-12">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="glass-card rounded-2xl overflow-hidden shadow-elegant relative">
                  <div className="aspect-video bg-black relative">
                    <iframe
                      width="100%"
                      height="100%"
                      src={vidId ? `https://www.youtube.com/embed/${vidId}` : ''}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Play className="w-4 h-4" />
                      <span>Analyzed</span>
                    </div>
                    {similarityScore !== null && (
                      <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Cosine Similarity: {similarityScore}%
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-4">
                {isNonFactual ? (
                  <div className="text-yellow-800 bg-yellow-100 p-4 rounded-xl border border-yellow-300 shadow-sm">
                    <p className="text-lg font-semibold mb-1">⚠️ Non-Factual Content Detected</p>
                    <p className="text-sm">{factChecks[0].explanation}</p>
                  </div>
                ) : (
                  <>
                    {similarityScore !== null && (
                      <div className="flex items-center gap-2 text-blue-700 font-semibold text-lg">
                        <span>Accuracy Score:</span>
                        <span>{similarityScore}%</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <CheckCircle className="text-green-500" />
                      <span className="text-lg font-medium">Verified:</span>
                      <span className="text-green-600 font-bold">{categorized.verified.length}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <XCircle className="text-red-500" />
                      <span className="text-lg font-medium">False:</span>
                      <span className="text-red-600 font-bold">{categorized.false.length}</span>
                    </div>
                  </>
                )}

                <button
                  className="btn-primary mt-6 px-6 py-3 rounded-xl text-white font-semibold"
                  onClick={() => {
                    setShowResults(false);
                    setFactChecks([]);
                    setUrl('');
                    setVidId('');
                    setSimilarityScore(null);
                  }}
                >
                  Analyze Another
                </button>
              </div>
            </div>

            {!isNonFactual && categorized.verified.length > 0 && (
              <div className="glass-card rounded-2xl p-6 shadow-elegant">
                <h3 className="text-2xl font-bold text-green-700 mb-4">✅ Verified (True) Facts</h3>
                <div className="space-y-6">
                  {categorized.verified.map((check, index) => (
                    <div key={index} className="bg-green-50 border-l-4 border-green-600 p-6 rounded-xl hover:bg-green-100 transition">
                      <blockquote className="italic font-medium text-black mb-2">"{check.claim}"</blockquote>
                      <p className="text-gray-700">{check.explanation}</p>
                      {check.sources.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="font-semibold text-gray-700 mr-2">Sources:</span>
                          {check.sources.map((source, i) => (
                            <a
                              key={i}
                              href={source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-black text-white px-3 py-1 rounded-full text-sm hover:bg-gray-800 transition"
                            >
                              Source {i + 1}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!isNonFactual && categorized.false.length > 0 && (
              <div className="glass-card rounded-2xl p-6 shadow-elegant">
                <h3 className="text-2xl font-bold text-red-700 mb-4">❌ False Claims</h3>
                <div className="space-y-6">
                  {categorized.false.map((check, index) => (
                    <div key={index} className="bg-red-50 border-l-4 border-red-600 p-6 rounded-xl hover:bg-red-100 transition">
                      <blockquote className="italic font-medium text-black mb-2">"{check.claim}"</blockquote>
                      <p className="text-gray-700">{check.explanation}</p>
                      {check.sources.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="font-semibold text-gray-700 mr-2">Sources:</span>
                          {check.sources.map((source, i) => (
                            <a
                              key={i}
                              href={source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-black text-white px-3 py-1 rounded-full text-sm hover:bg-gray-800 transition"
                            >
                              Source {i + 1}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
