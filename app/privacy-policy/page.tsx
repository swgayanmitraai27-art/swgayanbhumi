import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — SW Gyan Bhumi',
  description:
    'Privacy Policy for SW Gyan Bhumi (com.swgayanbhumi.app) Android App and swgayanbhumi.in website.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-4 rounded-2xl border border-[#262F40] bg-[#161B24] p-6 text-sm leading-relaxed text-[#CBD5E1] md:p-10">
      <h1 className="text-2xl font-extrabold text-[#F5F7FA] md:text-3xl">
        Privacy Policy — SW Gyan Bhumi
      </h1>
      <p className="text-xs text-[#00E5FF]">Effective Date: January 1, 2027</p>
      <p>
        SW Gyan Bhumi (<strong className="text-[#F5F7FA]">com.swgayanbhumi.app</strong>),
        founded by <strong className="text-[#F5F7FA]">Aditya Maurya</strong>, is an
        independent educational app for UP Board Class 10th &amp; Class 12th Science
        exam preparation.
      </p>
      <h2 className="pt-2 text-base font-extrabold text-[#F5F7FA]">
        1. Information We Collect
      </h2>
      <p>
        We store your selected class (10th or 12th), optional leaderboard display name,
        and an anonymous device identifier locally and on our server solely to track
        daily active usage and XP progress.
      </p>
      <h2 className="pt-2 text-base font-extrabold text-[#F5F7FA]">
        2. Advertising (Google AdMob &amp; Unity Ads)
      </h2>
      <p>
        We use Google AdMob and Unity Ads mediation to show Banner, Interstitial, and
        Rewarded Video ads. These third-party SDKs may collect Advertising ID (AD_ID)
        and device information in accordance with Google Play policies.
      </p>
      <h2 className="pt-2 text-base font-extrabold text-[#F5F7FA]">
        3. AI Doubt Solver Disclaimer
      </h2>
      <p>
        AI-generated answers are provided strictly for revision assistance. Students are
        advised to verify answers with official NCERT / UPMSP textbooks.
      </p>
      <h2 className="pt-2 text-base font-extrabold text-[#F5F7FA]">
        4. Contact Us
      </h2>
      <p>
        For support or privacy queries, contact us at{' '}
        <strong className="text-[#FFB800]">+91 9935259374</strong> or visit{' '}
        <strong className="text-[#00E5FF]">https://swgayanbhumi.in</strong>.
      </p>
    </div>
  );
}
