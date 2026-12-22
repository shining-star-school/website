import { useEffect } from 'react';
import { Download, Smartphone, BookOpen, Images, Bell, CalendarDays, CheckCircle2, ShieldCheck, Settings, MousePointerClick, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.jpg';

// Stable link: always points at the newest APK (see vercel.json redirect)
const DOWNLOAD_URL = '/school-app/download';
const APP_VERSION = '1.0.1';

const features = [
  { icon: BookOpen, title: 'Homework', text: "See your child's daily homework class-wise, with due dates." },
  { icon: CheckCircle2, title: 'Attendance', text: "Know instantly if your child is marked present today." },
  { icon: Images, title: 'Photo Gallery', text: 'Moments from class, events and activities shared by teachers.' },
  { icon: Bell, title: 'Instant Alerts', text: 'Notices, holidays and messages from teachers as notifications.' },
  { icon: CalendarDays, title: 'School Calendar', text: 'The academic calendar always in your pocket.' },
  { icon: ShieldCheck, title: 'Secure Login', text: 'Private accounts for parents and teachers of our school only.' },
];

const steps = [
  { icon: Download, title: 'Download', text: 'Tap the red "Download for Android" button on this page.' },
  { icon: MousePointerClick, title: 'Open the file', text: 'When the download finishes, tap the file (shining-star-school.apk) from your notifications or Downloads folder.' },
  { icon: Settings, title: 'Allow install', text: 'If Android asks, tap Settings and switch on "Allow from this source", then go back and tap Install.' },
  { icon: Smartphone, title: 'Log in', text: 'Open the app and log in with the account details given by the school office.' },
];

const SchoolApp = () => {
  useEffect(() => {
    document.title = 'School App | The Shining Star School';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-red-500 text-white">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold">
              <Smartphone className="h-4 w-4" /> Official School App
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight">
              The Shining Star School<br />
              <span className="text-yellow-300">in your pocket</span>
            </h1>
            <p className="mt-5 text-lg text-white/90 max-w-xl">
              Homework, attendance, photos, notices and more — everything for your child's school life in one simple app for parents and teachers.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
              <a
                href={DOWNLOAD_URL}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-extrabold text-red-600 shadow-xl transition hover:scale-105 hover:shadow-2xl"
              >
                <Download className="h-6 w-6" /> Download for Android
              </a>
              <div className="text-sm text-white/85">
                Version {APP_VERSION} · Android 8.0 or newer<br />Free · APK file
              </div>
            </div>
            <p className="mt-4 text-sm text-white/75">iPhone version coming soon.</p>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-white/20 blur-3xl" />
              <div className="relative rounded-[2.5rem] bg-white p-3 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src={logo} alt="The Shining Star School" className="h-64 w-64 md:h-80 md:w-80 object-contain rounded-[2rem]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">What you can do in the app</h2>
        <p className="mt-2 text-center text-gray-500">Built for the parents and teachers of The Shining Star School.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-red-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                <Icon className="h-7 w-7 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-1 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Install steps */}
      <section className="bg-red-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center text-gray-900">How to install</h2>
          <p className="mt-2 text-center text-gray-500">Takes about a minute. No Play Store needed.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="relative rounded-3xl bg-white p-6 shadow-md">
                <span className="absolute -top-3 -left-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 font-extrabold text-white shadow-lg">{i + 1}</span>
                <Icon className="h-8 w-8 text-red-600" />
                <h3 className="mt-3 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-1 text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-red-200 bg-white p-6 text-sm text-gray-600 shadow">
            <p className="font-bold text-gray-900">Is it safe?</p>
            <p className="mt-1">
              Yes. This is the school's own app, published here on our official website. Android shows a standard warning for any app installed outside the Play Store — that is normal. Only download it from <strong>theshiningstarschool.org</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Ready to get started?</h2>
        <a
          href={DOWNLOAD_URL}
          className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-red-600 px-8 py-4 text-lg font-extrabold text-white shadow-xl transition hover:scale-105 hover:bg-red-700"
        >
          <Download className="h-6 w-6" /> Download for Android
        </a>
        <p className="mt-6 text-gray-600">
          Need your login or facing a problem?{' '}
          <Link to="/contact" className="inline-flex items-center font-semibold text-red-600 hover:underline">
            Contact the school office <ChevronRight className="h-4 w-4" />
          </Link>
        </p>
      </section>
    </main>
  );
};

export default SchoolApp;
