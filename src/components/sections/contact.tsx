import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <footer id="contact" className="bg-black/20 border-t border-white/5 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4 font-heading">Let&apos;s work together</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              I&apos;m currently available for freelance projects and full-time opportunities.
              If you&apos;re interested in working together, please don&apos;t hesitate to get in touch.
            </p>
            
            <div className="space-y-4">
              <a href="mailto:bagusbayu93@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                bagusbayu93@gmail.com
              </a>
              <a href="tel:+6283891081319" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                +62 838 9108 1319
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                Jakarta, Indonesia
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
             <p className="text-sm text-muted-foreground text-center md:text-right">
               &copy; {new Date().getFullYear()} Bagus Bayu Kencana. <br />
               All rights reserved.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
