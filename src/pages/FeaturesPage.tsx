import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Wand2, 
  Layers, 
  Users, 
  Brain, 
  Globe, 
  Zap,
  Code,
  Palette,
  Server,
  Shield,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react'

export function FeaturesPage() {
  const features = [
    {
      icon: Wand2,
      title: 'Visual World Builder',
      description: 'Drag-and-drop interface for creating stunning 3D environments',
      details: [
        'Intuitive scene composition tools',
        'Real-time preview and editing',
        'Smart object snapping and alignment',
        'Multi-layer scene management'
      ]
    },
    {
      icon: Layers,
      title: 'Asset Library',
      description: 'Thousands of high-quality 3D models and textures',
      details: [
        '10,000+ pre-built 3D assets',
        'PBR materials and textures',
        'Animated character library',
        'Import custom assets (FBX, GLTF)'
      ]
    },
    {
      icon: Brain,
      title: 'Visual Scripting',
      description: 'Add interactivity without writing code',
      details: [
        'Node-based logic system',
        'Pre-built behavior templates',
        'Event triggers and actions',
        'State machine support'
      ]
    },
    {
      icon: Users,
      title: 'Multiplayer Ready',
      description: 'Real-time collaboration and social features',
      details: [
        'Built-in voice chat',
        'Avatar customization',
        'Up to 100 concurrent users',
        'Synchronized object interactions'
      ]
    },
    {
      icon: Globe,
      title: 'Cross-Platform Deploy',
      description: 'Build once, run everywhere',
      details: [
        'Web (WebGL/WebXR)',
        'iOS and Android',
        'VR headsets (Meta Quest, PSVR)',
        'Desktop (Windows, Mac, Linux)'
      ]
    },
    {
      icon: Zap,
      title: 'Instant Publishing',
      description: 'One-click deployment and hosting',
      details: [
        'Global CDN distribution',
        'Auto-scaling infrastructure',
        'Custom domain support',
        'SSL certificates included'
      ]
    },
    {
      icon: Palette,
      title: 'Advanced Graphics',
      description: 'Cutting-edge rendering technology',
      details: [
        'Real-time global illumination',
        'Dynamic shadows and reflections',
        'Post-processing effects',
        'LOD system for performance'
      ]
    },
    {
      icon: Code,
      title: 'Developer API',
      description: 'Extend with custom code when needed',
      details: [
        'JavaScript/TypeScript SDK',
        'REST API access',
        'Webhook integrations',
        'Custom component support'
      ]
    },
    {
      icon: Server,
      title: 'Backend Services',
      description: 'Managed infrastructure for your worlds',
      details: [
        'User authentication',
        'Database and storage',
        'Analytics and insights',
        'A/B testing tools'
      ]
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      description: 'Enterprise-grade protection',
      details: [
        'End-to-end encryption',
        'GDPR compliant',
        'Content moderation tools',
        'User permission system'
      ]
    },
    {
      icon: Headphones,
      title: 'Spatial Audio',
      description: 'Immersive 3D sound design',
      details: [
        'Positional audio system',
        'Audio zones and triggers',
        'Background music layers',
        'Voice chat with spatial audio'
      ]
    },
    {
      icon: Sparkles,
      title: 'AI Assistant',
      description: 'AI-powered creation tools',
      details: [
        'Natural language scene generation',
        'AI texture creation',
        'Smart asset recommendations',
        'Auto-optimization suggestions'
      ]
    }
  ]

  const comparisons = [
    { feature: 'Visual World Builder', edify: true as const, unity: false as const, unreal: false as const },
    { feature: 'No Coding Required', edify: true as const, unity: false as const, unreal: false as const },
    { feature: 'Built-in Hosting', edify: true as const, unity: false as const, unreal: false as const },
    { feature: 'One-Click Deploy', edify: true as const, unity: false as const, unreal: false as const },
    { feature: 'Asset Library (10k+)', edify: true as const, unity: 'partial' as const, unreal: 'partial' as const },
    { feature: 'Multiplayer Built-in', edify: true as const, unity: 'addon' as const, unreal: 'addon' as const },
    { feature: 'Cross-Platform', edify: true as const, unity: true as const, unreal: true as const },
    { feature: 'Visual Scripting', edify: true as const, unity: 'addon' as const, unreal: true as const },
    { feature: 'Free Tier', edify: true as const, unity: 'limited' as const, unreal: 'limited' as const },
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
              Complete Platform
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Everything You Need
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive toolkit for creating, deploying, and monetizing immersive 3D experiences
            </p>
          </motion.div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12">
              <TabsTrigger value="all">All Features</TabsTrigger>
              <TabsTrigger value="creation">Creation</TabsTrigger>
              <TabsTrigger value="deployment">Deploy</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                  >
                    <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="creation" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.filter((_, i) => i < 4).map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                  >
                    <Card className="h-full bg-card/50 backdrop-blur border-border/50">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="deployment" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.filter((_, i) => i >= 4 && i < 8).map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                  >
                    <Card className="h-full bg-card/50 backdrop-blur border-border/50">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.filter((_, i) => i >= 8).map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                  >
                    <Card className="h-full bg-card/50 backdrop-blur border-border/50">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="px-4 py-24 relative bg-gradient-to-b from-background to-card/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              How We Compare
            </h2>
            <p className="text-xl text-muted-foreground">
              See why creators choose Edify Engine over traditional game engines
            </p>
          </motion.div>

          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left p-6 font-semibold">Feature</th>
                      <th className="text-center p-6 font-semibold">
                        <span className="gradient-text">Edify Engine</span>
                      </th>
                      <th className="text-center p-6 font-semibold text-muted-foreground">Unity</th>
                      <th className="text-center p-6 font-semibold text-muted-foreground">Unreal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((row, index) => (
                      <tr key={row.feature} className={index !== comparisons.length - 1 ? 'border-b border-border/50' : ''}>
                        <td className="p-6 font-medium">{row.feature}</td>
                        <td className="text-center p-6">
                          {row.edify === true ? (
                            <CheckCircle2 className="w-6 h-6 text-accent inline-block" />
                          ) : row.edify === 'partial' ? (
                            <span className="text-muted-foreground text-sm">Partial</span>
                          ) : (
                            <span className="text-muted-foreground text-sm">—</span>
                          )}
                        </td>
                        <td className="text-center p-6 text-muted-foreground">
                          {row.unity === true ? (
                            <CheckCircle2 className="w-6 h-6 inline-block" />
                          ) : row.unity === 'addon' ? (
                            <span className="text-sm">Add-on</span>
                          ) : row.unity === 'limited' ? (
                            <span className="text-sm">Limited</span>
                          ) : row.unity === 'partial' ? (
                            <span className="text-sm">Partial</span>
                          ) : (
                            <span className="text-sm">—</span>
                          )}
                        </td>
                        <td className="text-center p-6 text-muted-foreground">
                          {row.unreal === true ? (
                            <CheckCircle2 className="w-6 h-6 inline-block" />
                          ) : row.unreal === 'addon' ? (
                            <span className="text-sm">Add-on</span>
                          ) : row.unreal === 'limited' ? (
                            <span className="text-sm">Limited</span>
                          ) : row.unreal === 'partial' ? (
                            <span className="text-sm">Partial</span>
                          ) : (
                            <span className="text-sm">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 py-24 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Ready to Start Building?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience all features with our free tier. No credit card required.
            </p>
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 glow-accent"
            >
              Start Creating Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
