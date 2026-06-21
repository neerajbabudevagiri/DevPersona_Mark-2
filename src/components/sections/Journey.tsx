import { motion } from 'framer-motion';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { timeline } from '../../data/timeline';
import { useTheme } from '../../hooks/useTheme';

export default function Journey() {
  const { isDark } = useTheme();

  return (
    <Container id="journey">
      <SectionHeader
        title="My Journey"
        subtitle="The milestones that shaped my path in technology and software development."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline Line */}
        <div
          className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-0.5 ${
            isDark ? 'bg-cosmic-border' : 'bg-light-border'
          }`}
        />

        {timeline.map((item) => {
          // Education, Learning, and Future go on the LEFT.
          // Projects and Internships go on the RIGHT.
          const isLeft = ['Education', 'Learning', 'Future'].includes(item.category);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative flex items-start mb-12 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-row`}
            >
              {/* Glow Node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="w-4 h-4 rounded-full border-2 border-white"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 20px ${item.color}60, 0 0 40px ${item.color}30`,
                  }}
                />
              </div>

              {/* Content */}
              <div
                className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                }`}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    isDark
                      ? 'bg-cosmic-card/60 border-cosmic-border hover:border-cosmic-border-light'
                      : 'bg-light-card border-light-border hover:shadow-lg'
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 mb-3 ${
                      isLeft ? 'md:justify-end' : 'md:justify-start'
                    }`}
                  >
                    <span
                      className="px-3 py-1 rounded-lg text-xs font-bold"
                      style={{
                        backgroundColor: `${item.color}15`,
                        color: item.color,
                      }}
                    >
                      {item.year}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        isDark ? 'bg-cosmic-card/50 border-cosmic-border-light text-text-muted' : 'bg-light-secondary border-light-border text-light-text-secondary'
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div className={`flex items-center gap-3 mb-2 ${
                    isLeft ? 'md:justify-end' : 'md:justify-start'
                  }`}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} className="w-8 h-8 object-contain rounded-md bg-white p-0.5" />
                    ) : (
                      <span className="text-xl">{item.icon}</span>
                    )}
                    <h3
                      className={`text-lg font-semibold ${
                        isDark ? 'text-text-primary' : 'text-light-text'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${item.details ? 'mb-4' : ''} ${
                      isDark ? 'text-text-secondary' : 'text-light-text-secondary'
                    }`}
                  >
                    {item.description}
                  </p>

                  {item.details && item.details.length > 0 && (
                    <ul className="space-y-2">
                      {item.details.map((detail, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + idx * 0.1, duration: 0.4 }}
                          className={`flex items-start gap-2.5 text-sm ${
                            isLeft ? 'md:flex-row-reverse' : ''
                          } ${isDark ? 'text-text-muted' : 'text-light-text-muted'}`}
                        >
                          <span 
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-80" 
                            style={{ backgroundColor: item.color }} 
                          />
                          <span>{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Container>
  );
}
