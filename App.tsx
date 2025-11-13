import React, { useState, useCallback, useEffect } from 'react';
import { Subject } from './types';
import { generatePoem, refinePoem } from './services/geminiService';
import { PlusIcon, TrashIcon, TurkeyIcon, SparklesIcon, PencilIcon } from './components/icons';

// Fix: Add a global declaration for `window.google` to inform TypeScript about its existence.
declare global {
  interface Window {
    google: any;
  }
}

// --- Authentication ---
// IMPORTANT: Replace with your actual Google Client ID from the Google Cloud Console.
const GOOGLE_CLIENT_ID = "CLIENT ID HERE";

// Add the email addresses of users you want to grant access to.
const AUTHORIZED_USERS = [
  'AUTHORIZED USER 1 EMAIL',
  'AUTHORIZED USER 2 EMAIL',
];

interface User {
  email: string;
  name: string;
  picture: string;
}

// A simple JWT decoder
function decodeJwt(token: string): any {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
}

const SubjectInput: React.FC<{
  subject: Subject;
  onChange: (id: string, field: 'name' | 'description', value: string) => void;
  onRemove: (id: string) => void;
}> = ({ subject, onChange, onRemove }) => {
  return (
    <div className="flex flex-col md:flex-row gap-2 items-center animate-fade-in">
      <input
        type="text"
        placeholder="Subject (e.g., Uncle Bob)"
        value={subject.name}
        onChange={(e) => onChange(subject.id, 'name', e.target.value)}
        className="w-full md:w-1/3 p-2 border border-stone-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
      />
      <input
        type="text"
        placeholder="Description (e.g., tells the same story every year)"
        value={subject.description}
        onChange={(e) => onChange(subject.id, 'description', e.target.value)}
        className="w-full md:flex-1 p-2 border border-stone-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
      />
      <button
        type="button"
        onClick={() => onRemove(subject.id)}
        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition-colors"
        aria-label="Remove subject"
      >
        <TrashIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);

  const [subjects, setSubjects] = useState<Subject[]>([
    { id: crypto.randomUUID(), name: 'Aunt Carol', description: 'Brings a questionable green jello salad' }
  ]);
  const [lineCount, setLineCount] = useState<number>(5);
  const [rhymeScheme, setRhymeScheme] = useState<string>('AABBA');
  const [poem, setPoem] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefining, setIsRefining] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCredentialResponse = useCallback((response: any) => {
    const idToken = response.credential;
    const decodedToken = decodeJwt(idToken);
    if (decodedToken) {
      const currentUser = {
        email: decodedToken.email,
        name: decodedToken.name,
        picture: decodedToken.picture,
      };
      setUser(currentUser);
      if (AUTHORIZED_USERS.includes(currentUser.email)) {
        setIsAuthorized(true);
      }
    }
  }, []);

  const handleSignOut = useCallback(() => {
    setUser(null);
    setIsAuthorized(false);
    // You might want to disable one-tap here if you were using it
    // google.accounts.id.disableAutoSelect();
  }, []);

  useEffect(() => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById('signInDiv'),
        { theme: 'outline', size: 'large', text: 'signin_with', shape: 'rectangular' }
      );
      // Optional: prompt user to sign in if they are not signed in
      // window.google.accounts.id.prompt();
    }
  }, [handleCredentialResponse]);

  const handleAddSubject = () => {
    setSubjects([...subjects, { id: crypto.randomUUID(), name: '', description: '' }]);
  };

  const handleRemoveSubject = (id: string) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  const handleSubjectChange = (id: string, field: 'name' | 'description', value: string) => {
    setSubjects(
      subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPoem('');

    if (rhymeScheme.length !== lineCount) {
        setError(`Rhyming scheme length (${rhymeScheme.length}) must match the number of lines (${lineCount}).`);
        setIsLoading(false);
        return;
    }

    try {
      const result = await generatePoem(subjects, lineCount, rhymeScheme);
      setPoem(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [subjects, lineCount, rhymeScheme]);

  const handleRefinePoem = useCallback(async (type: 'simplify' | 'addElegance') => {
    if (!poem) return;

    setIsRefining(true);
    setError(null);
    try {
      const result = await refinePoem(poem, type);
      setPoem(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during refinement.');
    } finally {
      setIsRefining(false);
    }
  }, [poem]);

  const renderContent = () => {
    if (!user) {
      return (
        <div className="text-center">
            <h2 className="text-2xl font-semibold text-stone-700 mb-4">Welcome to Turkey Notes</h2>
            <p className="text-stone-600 mb-6">Please sign in with Google to continue.</p>
            <div id="signInDiv" className="flex justify-center"></div>
        </div>
      );
    }

    if (!isAuthorized) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-semibold text-stone-700 mb-4">Access Denied</h2>
                <p className="text-stone-600 mb-6">
                    Sorry, <span className="font-medium">{user.email}</span> is not authorized to use this application.
                </p>
                <button onClick={handleSignOut} className="px-4 py-2 text-sm font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-md transition-colors">
                    Sign Out
                </button>
            </div>
        );
    }

    return (
      <>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Subjects Section */}
          <div>
            <h2 className="text-xl font-semibold text-stone-700 mb-3">Poem Subjects</h2>
            <div className="space-y-3">
              {subjects.map((subject) => (
                <SubjectInput
                  key={subject.id}
                  subject={subject}
                  onChange={handleSubjectChange}
                  onRemove={handleRemoveSubject}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleAddSubject}
              className="mt-3 flex items-center gap-2 px-4 py-2 text-sm font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-md transition-colors"
            >
              <PlusIcon className="h-4 w-4" />
              Add Subject
            </button>
          </div>

          {/* Poem Structure Section */}
          <div>
            <h2 className="text-xl font-semibold text-stone-700 mb-3">Poem Structure</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lineCount" className="block text-sm font-medium text-stone-600 mb-1">
                  Number of Lines
                </label>
                <input
                  id="lineCount"
                  type="number"
                  value={lineCount}
                  onChange={(e) => setLineCount(Math.max(1, parseInt(e.target.value, 10)) || 1)}
                  min="1"
                  className="w-full p-2 border border-stone-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
                />
              </div>
              <div>
                <label htmlFor="rhymeScheme" className="block text-sm font-medium text-stone-600 mb-1">
                  Rhyming Scheme
                </label>
                <input
                  id="rhymeScheme"
                  type="text"
                  placeholder="e.g., AABBA, ABAB"
                  value={rhymeScheme}
                  onChange={(e) => setRhymeScheme(e.target.value.toUpperCase())}
                  className="w-full p-2 border border-stone-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
                />
              </div>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-6 text-lg font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-amber-300 disabled:bg-stone-400 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Crafting your note...
              </>
            ) : 'Generate Turkey Note'}
          </button>
        </form>

        {(poem || error || isLoading) && (
          <div className="mt-8 space-y-4">
             <h2 className="text-xl font-semibold text-stone-700 text-center">Your Turkey Note</h2>
            <div className={`p-6 bg-amber-50 rounded-lg min-h-[150px] flex items-center justify-center border-2 border-dashed border-amber-200 transition-opacity ${isRefining ? 'opacity-50' : 'opacity-100'}`}>
              {isLoading && <p className="text-stone-500">Waiting for inspiration...</p>}
              {error && <p className="text-red-600 text-center">{error}</p>}
              {poem && <p className="text-stone-700 text-lg leading-relaxed whitespace-pre-wrap text-center font-serif">{poem}</p>}
            </div>
             {poem && !isLoading && !error && (
              <div className="flex justify-center gap-4 animate-fade-in">
                <button 
                  onClick={() => handleRefinePoem('simplify')}
                  disabled={isRefining}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-wait"
                >
                  <PencilIcon className="h-4 w-4" />
                  Simplify
                </button>
                <button 
                  onClick={() => handleRefinePoem('addElegance')}
                  disabled={isRefining}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-700 bg-purple-100 hover:bg-purple-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-wait"
                >
                  <SparklesIcon className="h-4 w-4" />
                  Add Elegance
                </button>
              </div>
            )}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 font-sans p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <main className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-8 border-t-8 border-amber-600">
        <header className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
            <div>
                <div className="flex justify-center sm:justify-start items-center gap-4">
                    <TurkeyIcon className="h-10 w-10 text-amber-700" />
                    <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 tracking-tight">Turkey Notes</h1>
                </div>
                {isAuthorized && <p className="mt-3 text-lg text-stone-600">Create a Thanksgiving limerick for your loved ones.</p>}
            </div>
            {user && (
                <div className="flex items-center gap-3 mt-4 sm:mt-0">
                    <img src={user.picture} alt="user avatar" className="h-10 w-10 rounded-full" />
                    <div>
                        <p className="font-semibold text-stone-700">{user.name}</p>
                        <button onClick={handleSignOut} className="text-sm text-amber-700 hover:underline">
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </header>

        {renderContent()}

      </main>
    </div>
  );
}
