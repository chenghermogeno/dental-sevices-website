import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white text-blue-700 shadow">
      {/* Main navigation */}
      <nav className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/toothplace.png"
                alt="Company Psychological Services Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
            <h1 className="text-xl font-bold text-blue-700">
              TOOTHPLACE
            </h1>
            <p className="text-xs text-blue-700/80">
              DENTAL CLINIC
            </p>
          </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Services
            </a>
            <a
              href="#dentists"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Dentists
            </a>
            <a
              href="#pages"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Pages
            </a>
            <a
              href="#blog"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Blog
            </a>
            <a
              href="#contact"
              className="text-blue-700 hover:text-blue-900 transition-colors"
            >
              Contact
            </a>
          </div>

          <Button className="bg-blue-700 hover:bg-blue-800 text-white">
            Book Appointment
          </Button>
        </div>
      </nav>
    </header>
  );
}
