/** Purpose: nama merek di navbar dan halaman login. Contract: tidak diatur kontrak (khusus tampilan). */
export default function Brand({ className = '' }) {
  return (
    <span className={`whitespace-nowrap text-waters-800 ${className}`}>
      <span className="font-script text-4xl leading-none sm:text-5xl">Deden Batik</span>
      <span className="ml-2 align-middle text-[0.65rem] font-semibold uppercase tracking-[0.2em]">Tasikmalaya</span>
    </span>
  )
}
