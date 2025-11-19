import { useState, useEffect } from "react";
import "./App.css";

const languages = [
  { code: "en", name: "Inglês" },
  { code: "es", name: "Espanhol" },
  { code: "fr", name: "francês" },
  { code: "de", name: "Alemão" },
  { code: "pt", name: "Português" },
];

function App() {
  const [sourceLang, setSourceLang] = useState("pt");
  const [targetLang, setTargetLang] = useState("en");
  const [sourcetext, setSourceText] = useState("");
  const [isLoading, setIsloading] = useState(false);
  const [translatedText, setTranslatedText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sourcetext) {
      const delay = setTimeout(() => {
        handleTranslate();
      }, 500);

      return () => clearTimeout(delay);
    }

    
  }, [sourcetext, targetLang, sourceLang]);

  const handleTranslate = async () => {
    setIsloading(true);
    setError("")

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${sourcetext}&langpair=${sourceLang}|${targetLang}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ERROR: ${response.status}`);
      }

      const data = await response.json();

      setTranslatedText(data.responseData.translatedText);
    } catch (err) {
      setError(`Erro ao tentar executar: ${err.message}. tente novamente`);
    } finally {
      setIsloading(false);
    }
  };

  const swapTranslate = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourcetext);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <header className="shadow-md bg-white">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center">
          <h1 className="text-2xl font-normal text-zinc-400">
            Tradutor DevClub
          </h1>
        </div>
      </header>

      <main className="grow flex items-start justify-center py-8 px-4">
        <div className="w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <select
              value={sourceLang}
              onChange={(event) => setSourceLang(event.target.value)}
              className="text-sm text-zinc-400 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>

            <button className="p-2 rounded-full" onClick={swapTranslate}>
              <svg
                className="w-5 h-5 text-zinc-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </button>

            <select
              value={targetLang}
              onChange={(event) => setTargetLang(event.target.value)}
              className="text-sm text-zinc-400 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-4">
                <textarea
                  name=""
                  id=""
                  onChange={(event) => setSourceText(event.target.value)}
                  placeholder="Digite seu texto"
                  className="w-full h-40 text-lg text-zinc-500 bg-transparent resize-none border-none outline-none"
                ></textarea>
              </div>

              <div className="p-4 relative bg-zinc-200 border-gray-200">
                {isLoading ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-spin  rounded-full h-8 w-8 border-t-2 border-blue-500"></div>
                  </div>
                ) : (
                  <p className="h-40 w-full  pl-4 text-lg text-zinc-600">
                    {translatedText}
                  </p>
                )}
              </div>
            </div>
          </div>
          {error && (
            <div className="bg-red-100 border-t border-red-400 text-red-700">
              {error}
            </div>
          )}
        </div>
      </main>

      <footer className=" p-4 bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-3 text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Tradutor Devclub
        </div>
      </footer>
    </div>
  );
}

export default App;
