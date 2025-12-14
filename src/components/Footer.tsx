import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Instagram', icon: '📷' },
    { name: 'LinkedIn', icon: '💼' },
  ];

  const footerLinks = {
    Produit: ['Fonctionnalités', 'Tarifs', 'Témoignages', 'FAQ'],
    Entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
    Légal: ['Confidentialité', 'Conditions', 'Cookies', 'Mentions légales'],
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1920')] opacity-10 bg-cover bg-center"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IA</span>
              </div>
              <span className="text-xl font-bold">EventConnect</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Connectez-vous autour d&apos;événements grâce à l&apos;intelligence artificielle. 
              Découvrez des activités adaptées et rencontrez des personnes partageant vos centres d&apos;intérêt.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-[#007BFF] hover:to-[#7B1FA2] transition-all cursor-pointer"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#00C9FF' }}
                      className="text-gray-400 hover:text-white transition-colors text-sm block"
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-700 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            © 2024 EventConnect. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <motion.a
              href="#"
              whileHover={{ color: '#00C9FF' }}
              className="hover:text-white transition-colors"
            >
              Confidentialité
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#00C9FF' }}
              className="hover:text-white transition-colors"
            >
              Conditions
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#00C9FF' }}
              className="hover:text-white transition-colors"
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]"></div>
    </footer>
  );
};

export default Footer;
