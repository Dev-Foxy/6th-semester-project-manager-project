"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-xl font-bold text-primary">Project Management App</h3>
            <p className="mt-2 text-sm">
              A university project built by <span className="font-semibold">Faisal Mahmud</span> 
              {" "}for Lab Practical.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">Dashboard</Link></li>
              <li><Link href="/projects" className="hover:text-primary">Projects</Link></li>
              <li><Link href="/teams" className="hover:text-primary">Teams</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Connect</h4>
            <div className="flex space-x-4">
              <Link href="https://github.com/" target="_blank" className="hover:text-primary">
                Github
              </Link>
              <Link href="https://linkedin.com/" target="_blank" className="hover:text-primary">
                LinkedIn
              </Link>
              <Link href="mailto:example@email.com" className="hover:text-primary">
                Email
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t mt-6 pt-4 text-center text-sm">
          <p>
            © {year} Faisal Mahmud · Project Management Software · All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
