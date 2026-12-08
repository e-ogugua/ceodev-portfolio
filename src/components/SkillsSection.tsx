'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    category: 'IT & Technical Support',
    skills: [
      'Windows and macOS setup',
      'Software installation and configuration',
      'Internet, Wi-Fi, and basic networking',
      'Remote user assistance',
      'HTML and CSS websites',
      'Basic JavaScript, Python, and SQL'
    ]
  },
  {
    category: 'Coordination & Operations',
    skills: [
      'Project planning and deadlines',
      'Coordinating workers and contractors',
      'Budgets and expense tracking',
      'Procurement and stock records',
      'Client communication and documentation',
      'Microsoft Office and Google Docs'
    ]
  }
]

export function SkillsSection() {
  return (
    <section className="py-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <h2 className="text-xl md:text-2xl font-bold text-slate-100 mb-1">
            Skills{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, x: categoryIndex === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="text-center lg:text-left">
                <h3 className={`text-lg font-bold mb-3 ${
                  categoryIndex === 0 ? 'text-blue-400' : 'text-purple-400'
                }`}>
                  {category.category}
                </h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2"
                  >
                    <span className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                      categoryIndex === 0 ? 'bg-blue-400' : 'bg-purple-400'
                    }`} />
                    <span className="text-sm text-slate-200">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
