import { MotionConfig } from 'framer-motion';
import { useAppRoute } from './utils/router';
import { WomenEntrepreneurshipPage } from './pages/WomenEntrepreneurshipPage';
import { CakeCompetitionPage } from './pages/CakeCompetitionPage';

export function App() {
  const { isWomenPage, navigate } = useAppRoute();

  return (
    <MotionConfig reducedMotion="user">
      {isWomenPage ? (
        <WomenEntrepreneurshipPage onNavigate={navigate} />
      ) : (
        <CakeCompetitionPage onNavigate={navigate} />
      )}
    </MotionConfig>
  );
}

export default App;
