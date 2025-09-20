import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { Heart, DollarSign, Users } from 'lucide-react';

interface SponsorshipCardProps {
  sponsor: {
    sponsorId: string;
    name: string;
    logoUrl?: string;
    description: string;
    sponsorshipTypes: string[];
    contactInfo: string;
    website?: string;
  };
  onContact: (sponsorId: string) => void;
}

export function SponsorshipCard({ sponsor, onContact }: SponsorshipCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
          {sponsor.logoUrl ? (
            <img
              src={sponsor.logoUrl}
              alt={sponsor.name}
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <span className="text-white font-bold text-lg">
              {sponsor.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="heading text-text-primary mb-2">{sponsor.name}</h3>
          <p className="body text-text-secondary mb-3">{sponsor.description}</p>

          <div className="mb-4">
            <h4 className="text-sm font-semibold text-text-primary mb-2">Sponsorship Types:</h4>
            <div className="flex flex-wrap gap-2">
              {sponsor.sponsorshipTypes.map((type, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>Various Budgets</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>Local Focus</span>
              </div>
            </div>

            <div className="flex space-x-2">
              {sponsor.website && (
                <SecondaryButton
                  onClick={() => window.open(sponsor.website, '_blank')}
                  className="text-xs"
                >
                  Website
                </SecondaryButton>
              )}
              <PrimaryButton
                onClick={() => onContact(sponsor.sponsorId)}
                className="text-xs"
              >
                Contact
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

