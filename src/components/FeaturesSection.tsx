import React from 'react';
import { motion } from 'framer-motion';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      title: 'Assistant Conversationnel IA',
      description: 'Échangez avec une IA intelligente pour découvrir des événements parfaitement adaptés à vos préférences et centres d\'intérêt.',
      icon: '🤖',
      gradient: 'from-[#007BFF] to-[#40E0D0]',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    },
    {
      title: 'Mise en Relation d\'Utilisateurs',
      description: 'Connectez-vous avec d\'autres personnes partageant vos passions pour assister ensemble aux événements qui vous intéressent.',
      icon: '👥',
      gradient: 'from-[#7B1FA2] to-[#007BFF]',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    },
    {
      title: 'Suggestions de Profils Compatibles',
      description: 'Recevez des recommandations personnalisées de profils avec qui sortir, basées sur vos centres d\'intérêt communs.',
      icon: '💡',
      gradient: 'from-[#40E0D0] to-[#00C9FF]',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-32 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              Principales
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez comment notre plateforme révolutionne la façon dont vous 
            découvrez des événements et rencontrez de nouvelles personnes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative p-8">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl mb-6 shadow-lg`}
                >
                  {feature.icon}
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-20`}></div>
                </div>

                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}
                >
                  En savoir plus →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
