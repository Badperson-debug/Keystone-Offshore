import { Link } from "wouter";
import { ArrowLeft, Anchor } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#040c18]">
      <div className="text-center px-4">
        <Anchor className="w-16 h-16 text-cyan-400/30 mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-xl text-white/70 mb-2">Page Not Found</h2>
        <p className="text-white/40 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Navigate back to safe waters.
        </p>
        <Link href="/">
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-go-home">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </span>
        </Link>
      </div>
    </div>
  );
}
