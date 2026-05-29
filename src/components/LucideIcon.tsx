import { 
  ShieldCheck, 
  Zap, 
  Truck, 
  ChevronDown, 
  ShoppingBag, 
  Sun, 
  Moon, 
  Plus, 
  Minus, 
  Clock, 
  ArrowUpRight, 
  Check, 
  CheckCircle2, 
  AlertTriangle,
  Mail,
  Phone,
  User,
  MapPin,
  Building,
  Info,
  Calendar,
  AlertCircle
} from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
}

/**
 * Resolver component to translate dynamic string names to static Lucide icon elements safely.
 */
export default function LucideIcon({ name, className = "" }: LucideIconProps) {
  switch (name) {
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Truck":
      return <Truck className={className} />;
    case "ChevronDown":
      return <ChevronDown className={className} />;
    case "ShoppingBag":
      return <ShoppingBag className={className} />;
    case "Sun":
      return <Sun className={className} />;
    case "Moon":
      return <Moon className={className} />;
    case "Plus":
      return <Plus className={className} />;
    case "Minus":
      return <Minus className={className} />;
    case "Clock":
      return <Clock className={className} />;
    case "ArrowUpRight":
      return <ArrowUpRight className={className} />;
    case "Check":
      return <Check className={className} />;
    case "CheckCircle2":
      return <CheckCircle2 className={className} />;
    case "AlertTriangle":
      return <AlertTriangle className={className} />;
    case "Mail":
      return <Mail className={className} />;
    case "Phone":
      return <Phone className={className} />;
    case "User":
      return <User className={className} />;
    case "MapPin":
      return <MapPin className={className} />;
    case "Building":
      return <Building className={className} />;
    case "Info":
      return <Info className={className} />;
    case "Calendar":
      return <Calendar className={className} />;
    case "AlertCircle":
      return <AlertCircle className={className} />;
    default:
      return <Info className={className} />;
  }
}
