import {
  ProfileCard,
  Navbar,
  About,
  Experience,
  Technologies,
  Portfolio,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <div className="lg:hidden sticky top-0 z-40">
        <Navbar />
      </div>
      <ProfileCard />

      <main className="flex-1 overflow-x-hidden">
        <div className="hidden lg:block">
          <Navbar />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 py-6 sm:py-10 lg:py-12">
          <About />
          <Experience />
          <Technologies />
          <Portfolio />
          <Contact />
        </div>

        <Footer />
      </main>
    </div>
  );
}
