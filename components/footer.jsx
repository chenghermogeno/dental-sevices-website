import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/toothplace.png"
                alt="Toothplace Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <h3 className="text-lg font-bold">TOOTHPLACE</h3>
                <p>Dental Clinic</p>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Elma Suniega-Druja, DMD General Aesthetic Dentistry | TMJ |
              Orthodontics
            </p>
            <div className="flex gap-3">
              <Facebook className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  General Dentistry
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Cosmetic Dentistry
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Preventive Care
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Restorative Dentistry
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Emergency Care
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm text-secondary-foreground/80">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@dentalcare.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>
                  123 Dental Street
                  <br />
                  City, State 12345
                </span>
              </div>
            </div>
          </div>

          {/* Office Hours */}
          <div>
            <h4 className="font-semibold mb-4">Office Hours</h4>
            <div className="space-y-2 text-sm text-secondary-foreground/80">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <div>
                  <div>Mon - Fri: 8:00 AM - 6:00 PM</div>
                  <div>Saturday: 9:00 AM - 3:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm text-secondary-foreground/80">
          <p>
            &copy; 2025 ToothPlace Dental Clinic. All rights reserved. | Privacy Policy |
            Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
