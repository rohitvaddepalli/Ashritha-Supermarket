import {
  Accessibility,
  Clock,
  Compass,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageSquare,
  Sun,
} from 'lucide-react';

export type IconName =
  | 'leaf'
  | 'sun'
  | 'compass'
  | 'heart-handshake'
  | 'map-pin'
  | 'clock'
  | 'accessibility'
  | 'message-square';

interface PillarIconProps {
  name: IconName;
  className?: string;
}

export function PillarIcon({ name, className = 'h-5 w-5' }: PillarIconProps) {
  switch (name) {
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'accessibility':
      return <Accessibility className={className} aria-hidden="true" />;
    case 'message-square':
      return <MessageSquare className={className} aria-hidden="true" />;
  }
}
