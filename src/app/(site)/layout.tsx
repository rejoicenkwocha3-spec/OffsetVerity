import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><TopBar /><Header /><main>{children}</main><Footer /></>);
}
