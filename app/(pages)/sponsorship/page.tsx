'use client'

import { Button } from '@/components/ui/Button'
import { Trophy, Users, Target, TrendingUp } from 'lucide-react'

export default function SponsorshipPage() {
  const sponsorshipOpportunities = [
    {
      id: '1',
      title: 'Tournament Sponsorship',
      description: 'Sponsor our weekend tournaments and get your brand in front of 50+ players',
      price: 500,
      benefits: ['Logo on tournament banners', 'Social media mentions', 'Player kit branding'],
      type: 'event',
    },
    {
      id: '2',
      title: 'Club Partnership',
      description: 'Become an official club partner and support our growing community',
      price: 1000,
      benefits: ['Club logo on website', 'Monthly social posts', 'Event naming rights'],
      type: 'club',
    },
    {
      id: '3',
      title: 'Equipment Sponsor',
      description: 'Provide equipment for our training sessions and get recognition',
      price: 300,
      benefits: ['Equipment branding', 'Training session mentions', 'Community shoutouts'],
      type: 'equipment',
    },
  ]

  const handleContactSponsor = (opportunityId: string) => {
    console.log('Contacting sponsor for opportunity:', opportunityId)
    // Handle contact logic
  }

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-xl font-bold text-gradient mb-2">Sponsorship</h1>
        <p className="text-text-secondary text-sm">
          Connect with local businesses and grow your brand through nohejbal
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <Target className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">1,200+</div>
          <div className="text-xs text-text-secondary">Active Players</div>
        </div>
        <div className="card text-center">
          <Users className="w-6 h-6 text-accent mx-auto mb-2" />
          <div className="text-lg font-bold text-accent">15</div>
          <div className="text-xs text-text-secondary">Partner Brands</div>
        </div>
        <div className="card text-center">
          <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">85%</div>
          <div className="text-xs text-text-secondary">Engagement Rate</div>
        </div>
      </div>

      {/* Sponsorship Opportunities */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Sponsorship Opportunities</h2>
        <div className="space-y-4">
          {sponsorshipOpportunities.map((opportunity) => (
            <div key={opportunity.id} className="card">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary mb-1">
                    {opportunity.title}
                  </h3>
                  <p className="text-sm text-text-secondary mb-2">
                    {opportunity.description}
                  </p>
                  <div className="text-lg font-bold text-accent">
                    ${opportunity.price}
                  </div>
                </div>
                <div className="ml-3">
                  <Trophy className="w-8 h-8 text-accent" />
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-text-primary mb-2">Benefits:</h4>
                <ul className="space-y-1">
                  {opportunity.benefits.map((benefit, index) => (
                    <li key={index} className="text-xs text-text-secondary flex items-center">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="primary"
                className="w-full"
                onClick={() => handleContactSponsor(opportunity.id)}
              >
                Contact for Sponsorship
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Become a Sponsor CTA */}
      <div className="card text-center">
        <Trophy className="w-12 h-12 text-accent mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          Become a Sponsor
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          Reach passionate nohejbal players and grow your business with our engaged community.
        </p>
        <Button variant="accent" className="w-full">
          Get Started
        </Button>
      </div>

      {/* Current Sponsors */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">Our Sponsors</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <div className="w-8 h-8 bg-primary rounded-full mx-auto mb-2"></div>
            <p className="text-xs font-medium">SportPro</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <div className="w-8 h-8 bg-primary rounded-full mx-auto mb-2"></div>
            <p className="text-xs font-medium">FitLife</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <div className="w-8 h-8 bg-primary rounded-full mx-auto mb-2"></div>
            <p className="text-xs font-medium">EnergyDrink</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <div className="w-8 h-8 bg-primary rounded-full mx-auto mb-2"></div>
            <p className="text-xs font-medium">Local Gym</p>
          </div>
        </div>
      </div>
    </div>
  )
}

