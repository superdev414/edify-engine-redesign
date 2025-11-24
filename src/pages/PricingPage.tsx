import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Sparkles, Zap, Rocket, Crown } from 'lucide-react'

export function PricingPage() {
  const plans = [
    {
      name: 'Free',
      icon: Sparkles,
      price: '$0',
      description: 'Perfect for learning and prototyping',
      features: [
        '1 published world',
        '100 monthly visitors',
        'Basic asset library access',
        'Community support',
        'Web deployment only',
        'Edify Engine branding',
      ],
      cta: 'Start Free',
      popular: false,
    },
    {
      name: 'Creator',
      icon: Zap,
      price: '$29',
      description: 'For serious creators and small teams',
      features: [
        '10 published worlds',
        '10,000 monthly visitors',
        'Full asset library access',
        'Priority support',
        'All platform deployment',
        'Custom domain',
        'Remove branding',
        'Basic analytics',
      ],
      cta: 'Start 14-Day Trial',
      popular: true,
    },
    {
      name: 'Professional',
      icon: Rocket,
      price: '$99',
      description: 'For growing businesses and studios',
      features: [
        'Unlimited published worlds',
        '100,000 monthly visitors',
        'Full asset library + premium',
        'Priority support + Slack',
        'All platform deployment',
        'Custom domain + SSL',
        'Remove branding',
        'Advanced analytics',
        'Team collaboration (5 seats)',
        'API access',
      ],
      cta: 'Start 14-Day Trial',
      popular: false,
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: 'Custom',
      description: 'For large organizations with custom needs',
      features: [
        'Everything in Professional',
        'Unlimited monthly visitors',
        'Dedicated account manager',
        '24/7 phone support',
        'SLA guarantees',
        'Custom integrations',
        'On-premise deployment option',
        'Training and onboarding',
        'Unlimited team seats',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  const faqs = [
    {
      question: 'Can I upgrade or downgrade at any time?',
      answer: 'Yes! You can change your plan at any time. Upgrades take effect immediately, and downgrades take effect at the end of your current billing period.',
    },
    {
      question: 'What happens if I exceed my visitor limit?',
      answer: 'We\'ll notify you when you reach 80% of your limit. If you exceed it, your worlds will continue to work, and you\'ll be charged a small overage fee or prompted to upgrade.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 14-day free trial for paid plans. If you\'re not satisfied within the first 30 days of a paid subscription, contact us for a full refund.',
    },
    {
      question: 'Can I pay annually?',
      answer: 'Yes! Annual plans receive a 20% discount. Contact sales for annual pricing on Professional and Enterprise plans.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and for Enterprise plans, we can arrange invoicing and wire transfers.',
    },
    {
      question: 'Is there a student or educational discount?',
      answer: 'Yes! We offer 50% off Creator and Professional plans for students and educators. Contact us with proof of enrollment or employment.',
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
              <Sparkles className="w-4 h-4 mr-2" />
              Simple, Transparent Pricing
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Choose Your Plan
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Start free and scale as you grow. All plans include core features with no hidden fees.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={plan.popular ? 'lg:scale-105' : ''}
              >
                <Card className={`h-full bg-card/50 backdrop-blur border-border/50 relative ${
                  plan.popular ? 'border-accent shadow-lg shadow-accent/20' : ''
                }`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-accent text-accent-foreground px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <plan.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                      {plan.price !== 'Custom' && <span className="text-muted-foreground">/month</span>}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="space-y-3 mb-6 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 glow-accent' 
                          : 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90'
                      }`}
                      size="lg"
                    >
                      {plan.cta}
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
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="bg-card/50 backdrop-blur border-border/50">
                    <CardHeader>
                      <CardTitle className="text-lg">{faq.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{faq.answer}</p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start with our free tier and upgrade when you're ready. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 glow-accent"
              >
                Start Free
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-accent/50 hover:bg-accent/10"
              >
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
