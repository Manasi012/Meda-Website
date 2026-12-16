// Only the icons named in shared/content.js, so the bundle stays small.
import {
  ShieldCheck, Clock, Handshake, MapPin, Leaf, HeartHandshake, Map, PenTool, FileCheck, HardHat,
  ClipboardCheck, KeyRound, Building2, Waves, Dumbbell, Trees, Baby, Footprints, Gamepad2, Users,
  Shield, Zap, PlugZap, Droplets, Briefcase, GraduationCap, Hospital, ShoppingBag, TrainFront, Plane,
  TrendingUp, HeartPulse, Award, Sun, Recycle, Trophy, Volleyball, Disc, Target, Feather, Flower2,
  Sprout, Armchair, Bath, Sparkles, BookOpen, Film, Coffee, Sofa, Music, Bike, Activity, Medal,
  PartyPopper, Flame, Laptop, Store,
} from 'lucide-react';

const icons = {
  ShieldCheck, Clock, Handshake, MapPin, Leaf, HeartHandshake, Map, PenTool, FileCheck, HardHat,
  ClipboardCheck, KeyRound, Building2, Waves, Dumbbell, Trees, Baby, Footprints, Gamepad2, Users,
  Shield, Zap, PlugZap, Droplets, Briefcase, GraduationCap, Hospital, ShoppingBag, TrainFront, Plane,
  TrendingUp, HeartPulse, Award, Sun, Recycle, Trophy, Volleyball, Disc, Target, Feather, Flower2,
  Sprout, Armchair, Bath, Sparkles, BookOpen, Film, Coffee, Sofa, Music, Bike, Activity, Medal,
  PartyPopper, Flame, Laptop, Store,
};

export function Icon({ name, size = 28, strokeWidth = 1.25, ...rest }) {
  const C = icons[name] || Building2;
  return <C size={size} strokeWidth={strokeWidth} {...rest} />;
}
