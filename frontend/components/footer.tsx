import Link from "next/link"
import { Github, BookOpen, LifeBuoy } from "lucide-react"

const footerLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "/docs", label: "Docs", icon: BookOpen },
  { href: "/support", label: "Support", icon: LifeBuoy },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and Copyright */}
          <div className="flex items-center gap-4">
            <div className="w-6 h-6 rounded gradient-cyan flex items-center justify-center">
              <span className="text-background font-bold text-xs">FW</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} FixWizard. All rights reserved.
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 group"
              >
                <link.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
