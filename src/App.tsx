import React from 'react'

interface SkillProps {
  name: string
  level: number
}

interface ExperienceProps {
  title: string
  company: string
  period: string
  description: string
}

interface ProjectProps {
  name: string
  description: string
  tags: string[]
  link?: string
}

const Skill: React.FC<SkillProps> = ({ name, level }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-sm text-gray-500">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  )
}

const Experience: React.FC<ExperienceProps> = ({ title, company, period, description }) => {
  return (
    <div className="mb-6 border-l-4 border-blue-500 pl-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600">{company}</p>
      <p className="text-xs text-gray-500 mb-2">{period}</p>
      <p className="text-gray-700">{description}</p>
    </div>
  )
}

const Project: React.FC<ProjectProps> = ({ name, description, tags, link }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          查看项目 →
        </a>
      )}
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header / Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-40 h-40 rounded-full bg-white p-1 shadow-2xl">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-6xl font-bold text-white">
                  张
                </div>
              </div>
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-white"></div>
            </div>

            {/* Info */}
            <div className="text-center md:text-left">
              <h1 className="text-5xl font-bold mb-2">张三</h1>
              <p className="text-xl text-blue-100 mb-4">全栈开发工程师</p>
              <p className="text-blue-50 max-w-2xl mb-6">
                热爱编程，专注于构建优质的 Web 应用。拥有丰富的前端和后端开发经验，
                擅长 React、TypeScript、Node.js 等技术栈。
              </p>

              {/* Social Links */}
              <div className="flex gap-4 justify-center md:justify-start">
                <a
                  href="https://github.com"
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:zhangsan@example.com"
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Skills & Contact */}
          <div className="md:col-span-1">
            {/* Skills */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">💪</span>
                技能
              </h2>
              <Skill name="React / TypeScript" level={90} />
              <Skill name="Node.js / Express" level={85} />
              <Skill name="Python / Django" level={80} />
              <Skill name="SQL / MongoDB" level={85} />
              <Skill name="Docker / K8s" level={75} />
              <Skill name="AWS / Cloud" level={70} />
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">📧</span>
                联系方式
              </h2>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <span className="mr-2">📍</span>
                  <span>北京, 中国</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-2">✉️</span>
                  <span>zhangsan@example.com</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-2">📱</span>
                  <span>+86 138-0000-0000</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-2">🌐</span>
                  <a href="#" className="text-blue-600 hover:underline">
                    zhangsan.dev
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Experience & Projects */}
          <div className="md:col-span-2">
            {/* Work Experience */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">💼</span>
                工作经验
              </h2>
              <Experience
                title="高级全栈工程师"
                company="科技公司 A"
                period="2021.06 - 至今"
                description="负责公司核心产品的前后端开发，使用 React 和 Node.js 构建高性能 Web 应用。领导团队完成多个重要项目，优化系统性能提升 40%。"
              />
              <Experience
                title="前端工程师"
                company="互联网公司 B"
                period="2019.03 - 2021.05"
                description="参与多个大型项目的前端开发，使用 React、Vue.js 等框架。负责组件库的开发和维护，提升团队开发效率。"
              />
              <Experience
                title="软件开发实习生"
                company="创业公司 C"
                period="2018.07 - 2019.02"
                description="协助开发公司的移动端和 Web 端应用，学习并实践敏捷开发流程，快速成长为独立开发者。"
              />
            </div>

            {/* Projects */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">🚀</span>
                项目展示
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Project
                  name="电商平台"
                  description="使用 React 和 Node.js 构建的全栈电商平台，支持商品管理、购物车、支付等完整功能。"
                  tags={['React', 'Node.js', 'MongoDB', 'Stripe']}
                  link="#"
                />
                <Project
                  name="任务管理系统"
                  description="团队协作工具，支持任务分配、进度跟踪、实时通知等功能。"
                  tags={['TypeScript', 'Express', 'PostgreSQL', 'WebSocket']}
                  link="#"
                />
                <Project
                  name="数据可视化平台"
                  description="企业级数据分析和可视化平台，支持多种图表类型和自定义报表。"
                  tags={['React', 'D3.js', 'Python', 'FastAPI']}
                  link="#"
                />
                <Project
                  name="博客系统"
                  description="个人技术博客平台，支持 Markdown 编辑、代码高亮、评论系统等功能。"
                  tags={['Next.js', 'Tailwind CSS', 'Prisma', 'Vercel']}
                  link="#"
                />
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">🎓</span>
                教育背景
              </h2>
              <Experience
                title="计算机科学与技术 学士"
                company="某某大学"
                period="2014.09 - 2018.06"
                description="主修计算机科学与技术，GPA 3.8/4.0。获得优秀毕业生称号，多次获得奖学金。"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2024 张三. All rights reserved.</p>
          <p className="text-gray-400 text-sm">使用 React + TypeScript + Tailwind CSS 构建</p>
        </div>
      </footer>
    </div>
  )
}

export default App
