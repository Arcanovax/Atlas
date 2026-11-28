import { ArrowRight, LockKeyhole } from "lucide-react";

const GOOGLE_AUTH_PATH = "/api/auth/google.php";

function getGoogleAuthUrl(): string {
  return new URL(GOOGLE_AUTH_PATH, window.location.origin).toString();
}

export default function GoogleLoginPage() {
  function handleGoogleLogin() {
    window.location.assign(getGoogleAuthUrl());
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#0A0A09] px-6 font-grotesk text-[#EEEDE7]">
      <section className="flex flex-1 items-center justify-center py-16">
        <div className="w-full max-w-md p-10 border-y  border-[#282825]">
          <div className="mb-5">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#62625E]">
              Keep your notes
            </p>
            <h1 className="font-bebas text-6xl leading-none sm:text-7xl">
              Atlas
            </h1>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="group flex w-full items-center gap-4 border border-[#282825] bg-[#111110] px-5 py-4 text-sm font-medium text-[#EEEDE7] transition-colors hover:bg-[#1B1B19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62625E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A09]"
          >
            <svg aria-hidden="true" className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M21.35 12.27c0-.72-.06-1.42-.18-2.09H12v3.96h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.26Z" />
              <path fill="#34A853" d="M12 21.67c2.63 0 4.84-.87 6.46-2.36l-3.14-2.45c-.87.58-1.98.93-3.32.93-2.55 0-4.71-1.72-5.48-4.03H3.27v2.53A9.75 9.75 0 0 0 12 21.67Z" />
              <path fill="#FBBC05" d="M6.52 13.76a5.86 5.86 0 0 1 0-3.52V7.71H3.27a9.75 9.75 0 0 0 0 8.58l3.25-2.53Z" />
              <path fill="#EA4335" d="M12 6.21c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.29 14.63 2.33 12 2.33a9.75 9.75 0 0 0-8.73 5.38l3.25 2.53C7.29 7.93 9.45 6.21 12 6.21Z" />
            </svg>
            Continuer avec Google
            <ArrowRight className="ml-auto h-4 w-4 text-[#62625E] transition-transform group-hover:translate-x-1 group-hover:text-[#EEEDE7]" />
          </button>
        </div>
      </section>
    </main>
  );
}
