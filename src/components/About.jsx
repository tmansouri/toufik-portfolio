import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartLine,
  faLightbulb,
  faUsers,
  faRocket
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const highlights = [
    {
      icon: faChartLine,
      title: 'Conception & Architecture',
      description: 'Conception et industrialisation de pipelines ETL/ELT robustes et performants pour traitement de données à grande échelle',
    },
    {
      icon: faLightbulb,
      title: 'Qualité & Contrôle',
      description: 'Mise en place de frameworks de qualité des données, contrôles de cohérence et mécanismes de reprise d\'erreurs',
    },
    {
      icon: faUsers,
      title: 'Migration & MCO',
      description: 'Expertise en migration de plateformes data et maintien opérationnel (production, incidents, tickets)',
    },
    {
      icon: faRocket,
      title: 'Optimisation Perf',
      description: 'Optimisation des temps de traitement jusqu\'à 50%, réduction de latences et amélioration continue des processus',
    },
  ];

  return (
    <section id="about" className="section-container">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            À propos de <span className="gradient-text">moi</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Data Engineer spécialisé dans la conception et l'industrialisation de pipelines data,
            passionné par la qualité des données et l'optimisation des traitements
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Description */}
          <div className="space-y-6">
            <div className="glass-effect rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-semibold text-primary-400">Mon parcours</h3>
              <p className="text-gray-700 leading-relaxed">
                Data Engineer avec <strong className="text-primary-600">5 ans d'expérience</strong>, intervenant principalement en missions client dans des contextes <strong className="text-primary-600">industriels et réglementaires</strong>. 
                Spécialisé dans la <strong className="text-primary-600">conception et l'industrialisation de pipelines de données</strong>, la qualité des données, la migration de plateformes data et le maintien opérationnel.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Habitué à travailler sur des <strong className="text-primary-600">environnements complexes</strong>, en lien étroit avec les équipes métier, data et IT. 
                Capable de <strong className="text-primary-600">structurer des méthodes et bonnes pratiques</strong> pour sécuriser les traitements et optimiser les performances.
              </p>
              <p className="text-gray-700 leading-relaxed">
                J'ai piloté la livraison de solutions ayant généré des gains opérationnels significatifs :
                <strong> réduction jusqu'à 50% des délais</strong>, automatisation de processus critiques, et <strong> contrôles qualité robustes</strong>
                sur des plateformes stratégiques (Renault, CMA CGM, Vallourec, BPI France).
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl font-bold text-accent-300">5+</div>
                <div className="text-gray-600 text-sm mt-2">Années d'expérience</div>
              </div>
              <div className="glass-effect rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl font-bold text-accent-300">5+</div>
                <div className="text-gray-600 text-sm mt-2">Secteurs d'activité</div>
              </div>
            </div>
          </div>

          {/* Right - Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="glass-effect rounded-xl p-6 card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-primary-500/10 flex items-center justify-center
                                  group-hover:bg-primary-500/20 transition-colors duration-300">
                      <FontAwesomeIcon
                        icon={highlight.icon}
                        className="text-2xl text-primary-400"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
