import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './utils/ThemeContext';
import { LanguageProvider } from './i18n/LanguageContext';
import HistoryForm from './pages/HistoryForm';
import Report from './pages/Report';
import Settings from './pages/Settings';
import CaseSimulations from './pages/CaseSimulations';
import ChecklistPage from './pages/ChecklistPage';

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HistoryForm />} />
            <Route path="/report" element={<Report />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/cases" element={<CaseSimulations />} />
            <Route path="/checklist" element={<ChecklistPage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  );
}
