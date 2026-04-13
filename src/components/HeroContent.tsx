export function HeroContent() {
  return (
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      {/* Name */}
      <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gray-900 dark:text-white">
        Atlas
      </h1>

      {/* Role */}
      <p className="text-xl md:text-2xl mb-4 text-gray-700 dark:text-white font-medium">
        大模型智能体全栈工程师
      </p>

      {/* Tagline */}
      <p className="text-lg md:text-xl mb-12 text-gray-600 dark:text-gray-100 max-w-2xl mx-auto leading-relaxed">
        构建下一个时代的 AI 智能体
      </p>

      {/* CTA Button */}
      <a
        href="#projects"
        className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        aria-label="查看我的项目"
      >
        查看我的项目
      </a>
    </div>
  )
}
