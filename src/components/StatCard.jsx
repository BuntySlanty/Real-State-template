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
      className="flex min-h-[158px] flex-col items-center justify-center rounded-[20px] bg-primary-black p-6 text-center"
    >
      <Icon size={28} className="mb-3 text-white/80" strokeWidth={1.5} />
      <p className="text-2xl font-semibold text-white">{stat.value}</p>
      <p className="mt-1 text-xs tracking-wide text-white/50">{stat.label}</p>
    </motion.div>
  )
}
