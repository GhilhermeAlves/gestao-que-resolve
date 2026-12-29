"use client";

import {
  Award,
  Bot,
  Building2,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  HardHat,
  KeyRound,
  Landmark,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Wallet,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "compass":
      return <Compass className={className} />;
    case "graduation-cap":
      return <GraduationCap className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "shield-check":
      return <ShieldCheck className={className} />;
    case "file-text":
      return <FileText className={className} />;
    case "share-2":
      return <Share2 className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "wallet":
      return <Wallet className={className} />;
    case "award":
      return <Award className={className} />;
    case "key-round":
      return <KeyRound className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "building-2":
      return <Building2 className={className} />;
    case "hard-hat":
      return <HardHat className={className} />;
    default:
      return <Compass className={className} />;
  }
}
