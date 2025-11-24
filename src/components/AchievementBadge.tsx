import { motion } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { LucideIcon } from 'lucide-react'

interface AchievementBadgeProps {
  icon: LucideIcon
  title: string
  description: string
  unlocked?: boolean
  delay?: number
}

export function AchievementBadge({ icon: Icon, title, description, unlocked = true, delay = 0 }: AchievementBadgeProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              delay, 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
            whileHover={{ scale: 1.1 }}
            className={`
              relative w-20 h-20 rounded-2xl flex items-center justify-center cursor-pointer
              transition-all duration-300
              ${unlocked 
                ? 'bg-gradient-to-br from-primary to-secondary glow-effect' 
                : 'bg-muted opacity-50 grayscale'
              }
            `}
          >
            <Icon className="w-10 h-10" />
            {unlocked && (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent pointer-events-none"
              />
            )}
          </motion.div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="text-center">
            <div className="font-semibold">{title}</div>
            <div className="text-sm text-muted-foreground">{description}</div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
