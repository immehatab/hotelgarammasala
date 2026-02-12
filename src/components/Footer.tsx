import { Flame } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border/30">
    <div className="container mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Flame className="h-5 w-5 text-primary" />
        <span className="font-display text-xl font-bold text-gradient-gold">Garam Masala</span>
      </div>
      <p className="text-muted-foreground text-sm mb-6">
        Hotel Garam Masala, Latur — Where Spices Tell Stories
      </p>
      <div className="flex justify-center gap-6 mb-6">
        {["Home", "Menu", "Book Table", "Gallery", "Contact"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "")}`}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
      <p className="text-muted-foreground/50 text-xs">
        © {new Date().getFullYear()} Hotel Garam Masala. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
