import { T } from "gt-next";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1B2A4A] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <T>
              <h3 className="text-lg font-bold text-[#D4A843] mb-4">LinguaAcademy</h3>
              <p className="text-sm text-white/60">
                Your gateway to mastering new languages with expert instructors and proven methods.
              </p>
            </T>
          </div>
          <div>
            <T>
              <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            </T>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="hover:text-[#D4A843] transition-colors"><T>Course Catalog</T></Link></li>
              <li><Link href="/schedule" className="hover:text-[#D4A843] transition-colors"><T>Class Schedule</T></Link></li>
              <li><Link href="/dashboard" className="hover:text-[#D4A843] transition-colors"><T>Student Dashboard</T></Link></li>
            </ul>
          </div>
          <div>
            <T>
              <h4 className="font-semibold text-white mb-3">Resources</h4>
            </T>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.coe.int/en/web/common-european-framework-reference-languages" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4A843] transition-colors"><T>CEFR Language Framework</T></a></li>
              <li><a href="https://www.duolingo.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4A843] transition-colors">Duolingo</a></li>
              <li><a href="https://www.babbel.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4A843] transition-colors">Babbel</a></li>
            </ul>
          </div>
          <div>
            <T>
              <h4 className="font-semibold text-white mb-3">Contact</h4>
              <p className="text-sm text-white/60">
                Have questions about our courses? Reach out to our admissions team for guidance on choosing the right program.
              </p>
            </T>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8">
          <T>
            <p className="text-xs text-white/40 text-center">
              This is an example application built with{" "}
              <a href="https://generaltranslation.com" target="_blank" rel="noopener noreferrer" className="text-[#D4A843]/60 hover:text-[#D4A843] underline">
                General Translation
              </a>{" "}
              to demonstrate internationalization. It is not a real language school or service.
            </p>
          </T>
        </div>
      </div>
    </footer>
  );
}
