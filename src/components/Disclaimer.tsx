import { T } from "gt-next";

export default function Disclaimer() {
  return (
    <div className="bg-[#D4A843]/10 border-b border-[#D4A843]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <T>
          <p className="text-xs text-[#1B2A4A]/70 text-center">
            This is a demo application built with{" "}
            <a href="https://generaltranslation.com" target="_blank" rel="noopener noreferrer" className="text-[#D4A843] underline font-medium">
              General Translation
            </a>{" "}
            to showcase internationalization capabilities. Not a real service.
          </p>
        </T>
      </div>
    </div>
  );
}
