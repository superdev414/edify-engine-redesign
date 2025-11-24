import { Card, CardContent } from '@/components/ui/card'
import { Quote } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  avatar?: string
}

export function TestimonialCard({ quote, author, role, avatar }: TestimonialCardProps) {
  return (
    <div className="h-full p-1">
      <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-6">
          <Quote className="w-8 h-8 text-primary/50 mb-4" />
          <p className="text-foreground/90 mb-6 leading-relaxed">
            "{quote}"
          </p>
          <div className="flex items-center gap-3">
            {avatar ? (
              <img 
                src={avatar} 
                alt={author}
                className="w-12 h-12 rounded-full border-2 border-primary/30"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg font-bold">
                {author.charAt(0)}
              </div>
            )}
            <div>
              <div className="font-semibold text-foreground">{author}</div>
              <div className="text-sm text-muted-foreground">{role}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
