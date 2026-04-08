export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-stone-900 leading-tight">
          Battle Scars of a Future General
        </h1>
        <p className="text-lg md:text-xl text-stone-500 leading-relaxed">
          A 10-minute conversation with yourself about the moments you&apos;re quietly proud of
        </p>
        <div className="pt-4">
          <button className="px-10 py-3 text-base text-stone-700 border border-stone-400 rounded-full hover:bg-stone-200 transition-colors duration-200">
            Begin
          </button>
        </div>
      </div>
    </main>
  );
}
