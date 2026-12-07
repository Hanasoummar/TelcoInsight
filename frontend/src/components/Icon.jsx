
import {
  LayoutDashboard,
  Activity,
  ChartNoAxesCombined,
  Info,
  User,
  Users,
  Wifi,
  CreditCard,
  Target,
  ShieldCheck,
  BrainCircuit,
  Database,
  Network,
  CircleCheck,
  TriangleAlert,
  CircleAlert,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  X,
  ExternalLink,
  BookOpen,
  Lightbulb,
  RadioTower,
  TrendingUp,
  TrendingDown,
  Globe,
  Server,
  Monitor,
  Code,
  FlaskConical,
  Layers,
  FileCheck,
  Gauge,
  Clock,
  Container,
  GitBranch,
  CheckCircle,
} from "lucide-react";

const registry = {
  dashboard: LayoutDashboard,
  predict: Activity,
  performance: ChartNoAxesCombined,
  about: Info,

  user: User,
  users: Users,
  wifi: Wifi,
  card: CreditCard,

  target: Target,
  shield: ShieldCheck,
  model: BrainCircuit,
  database: Database,
  network: Network,

  check: CircleCheck,
  "check-circle": CheckCircle,
  warning: TriangleAlert,
  error: CircleAlert,

  arrow: ArrowRight,
  back: ArrowLeft,
  reset: RotateCcw,
  close: X,
  external: ExternalLink,
  book: BookOpen,
  idea: Lightbulb,

  logo: RadioTower,
  up: TrendingUp,
  down: TrendingDown,

  globe: Globe,
  server: Server,
  monitor: Monitor,
  code: Code,
  experiment: FlaskConical,
  layers: Layers,
  validate: FileCheck,
  gauge: Gauge,
  clock: Clock,

  container: Container,
  "git-branch": GitBranch,
};

export default function Icon({ name, size = 18, label }) {
  const Cmp = registry[name];

  if (!Cmp) return null;

  return label ? (
    <Cmp
      size={size}
      strokeWidth={1.75}
      role="img"
      aria-label={label}
    />
  ) : (
    <Cmp
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
      focusable="false"
    />
  );
}
