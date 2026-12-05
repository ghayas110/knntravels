import {
  AirplaneTilt,
  Armchair,
  Certificate,
  ClipboardText,
  IdentificationCard,
  Moon,
  Package,
  Van,
} from "@phosphor-icons/react/dist/ssr";

const map = {
  visa: IdentificationCard,
  umrah: Moon,
  tickets: AirplaneTilt,
  mobile: Van,
  attestation: Certificate,
  lounge: Armchair,
  courier: Package,
  check: ClipboardText,
} as const;

export function ServiceIcon({ name, size = 24 }: { name: string; size?: number }) {
  const Icon = map[name as keyof typeof map] ?? IdentificationCard;
  return <Icon size={size} weight="duotone" />;
}
