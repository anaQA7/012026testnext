import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Shield } from 'lucide-react';
import { ContactHost } from './ContactHost';

interface HostCardProps {
  name: string;
  avatar: string;
  joinedDate: string;
  verified: boolean;
}

export function HostCard({ name, avatar, joinedDate, verified }: HostCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-light-gray">
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-16 h-16">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-xl font-semibold text-charcoal mb-1">
            Hosted by {name}
          </h3>
          <p className="text-sm text-warm-gray">Joined {joinedDate}</p>
          {verified && (
            <Badge variant="secondary" className="mt-2 bg-beige">
              <Shield className="w-3 h-3 mr-1" />
              Verified Host
            </Badge>
          )}
        </div>
      </div>
      <ContactHost hostName={name} />
    </div>
  );
}
