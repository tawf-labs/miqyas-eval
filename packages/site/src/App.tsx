import { BrowserRouter, Routes, Route } from "react-router-dom";
import Leaderboard from "./pages/Leaderboard.js";
import ModelDetail from "./pages/ModelDetail.js";
import Methodology from "./pages/Methodology.js";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <header className="border-b border-stone-200 bg-white px-6 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <a href="/" className="text-xl font-bold tracking-tight">
              Miqyas
              <span className="ml-1 text-xs font-normal text-stone-400">
                مِقْيَاس
              </span>
            </a>
            <nav className="flex gap-6 text-sm text-stone-500">
              <a href="/" className="hover:text-stone-900">Leaderboard</a>
              <a href="/methodology" className="hover:text-stone-900">Methodology</a>
              <a href="https://github.com/mzf11125/miqyas-eval" className="hover:text-stone-900">GitHub</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-10">
          <Routes>
            <Route path="/" element={<Leaderboard />} />
            <Route path="/models/:slug" element={<ModelDetail />} />
            <Route path="/methodology" element={<Methodology />} />
          </Routes>
        </main>
        <footer className="border-t border-stone-200 px-6 py-8 text-center text-xs text-stone-400">
          Miqyas Eval is an open-source project by Muhammad Zidan Fatonie.
          Ground truth data provided by{" "}
          <a href="https://data.techforpalestine.org" className="underline hover:text-stone-600">
            Palestine Datasets
          </a>.
        </footer>
      </div>
    </BrowserRouter>
  );
}
