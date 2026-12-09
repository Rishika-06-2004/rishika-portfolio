export default function SectionBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-aurora absolute inset-0 bg-[linear-gradient(120deg,#04060f,#0e0722_20%,#1e0b3e_45%,#0c0620_70%,#290a2e)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_8%,rgba(168,85,247,0.18),transparent_42%),radial-gradient(circle_at_85%_25%,rgba(236,72,153,0.12),transparent_45%),radial-gradient(circle_at_50%_95%,rgba(99,102,241,0.16),transparent_50%)]" />
      <div className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_45%)]" />
      <div className="bg-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent_35%,black)]" />
      <div className="animate-float-slow absolute -top-24 -left-28 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="animate-float-slower absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-pink-600/15 blur-3xl" />
      <div className="animate-float-slow absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
    </div>
  );
}
