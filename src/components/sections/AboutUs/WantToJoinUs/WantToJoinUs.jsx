
const WantToJoinUs = () => {
  return (
    <div className="text-slate-900 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-14">
        <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">
          Want To Join Us at <span className="text-blue-600">Aimers Tech Global?</span>
        </h3>
        <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          We’re building more than just software—we’re shaping the future of design, development, and innovation. If you're passionate about technology, creativity, and making a real impact, we’d love to have you on our team. Let’s grow together!
        </p>
        <div className="mt-6">
          <p className="text-slate-700 font-medium text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Send Your Information:{" "}
            <a
              href="mailto:aimers.tech.global@gmail.com"
              className="text-blue-600 hover:text-blue-700 font-semibold underline underline-offset-4"
            >
              aimers.tech.global@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default WantToJoinUs