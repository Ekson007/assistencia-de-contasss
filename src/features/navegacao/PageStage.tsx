import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { useLocation, useOutlet } from 'react-router-dom';
import { useNavDirection } from '@/hooks/useNavDirection';

const variants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : dir < 0 ? '-28%' : 0, opacity: dir === 0 ? 0 : 1 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-28%' : dir < 0 ? '100%' : 0, opacity: dir === 0 ? 0 : 0.7 }),
};

/** Troca de tela com transição direcional (mobile) ou apenas fade (computador). */
export function PageStage({ slide }: { slide: boolean }) {
  const location = useLocation();
  const outlet = useOutlet();
  const direction = useNavDirection(slide);

  return (
    <div className="relative h-full overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={location.pathname}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 bg-background will-change-transform"
        >
          {outlet}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
