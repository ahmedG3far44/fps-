import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="container-kinetic flex flex-col md:flex-row items-center justify-between py-8">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} FPS. All rights reserved.
        </p>
        <p className="text-sm text-muted">
          Developed by{" "}
          <a
            href="https://www.linkedin.com/in/ahmedg3far44"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-container hover:underline transition-colors"
          >
            @ahmedG3far44
          </a>
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="text-sm text-muted hover:text-foreground transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="text-sm text-muted hover:text-foreground transition-colors">
            Terms
          </Link>
          <Link href="/contact" className="text-sm text-muted hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
