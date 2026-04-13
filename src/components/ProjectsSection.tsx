import { ProjectCard, type Project } from './ProjectCard'

// Project data - at least 4 projects
const projects: Project[] = [
  {
    id: '1',
    name: 'AI Agent Platform',
    description: '基于大语言模型的智能体开发平台，支持多模态交互、工具调用和自主决策。采用 React + Node.js 架构，实现了完整的 Agent 编排系统。',
    githubUrl: 'https://github.com/yourusername/ai-agent-platform',
    imageUrl: '/images/projects/project-1.png',
  },
  {
    id: '2',
    name: 'Smart Code Review',
    description: '自动化代码审查工具，集成 AI 能力进行代码质量分析、安全漏洞检测和最佳实践建议。支持多种编程语言。',
    githubUrl: 'https://github.com/yourusername/smart-code-review',
    imageUrl: '/images/projects/project-2.png',
  },
  {
    id: '3',
    name: 'Knowledge Graph Visualizer',
    description: '交互式知识图谱可视化工具，支持大规模图数据渲染、智能布局算法和实时数据更新。基于 D3.js 和 WebGL。',
    githubUrl: 'https://github.com/yourusername/knowledge-graph-viz',
    imageUrl: '/images/projects/project-3.png',
  },
  {
    id: '4',
    name: 'DevOps Dashboard',
    description: '全栈 DevOps 监控仪表板，集成 CI/CD 流水线状态、服务器性能指标和日志分析。支持多环境管理和告警通知。',
    githubUrl: 'https://github.com/yourusername/devops-dashboard',
    imageUrl: '/images/projects/project-4.png',
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 bg-gradient-to-b from-white to-gray-50 dark:from-[#0f0f1a] dark:to-[#1a1a2e] transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-4">
          我的项目
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto text-lg">
          精选个人开源项目和技术实践
        </p>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
