import { createBrowserRouter } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import CheckupPage from '../pages/CheckupPage';
import ResultPage from '../pages/ResultPage';
import RecoveryPage from '../pages/RecoveryPage';
import ProgressPage from '../pages/ProgressPage';
import HistoryPage from '../pages/HistoryPage';
import NotFoundPage from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/checkup', element: <CheckupPage /> },
  { path: '/result/:checkupId', element: <ResultPage /> },
  { path: '/recovery/:checkupId', element: <RecoveryPage /> },
  { path: '/progress/:checkupId', element: <ProgressPage /> },
  { path: '/history', element: <HistoryPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
