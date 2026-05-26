import { LazyMotion, domAnimation } from 'framer-motion';
import HomePage from './pages/HomePage';

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <HomePage />
    </LazyMotion>
  );
}

export default App;
