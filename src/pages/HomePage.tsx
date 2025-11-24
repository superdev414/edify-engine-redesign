import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from '@/components/ui/carousel'
import { StatCounter } from '@/components/StatCounter'
import { FeatureCard } from '@/components/FeatureCard'
import { TestimonialCard } from '@/components/TestimonialCard'
import { 
  Rocket, 
  Zap, 
  BookOpen, 
  Users, 
  Sparkles,
  Brain,
  ChevronDown,
  Box,
  Globe,
  Layers,
  Wand2,
  Coins,
  Workflow,
  ArrowRight,
  Wallet,
  Shield,
  Play
} from 'lucide-react'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!api) return

    const intervalId = setInterval(() => {
      api.scrollNext()
    }, 5000)

    return () => clearInterval(intervalId)
  }, [api])

  return (
    <div className="relative">
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-24 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 max-w-5xl"
        >
          <Badge className="mb-6 px-4 py-2 text-sm bg-accent/20 text-accent border-accent/50 hover:bg-accent/30">
            <Sparkles className="w-4 h-4 mr-2" />
            No-Code 3D World Creation
          </Badge>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="gradient-text">Build Immersive</span>
            <br />
            <span className="text-foreground">Virtual Worlds</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Create stunning 3D experiences and interactive virtual worlds without writing code. 
            Deploy instantly with built-in monetization and true ownership.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 glow-effect group"
            >
              <Rocket className="w-5 h-5 mr-2 group-hover:translate-y-[-2px] transition-transform" />
              Start Building Free
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-accent/50 hover:bg-accent/10"
            >
              <Play className="w-5 h-5 mr-2" />
              Launch Demo
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-primary/50 hover:bg-primary/10"
            >
              <Box className="w-5 h-5 mr-2" />
              Explore Worlds
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <ChevronDown className="w-8 h-8 text-muted-foreground" />
        </motion.div>
      </section>

      <section className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Trusted by Creators Worldwide
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands building the future of immersive experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            <StatCounter end={50000} suffix="+" label="Worlds Created" />
            <StatCounter end={2500} suffix="+" label="Active Creators" />
            <StatCounter end={98} suffix="%" label="Satisfaction Rate" />
            <StatCounter end={150000} suffix="+" label="Monthly Visitors" />
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      <section className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 px-4 py-2 bg-secondary/20 text-secondary-foreground border-secondary/50">
              <Zap className="w-4 h-4 mr-2" />
              Platform Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Everything You Need to Create
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful no-code tools that make 3D creation accessible to everyone
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Wand2}
              title="Visual Builder"
              description="Intuitive drag-and-drop interface"
              details="Create complex 3D scenes with our visual editor. No modeling software or technical knowledge required."
              delay={0}
            />
            <FeatureCard
              icon={Layers}
              title="Asset Library"
              description="Thousands of ready assets"
              details="Access a vast library of 3D models, textures, and environments to jumpstart your project."
              delay={0.1}
            />
            <FeatureCard
              icon={Zap}
              title="Instant Deploy"
              description="Launch in minutes"
              details="One-click deployment to share your world. Deploy to web, mobile, and VR instantly."
              delay={0.2}
            />
            <FeatureCard
              icon={Users}
              title="Multiplayer Ready"
              description="Social experiences built-in"
              details="Add real-time multiplayer with built-in networking, voice chat, and avatars."
              delay={0.3}
            />
            <FeatureCard
              icon={Brain}
              title="Visual Scripting"
              description="Logic without code"
              details="Build interactive behaviors using visual scripting. Animate, trigger, and respond to actions."
              delay={0.4}
            />
            <FeatureCard
              icon={Globe}
              title="Cross-Platform"
              description="Works everywhere"
              details="Your worlds run on desktop, mobile, and VR headsets. Build once, deploy everywhere."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-4 relative bg-gradient-to-b from-background to-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 px-4 py-2 bg-accent/20 text-accent border-accent/50">
              <Coins className="w-4 h-4 mr-2" />
              Monetization & Commerce
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Flexible Payment Options
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Accept payments your way with support for traditional and crypto options including Solana
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Wallet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Multiple Payment Methods</h3>
                  <p className="text-muted-foreground">
                    Accept credit cards, PayPal, and cryptocurrency including Solana. Give your users flexible payment options.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Digital Asset Sales</h3>
                  <p className="text-muted-foreground">
                    Sell in-world items, access passes, and digital collectibles. Built-in commerce tools for creators.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Workflow className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Instant Payouts</h3>
                  <p className="text-muted-foreground">
                    Fast payment processing with automated payouts. Focus on creating while we handle transactions.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border/50 p-8">
                <CardContent className="p-0 space-y-6">
                  <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-border/50">
                    <Coins className="w-24 h-24 text-primary/50" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 gradient-text">Monetization Made Easy</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span><strong className="text-foreground">Subscription Access:</strong> Create recurring revenue with membership tiers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span><strong className="text-foreground">One-Time Purchases:</strong> Sell premium content, items, and experiences</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span><strong className="text-foreground">Crypto Support:</strong> Optional Solana payments for low-fee transactions</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      <section className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              What Creators Are Saying
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real feedback from builders creating immersive experiences
            </p>
          </motion.div>

          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="Edify Engine transformed how I create. I went from concept to a fully deployed VR gallery in less than a week. The built-in monetization tools made selling effortless."
                  author="Sarah Chen"
                  role="Digital Artist & Creator"
                />
              </CarouselItem>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="As someone with zero coding experience, I was skeptical. But the visual scripting tools are incredibly intuitive. I built a multiplayer game world that my community loves."
                  author="Marcus Johnson"
                  role="Community Builder"
                />
              </CarouselItem>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="The asset library is a game-changer. Instead of spending weeks modeling, I focused on experience design. My virtual event space was ready in days, not months."
                  author="Priya Patel"
                  role="Event Producer"
                />
              </CarouselItem>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="I've tried other 3D builders, but Edify's performance is unmatched. Real-time multiplayer with in-world commerce works flawlessly. My users are blown away."
                  author="Alex Rivera"
                  role="Experience Designer"
                />
              </CarouselItem>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="The cross-platform deployment is seamless. I build once and my world runs perfectly on desktop, mobile, and Quest 2. This saves me countless hours."
                  author="Emily Zhang"
                  role="XR Designer"
                />
              </CarouselItem>
              <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  quote="Edify Engine democratizes 3D creation. My students with no technical background are building virtual museums and interactive learning spaces. It's incredible."
                  author="Dr. James Mitchell"
                  role="Educator"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 px-4 py-2 bg-accent/20 text-accent border-accent/50">
              <Rocket className="w-4 h-4 mr-2" />
              Start Creating Today
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              Ready to Build Your World?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of creators building immersive 3D experiences. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 glow-accent group"
              >
                <Rocket className="w-5 h-5 mr-2 group-hover:translate-y-[-2px] transition-transform" />
                Start for Free
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-accent/50 hover:bg-accent/10"
                onClick={() => onNavigate('resources')}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                View Documentation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
