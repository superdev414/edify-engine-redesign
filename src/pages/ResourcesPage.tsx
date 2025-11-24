import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  BookOpen, 
  Video, 
  Code, 
  MessageCircle, 
  FileText,
  Sparkles,
  ArrowRight,
  Search,
  Lightbulb,
  Users,
  GraduationCap,
  Newspaper
} from 'lucide-react'

export function ResourcesPage() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Complete guides and API references',
      items: [
        { name: 'Getting Started Guide', time: '10 min read' },
        { name: 'Visual Builder Tutorial', time: '15 min read' },
        { name: 'API Reference', time: 'Reference' },
        { name: 'Best Practices', time: '20 min read' },
      ],
      cta: 'View Docs',
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step video courses',
      items: [
        { name: 'Your First World', time: '12 min' },
        { name: 'Advanced Visual Scripting', time: '28 min' },
        { name: 'Multiplayer Setup', time: '18 min' },
        { name: 'Monetization Strategies', time: '15 min' },
      ],
      cta: 'Watch Videos',
    },
    {
      icon: Code,
      title: 'Code Examples',
      description: 'Sample projects and templates',
      items: [
        { name: 'Virtual Gallery Template', time: 'Download' },
        { name: 'Social Hub Starter', time: 'Download' },
        { name: 'Game World Boilerplate', time: 'Download' },
        { name: 'Event Space Template', time: 'Download' },
      ],
      cta: 'Browse Templates',
    },
    {
      icon: MessageCircle,
      title: 'Community Forum',
      description: 'Connect with other creators',
      items: [
        { name: '15.2k Members', time: 'Active' },
        { name: '2.8k Discussions', time: 'This month' },
        { name: 'Expert answers', time: '< 2hr response' },
        { name: 'Weekly events', time: 'Upcoming' },
      ],
      cta: 'Join Community',
    },
  ]

  const guides = [
    {
      title: 'Building Your First Virtual World',
      description: 'A complete walkthrough from concept to deployment',
      category: 'Beginner',
      readTime: '15 min',
      icon: GraduationCap,
    },
    {
      title: 'Optimizing for VR Performance',
      description: 'Best practices for smooth VR experiences',
      category: 'Advanced',
      readTime: '12 min',
      icon: Lightbulb,
    },
    {
      title: 'Monetization Guide for Creators',
      description: 'Strategies to earn from your worlds',
      category: 'Business',
      readTime: '10 min',
      icon: Sparkles,
    },
    {
      title: 'Community Building Strategies',
      description: 'Growing an engaged user base',
      category: 'Marketing',
      readTime: '18 min',
      icon: Users,
    },
    {
      title: 'Asset Creation Guidelines',
      description: 'Creating and importing custom 3D assets',
      category: 'Technical',
      readTime: '25 min',
      icon: FileText,
    },
    {
      title: 'Multiplayer Best Practices',
      description: 'Designing great social experiences',
      category: 'Advanced',
      readTime: '20 min',
      icon: MessageCircle,
    },
  ]

  const updates = [
    {
      date: '2024-01-15',
      title: 'v2.5 Release - AI Assistant & Enhanced Physics',
      description: 'New AI-powered creation tools and improved physics simulation.',
    },
    {
      date: '2024-01-08',
      title: 'Expanded Asset Library',
      description: '5,000 new assets added including architectural elements and natural environments.',
    },
    {
      date: '2023-12-20',
      title: 'Quest 3 Support Now Live',
      description: 'Deploy to Meta Quest 3 with enhanced graphics and performance.',
    },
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
              <BookOpen className="w-4 h-4 mr-2" />
              Learning Resources
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Learn & Grow
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Everything you need to master 3D world creation
            </p>
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search documentation, tutorials, and guides..." 
                className="pl-12 h-12 text-base"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <resource.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl">{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {resource.items.map((item) => (
                        <li key={item.name} className="flex justify-between items-center text-sm">
                          <span className="text-foreground/90">{item.name}</span>
                          <span className="text-muted-foreground text-xs">{item.time}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="w-full group-hover:bg-primary/10">
                      {resource.cta}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
                Popular Guides
              </h2>
              <p className="text-xl text-muted-foreground">
                In-depth articles to level up your skills
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <motion.div
                  key={guide.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all cursor-pointer group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary">{guide.category}</Badge>
                        <span className="text-sm text-muted-foreground">{guide.readTime}</span>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3">
                        <guide.icon className="w-5 h-5" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {guide.title}
                      </CardTitle>
                      <CardDescription>{guide.description}</CardDescription>
                    </CardHeader>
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
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                Latest Updates
              </h2>
              <p className="text-xl text-muted-foreground">
                Stay informed about new features and improvements
              </p>
            </div>
            <div className="max-w-4xl mx-auto space-y-4">
              {updates.map((update, index) => (
                <motion.div
                  key={update.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                            <Newspaper className="w-6 h-6" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-muted-foreground mb-1">{update.date}</div>
                          <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                            {update.title}
                          </h3>
                          <p className="text-muted-foreground">{update.description}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-24 relative bg-gradient-to-b from-background to-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Need Help?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our support team is here to help you succeed
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 glow-accent"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Contact Support
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-accent/50 hover:bg-accent/10"
              >
                <Users className="mr-2 w-5 h-5" />
                Join Community
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
