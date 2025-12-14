import React from 'react';
import { motion } from 'framer-motion';

const UserProfiles: React.FC = () => {
  const profiles = [
    {
      id: 1,
      name: 'Sophie Martin',
      age: 28,
      interests: ['Musique', 'Art', 'Voyage'],
      compatibility: 95,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Passionnée de concerts et d\'expositions. Toujours partante pour découvrir de nouveaux événements culturels !',
    },
    {
      id: 2,
      name: 'Lucas Dubois',
      age: 32,
      interests: ['Sport', 'Tech', 'Cinéma'],
      compatibility: 88,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Amateur de sport et de nouvelles technologies. J\'adore partager mes passions avec d\'autres personnes.',
    },
    {
      id: 3,
      name: 'Emma Rousseau',
      age: 26,
      interests: ['Gastronomie', 'Danse', 'Nature'],
      compatibility: 92,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      bio: 'Foodie dans l\'âme et grande amatrice de danse. Toujours prête pour une nouvelle aventure culinaire ou artistique !',
    },
    {
      id: 4,
      name: 'Thomas Bernard',
      age: 30,
      interests: ['Photographie', 'Randonnée', 'Lecture'],
      compatibility: 85,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      bio: 'Photographe amateur et randonneur passionné. J\'aime capturer les moments et explorer de nouveaux sentiers.',
    },
  ];

  return (
    <section
      id="profils"
      className="py-20 sm:py-32 bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920')] opacity-10 bg-cover bg-center"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Profils{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              Compatibles
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Découvrez des personnes partageant vos centres d&apos;intérêt et 
            planifiez des sorties ensemble autour d&apos;événements qui vous passionnent.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={profile.image}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-4 right-4 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                >
                  {profile.compatibility}% compatible
                </motion.div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
                  <span className="text-gray-500 text-sm">{profile.age} ans</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{profile.bio}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {profile.interests.map((interest, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white text-xs rounded-full font-medium"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white rounded-lg font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Contacter
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: 90 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    ❤️
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-[#007BFF] rounded-full font-semibold text-lg shadow-2xl hover:bg-gray-100 transition-colors"
          >
            Voir plus de profils
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default UserProfiles;
