'use client'

import { useState } from 'react'
import { 
  Sparkles, 
  BookOpen, 
  Users, 
  Zap, 
  Calendar,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Github,
  Twitter,
  Menu,
  X,
  Lightbulb,
  Target,
  Rocket
} from 'lucide-react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const features = [
    {
      icon: BookOpen,
      title: '每日AI资讯',
      desc: '精选全球最新AI动态，每天5分钟掌握行业脉搏'
    },
    {
      icon: Lightbulb,
      title: '实战教程',
      desc: '从入门到进阶，手把手教你使用AI工具和开发应用'
    },
    {
      icon: Users,
      title: '学习社区',
      desc: '与志同道合的AI爱好者交流，分享经验和项目'
    },
    {
      icon: Target,
      title: '学习路径',
      desc: '系统化的AI学习路线，从基础到专业的完整规划'
    },
    {
      icon: Zap,
      title: '工具推荐',
      desc: '精选实用AI工具，提升工作和创作效率'
    },
    {
      icon: Rocket,
      title: '项目实战',
      desc: '真实项目案例，在实践中掌握AI应用开发'
    }
  ]

  const learningPaths = [
    {
      level: '入门',
      color: 'bg-green-500',
      items: ['AI基础概念', 'ChatGPT使用技巧', 'Midjourney绘画入门', 'AI工具概览']
    },
    {
      level: '进阶',
      color: 'bg-blue-500',
      items: ['Prompt Engineering', 'AI应用开发', 'API集成实践', '自动化工作流']
    },
    {
      level: '专业',
      color: 'bg-purple-500',
      items: ['大模型微调', 'RAG系统构建', 'AI Agent开发', '商业应用落地']
    }
  ]

  const stats = [
    { number: '10,000+', label: '社区成员' },
    { number: '365+', label: '每日更新' },
    { number: '100+', label: '实战教程' },
    { number: '50+', label: '工具推荐' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                每天AI
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-primary-600 transition">功能</a>
              <a href="#learning" className="text-gray-600 hover:text-primary-600 transition">学习路径</a>
              <a href="#community" className="text-gray-600 hover:text-primary-600 transition">社区</a>
              <a href="#about" className="text-gray-600 hover:text-primary-600 transition">关于</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a 
                href="https://t.me/meitianai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary-600 text-white px-5 py-2 rounded-full font-medium hover:bg-primary-700 transition flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                加入社区
              </a>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block py-2 text-gray-600">功能</a>
              <a href="#learning" className="block py-2 text-gray-600">学习路径</a>
              <a href="#community" className="block py-2 text-gray-600">社区</a>
              <a href="#about" className="block py-2 text-gray-600">关于</a>
              <a 
                href="https://t.me/meitianai" 
                target="_blank"
                rel="noopener noreferrer" 
                className="block w-full text-center bg-primary-600 text-white py-3 rounded-full font-medium"
              >
                加入社区
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              每天进步一点点，成为AI时代的先行者
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              每天学习
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent"> AI</span>
              <br />
              拥抱智能时代
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              每天AI是一个专注于AI学习的社区，提供每日资讯、实战教程、学习路径和工具推荐。
              <br className="hidden sm:block" />
              无论你是初学者还是专业人士，这里都有适合你的内容。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a 
                href="https://t.me/meitianai" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-700 transition flex items-center justify-center gap-2"
              >
                免费加入社区
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#features"
                className="bg-gray-100 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition"
              >
                了解更多
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              为你提供什么
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从资讯到实践，从学习到交流，全方位助力你的AI成长之路
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition group"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-100 transition">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section id="learning" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              系统化学习路径
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从零基础到专业应用，清晰的成长路线让你不再迷茫
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {learningPaths.map((path, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-primary-200 transition">
                <div className={`inline-block ${path.color} text-white px-4 py-1 rounded-full text-sm font-semibold mb-6`}>
                  {path.level}
                </div>
                <ul className="space-y-4">
                  {path.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 bg-gradient-to-br from-primary-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                加入活跃的学习社区
              </h2>
              <p className="text-lg text-primary-100 mb-8 leading-relaxed">
                与10,000+ AI爱好者一起学习交流。在这里，你可以提问、分享、获得反馈，
                与志同道合的朋友共同成长。每天都有新的话题和讨论等你参与。
              </p>
              
              <div className="space-y-4">
                {[
                  '每日AI资讯推送',
                  '学习问题答疑',
                  '项目作品分享',
                  '行业机会交流'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary-300" />
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">订阅每日AI简报</h3>
              <p className="text-primary-100 mb-6">
                每天一早，收到精选AI资讯和学习资源，开启充实的一天。
              </p>

              {subscribed ? (
                <div className="bg-green-500/20 border border-green-400 rounded-xl p-6 text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                  <p className="text-lg font-semibold">订阅成功！</p>
                  <p className="text-primary-100">感谢你的关注，我们会尽快发送第一期简报</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入你的邮箱地址"
                    className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/40"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-white text-primary-600 font-semibold py-4 rounded-xl hover:bg-primary-50 transition"
                  >
                    立即订阅
                  </button>
                </form>
              )}

              <div className="mt-6 text-center">
                <p className="text-sm text-primary-200 mb-4">或者加入我们的社群</p>
                <a 
                  href="https://t.me/meitianai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0088cc] text-white px-6 py-3 rounded-full font-medium hover:bg-[#0077b3] transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Telegram 社群
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              关于每天AI
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              每天AI成立于2024年，我们的使命是降低AI学习门槛，让更多人能够掌握这项改变世界的技术。
              我们相信，AI不是少数人的专利，每个人都应该有机会学习和使用AI。
            </p>
            
            <div className="flex justify-center gap-6">
              <a 
                href="https://twitter.com/meitianai" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition"
              >
                <Twitter className="w-5 h-5 text-gray-600" />
              </a>
              <a 
                href="https://github.com/meitianai" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition"
              >
                <Github className="w-5 h-5 text-gray-600" />
              </a>
              <a 
                href="https://t.me/meitianai" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition"
              >
                <MessageCircle className="w-5 h-5 text-gray-600" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">每天AI</span>
            </div>

            <div className="flex gap-8">
              <a href="#features" className="hover:text-white transition">功能</a>
              <a href="#learning" className="hover:text-white transition">学习路径</a>
              <a href="#community" className="hover:text-white transition">社区</a>
              <a href="#about" className="hover:text-white transition">关于</a>
            </div>

            <p className="text-sm">© 2024 每天AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}