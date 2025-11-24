import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Github, Twitter, Linkedin, Youtube } from 'lucide-react'

interface FooterProps {
  onNavigate: (page: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const navigation = {
    product: [
      { name: 'Features', value: 'features' },
      { name: 'Pricing', value: 'pricing' },
      { name: 'Documentation', value: 'resources' },
    ],
    company: [
      { name: 'About', value: 'about' },
      { name: 'Blog', value: 'resources' },
      { name: 'Careers', value: 'about' },
    ],
    support: [
      { name: 'Help Center', value: 'resources' },
      { name: 'Community', value: 'resources' },
      { name: 'Contact', value: 'about' },
    ],
  }

  const handleNavigate = (page: string) => {
    onNavigate(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-16 px-4 border-t border-border/50 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold gradient-text font-['Orbitron'] mb-4">
              Edify Engine
            </h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Empowering creators to build immersive 3D experiences without code. 
              Join thousands building the future of virtual worlds.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" className="hover:bg-primary/10">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary/10">
                <Github className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary/10">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary/10">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {navigation.product.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigate(item.value)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigate(item.value)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigate(item.value)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Edify Engine. Building the future of immersive experiences.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <button className="hover:text-primary transition-colors">Privacy Policy</button>
            <button className="hover:text-primary transition-colors">Terms of Service</button>
            <button className="hover:text-primary transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
