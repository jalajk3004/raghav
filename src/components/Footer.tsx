import Link from "next/link";

export default function Footer() {
  return (
    <footer className="full-width py-stack-md bg-surface-dim border-t border-white/10 flat no-shadows">
      <div className="max-w-container-max mx-auto px-margin flex flex-col md:flex-row justify-between items-center gap-stack-sm">
        <div className="flex items-center gap-2 text-h3 font-h1 text-primary-container tracking-tighter italic">
          <img
            alt="Elite Striker Logo"
            className="h-6 w-auto opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAqse1AMgFKVsGnV1wMurVpLTaEwUKVuliigWLIwcBXNh01eJ3h47IAAnV8Fkk-uyhxA_XS-doo7ci7yBTH8sO-ohF6IY_-V6NUGYWzz4xmlqzu3iuXEB_D4eUHo1Zk9qaO-uTX0OHhGiPXP7a-BuhHiBtqq4mY0rd0xx4ZJ23Mv217jfaWrDTYr05uakbxMLRXYdwQ1t2V0T3MyytZVov_KyP8Wf4KdQoLLYV3zMR0EQVB3bAp8YKk8hQUKTEDQx6Ob0HefT-NsY"
          />
          ELITE STRIKER
        </div>
        <div className="flex flex-wrap justify-center gap-gutter">
          <Link
            className="text-on-surface-variant font-body-md hover:text-secondary-container transition-colors duration-200 underline underline-offset-4"
            href="#"
          >
            Privacy Policy
          </Link>
          <Link
            className="text-on-surface-variant font-body-md hover:text-secondary-container transition-colors duration-200 underline underline-offset-4"
            href="#"
          >
            Terms of Service
          </Link>
          <Link
            className="text-on-surface-variant font-body-md hover:text-secondary-container transition-colors duration-200 underline underline-offset-4"
            href="#"
          >
            Shipping
          </Link>
          <Link
            className="text-on-surface-variant font-body-md hover:text-secondary-container transition-colors duration-200 underline underline-offset-4"
            href="#"
          >
            Returns
          </Link>
        </div>
        <div className="text-on-surface-variant font-body-md text-sm">
          © 2024 ELITE STRIKER PERFORMANCE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
