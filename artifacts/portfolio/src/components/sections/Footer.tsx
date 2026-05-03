import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card py-12 mt-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-xl font-bold font-heading tracking-tighter text-foreground mb-2">
            SL<span className="text-primary">.</span>
          </p>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Sahil Ladva. All rights reserved.
          </p>
        </div>
        
        <Button 
          variant="outline" 
          size="icon" 
          onClick={scrollToTop}
          className="rounded-full border-border hover:border-primary hover:text-primary"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="sr-only">Back to top</span>
        </Button>
      </div>
    </footer>
  );
}
