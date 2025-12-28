import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

// Feature card data for the "Why This Textbook is AI-Native & Future-Focused" section
const features = [
  {
    id: 'ai-driven',
    title: 'AI-Driven Design',
    description: 'Leverage AI tools and techniques for enhanced learning experiences and adaptive content delivery.',
    icon: '🤖'
  },
  {
    id: 'hands-on',
    title: 'Hands-On Learning',
    description: 'Engage with hands-on exercises, simulations, and practical applications throughout the textbook.',
    icon: '🎓'
  },
  {
    id: 'industry-inspired',
    title: 'Industry-Inspired Curriculum',
    description: 'Learn with real-world examples and best practices from the forefront of robotics and AI research.',
    icon: '🚀'
  }
];

export default function HomepageFeatures() {
  return (
    <div className={styles.features}>
      {/* Section 1: What This Textbook Covers */}
      <section className={styles.whatsCoveredSection}>
        <div className="container">
          <div className="row">
            <div className="col col--12">
              <h2 className={styles.sectionTitle}>What This Textbook Covers</h2>
              <p className={styles.sectionDescription}>
                Explore Physical AI, Humanoid Robotics, ROS 2, Digital Twins, and Vision-Language-Action (VLA) systems through our comprehensive modules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why This Textbook is AI-Native & Future-Focused */}
      <section className={styles.whySection}>
        <div className="container">
          <div className="row">
            <div className="col col--12">
              <h2 className={styles.sectionTitle}>Why This Textbook is AI-Native & Future-Focused</h2>
            </div>
          </div>
          <div className="row">
            {features.map((feature) => (
              <div key={feature.id} className="col col--4">
                <div className={styles.featureCard}>
                  <div className={styles.icon}>{feature.icon}</div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}