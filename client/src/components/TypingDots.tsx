function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/80 inline-block" />
      <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/60 inline-block delay-75" />
      <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/40 inline-block delay-150" />
    </div>
  );
}
export default TypingDots