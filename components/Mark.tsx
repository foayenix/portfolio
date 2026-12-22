/** The dial, small enough to sit beside a name. */
export default function Mark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-block h-[18px] w-[18px] shrink-0 rounded-full bg-[linear-gradient(150deg,#f3e0c8,#a9793f)] shadow-[inset_0_0_0_1.5px_#8a6236] ${className}`}
    >
      <span className="absolute left-[8px] top-[3px] h-[5px] w-[2px] rounded-full bg-[#4b341d]" />
    </span>
  )
}
