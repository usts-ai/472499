import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IAAssistant: React.FC = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider à trouver des événements aujourd\'hui ?',
      sender: 'ai',
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const aiResponses = [
        'Excellente question ! Laissez-moi rechercher des événements correspondant à vos préférences...',
        'J\'ai trouvé plusieurs événements qui pourraient vous intéresser ! Voulez-vous que je vous montre les détails ?',
        'Parfait ! Je peux également vous mettre en relation avec d\'autres personnes intéressées par ce type d\'événements.',
      ];
      const aiMessage = {
        id: messages.length + 2,
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <section
      id="assistant"
      className="py-20 sm:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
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
            Assistant{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              Conversationnel IA
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Interagissez avec notre IA pour découvrir des événements personnalisés 
            adaptés à vos goûts et préférences.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] p-6">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                  <span className="text-2xl">🤖</span>
                </motion.div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Assistant IA</h3>
                  <p className="text-white/80 text-sm">En ligne</p>
                </div>
              </div>
            </div>

            <div className="h-96 overflow-y-auto p-6 bg-gray-50 space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] sm:max-w-[70%] rounded-2xl p-4 ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white'
                          : 'bg-white text-gray-800 shadow-md'
                      }`}
                    >
                      <p className="text-sm sm:text-base">{message.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="p-6 bg-white border-t border-gray-200">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Posez votre question..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="px-6 py-3 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
                >
                  Envoyer
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              'Recherche intelligente',
              'Recommandations personnalisées',
              'Mise en relation automatique',
            ].map((feature, index) => (
              <motion.div
                key={feature}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#007BFF] to-[#40E0D0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">✓</span>
                </div>
                <p className="font-semibold text-gray-800">{feature}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IAAssistant;
