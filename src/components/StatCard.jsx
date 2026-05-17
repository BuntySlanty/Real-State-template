import { motion } from 'framer-motion'

export default function StatCard({ stat, index }) {
  const Icon = stat.icon

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="bg-primary-black rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[140px]"
    >
      <Icon size={28} className="text-white/80 mb-3" strokeWidth={1.5} />
      <p className="text-white text-2xl font-semibold">{stat.value}</p>
      <p className="text-white/50 text-xs mt-1 tracking-wide">{stat.label}</p>
    </motion.div>
  )
}
