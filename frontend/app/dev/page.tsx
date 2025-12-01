import { DeveloperDashboard } from "../components/DeveloperDashboard";

export default function DevPage() {
  // Simple environment check (in real app, use process.env.NODE_ENV or specific flag)
  // For demo, we just render it.
  return <DeveloperDashboard />;
}
