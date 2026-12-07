import { motion } from 'framer-motion'
import { Globe, ShieldCheck, Wifi, Activity, Cpu } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
      }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-0 z-[999] bg-black overflow-hidden flex items-center justify-center px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_65%)]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />

      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute w-64 h-64 sm:w-[300px] sm:h-[300px] rounded-full border border-cyan-400/20"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Wifi className="text-cyan-400" size={20} />
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <ShieldCheck className="text-cyan-300" size={20} />
          </div>
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Cpu className="text-cyan-200" size={20} />
          </div>
          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2">
            <Activity className="text-cyan-400" size={20} />
          </div>
        </motion.div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="relative w-36 h-36 rounded-full"
        >
          <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-2xl" />
          <div className="absolute inset-2 rounded-full border border-cyan-400/30 bg-white/5 backdrop-blur-2xl shadow-[0_0_60px_rgba(34,211,238,0.2)]" />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-5 rounded-full border border-dashed border-cyan-300/40"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Globe
              className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.85)]"
              size={52}
            />
          </div>
        </motion.div>

        <div className="mt-16 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.16em] uppercase gradient-text">
            Harshani Patil
          </h1>
          <p className="mt-3 text-white/80 tracking-[0.28em] uppercase text-xs sm:text-sm">
            Java Full Stack Developer
          </p>
        </div>
      </div>
    </motion.div>
  )
}
