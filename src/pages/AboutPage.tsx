import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Target, 
  Heart, 
  Lightbulb, 
  Users,
  Globe,
  Sparkles,
  ArrowRight,
  Rocket,
  Shield,
  Zap
} from 'lucide-react'

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Creator-First',
      description: 'Every decision we make starts with one question: How does this empower creators?',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We push boundaries to make advanced 3D creation accessible to everyone.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe the best ideas come from our community of creators.',
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'We protect creator ownership and build tools you can depend on.',
    },
  ]

  const team = [
    {
      name: 'Alex Chen',
      role: 'Founder & CEO',
      bio: 'Former Unity Technologies. Passionate about democratizing 3D creation.',
    },
    {
      name: 'Sarah Martinez',
      role: 'CTO',
      bio: 'Ex-Epic Games engineer. Built real-time multiplayer systems at scale.',
    },
    {
      name: 'Marcus Johnson',
      role: 'Head of Design',
      bio: 'Award-winning XR designer. Previously at Meta Reality Labs.',
    },
    {
      name: 'Priya Patel',
      role: 'Head of Community',
      bio: 'Community builder with 10+ years helping creators succeed.',
    },
  ]

  const milestones = [
    { year: '2021', event: 'Edify Engine founded' },
    { year: '2022', event: '1,000 worlds created' },
    { year: '2023', event: 'Series A funding, $15M' },
    { year: '2024', event: '50,000+ worlds, 2,500+ creators' },
  ]

  return (
    <div className="relative pt-24 pb-16">
      <section className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-6 px-4 py-2 text-sm bg-accent/20 text-accent border-accent/50">
              <Sparkles className="w-4 h-4 mr-2" />
              Our Story
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Building the Future of Creation
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              We're on a mission to make 3D world creation accessible to everyone, not just developers and technical experts.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-border/50">
                <Globe className="w-32 h-32 text-primary/50" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Traditional 3D creation tools require years of technical training. We believe that shouldn't be the case. 
                  Edify Engine was built to empower anyone with a vision to create immersive virtual experiences, regardless of their technical background.
                </p>
              </div>
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded in 2021 by a team of game industry veterans, we've helped thousands of creators bring their virtual worlds to life. 
                  From artists and educators to entrepreneurs and storytellers, our platform enables creativity without barriers.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group text-center">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                        <value.icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                Our Journey
              </h2>
              <p className="text-xl text-muted-foreground">
                Milestones that shaped our platform
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Card className="bg-card/50 backdrop-blur border-border/50 text-center">
                      <CardContent className="p-6">
                        <div className="text-4xl font-bold gradient-text mb-2">
                          {milestone.year}
                        </div>
                        <p className="text-muted-foreground">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                Meet the Team
              </h2>
              <p className="text-xl text-muted-foreground">
                The people building the future of 3D creation
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                    <CardContent className="p-6 text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 mx-auto text-3xl font-bold group-hover:scale-110 transition-transform">
                        {member.name.charAt(0)}
                      </div>
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <div className="text-sm text-accent mb-3">{member.role}</div>
                      <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-24 relative bg-gradient-to-b from-background to-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Rocket className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Join Us</h3>
                  <p className="text-muted-foreground mb-6">
                    We're always looking for talented people to join our mission
                  </p>
                  <Button className="w-full">
                    View Open Positions
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Partner With Us</h3>
                  <p className="text-muted-foreground mb-6">
                    Interested in partnerships and collaborations?
                  </p>
                  <Button variant="outline" className="w-full">
                    Get in Touch
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Press Kit</h3>
                  <p className="text-muted-foreground mb-6">
                    Download our logos, screenshots, and media assets
                  </p>
                  <Button variant="outline" className="w-full">
                    Download Press Kit
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
