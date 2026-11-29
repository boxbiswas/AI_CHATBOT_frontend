// Fixed two-orb Aurora Frost backdrop rendered once at the app root
export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-bg-1 to-bg-2"
    >
      <div className="absolute -right-20 -top-32 h-orb-lg w-orb-lg rounded-full bg-blob opacity-55 blur-orb" />
      <div className="absolute -bottom-32 -left-24 h-orb-md w-orb-md rounded-full bg-accent opacity-20 blur-orb" />
    </div>
  );
}
