import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-neutral-900 pt-20">
      <div className="text-center px-4">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="text-8xl mb-6 animate-float inline-block">🚴</motion.div>
        <h1 className="text-6xl sm:text-8xl font-black text-neutral-900 dark:text-white mb-2">404</h1>
        <h2 className="text-2xl font-bold text-neutral-600 dark:text-neutral-300 mb-4">Page Not Found</h2>
        <p className="text-neutral-400 mb-8 max-w-sm mx-auto">
          Looks like you've taken a wrong turn. The page you're looking for doesn't exist.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/" className="btn-primary">Go Home</Link>
          <Link to="/bikes" className="btn-ghost">Browse Bikes</Link>
        </div>
      </div>
    </div>
  );
}
