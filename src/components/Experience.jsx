import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendar,
  faMapMarkerAlt,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';

const Experience = () => {
  const experiences = [
    {
      company: 'Capgemini I&D',
      role: 'Data Engineer',
      period: '05/2025 - 12/2025',
      location: 'Issy-les-Moulineaux',
      type: 'Mission',
      title: 'Mission Renault & PSA (Projet Adscene)',
      highlights: [
        'Analyse des données de simulation issues d\'ArangoDB via requêtes AQL',
        'Industrialisation du processus d\'extraction (développement Python, mapping, transformations)',
        'Automatisation extract/normalisation/ingestion des données de simulation',
        'Optimisation des perfs : réduction jusqu\'à 50% des temps de traitement',
        'Stockage des données normalisées dans des tables intermédiaires (SQL Server)',
        'Mise en place de flux ETL Python pour l\'ingestion des données de référence',
        'Implémentation de contrôles qualité, gestion erreurs, mécanismes de reprise',
        'Documentation et accompagnement des nouveaux arrivants'
      ],
      tech: ['Python', 'SQL Server', 'ArangoDB', 'AQL', 'ETL', 'Procédures stockées']
    },
    {
      company: 'Capgemini I&D',
      role: 'Data Engineer',
      period: '07/2024 - 05/2025',
      location: 'Marseille',
      type: 'Mission',
      title: 'Mission CMA CGM',
      highlights: [
        'Expert Dataiku : définition et diffusion de bonnes pratiques',
        'Support technique aux équipes (industrialisation, performances, qualité)',
        'Conception, développement et industrialisation de pipelines de traitement data',
        'Collecte, préparation, transformation et structuration des données (GPS, spatio-temporelles)',
        'Mise en place de contrôles qualité des données pour fiabilité et exploitabilité',
        'Collaboration étroite avec équipes data, IA et métier pour adapter les flux',
        'Documentation des pipelines et partage des bonnes pratiques'
      ],
      tech: ['Dataiku DSS', 'Python', 'SQL', 'Données GPS', 'Spatio-temporelles']
    },
    {
      company: 'Capgemini I&D',
      role: 'Data Engineer',
      period: '01/2024 - 07/2024',
      location: 'Issy-les-Moulineaux',
      type: 'Mission',
      title: 'Mission Vallourec',
      highlights: [
        'Validation et optimisation de la solution MDM Stibo (intégrité, qualité, perf)',
        'Conception et développement de traitements Python pour collecte/préparation/enrichissement RH',
        'Mise en place de règles de qualité des données et contrôles de validation',
        'Analyse, correction et suivi des anomalies dans les référentiels',
        'Tests fonctionnels et techniques pour garantir conformité aux exigences',
        'Collaboration avec IT et métier pour adapter les flux et modèles',
        'Industrialisation et standardisation des processus de validation',
        'Documentation et partage des bonnes pratiques'
      ],
      tech: ['Python', 'SQL', 'Stibo MDM', 'Données RH']
    },
    {
      company: 'Capgemini I&D',
      role: 'Data Engineer',
      period: '03/2023 - 01/2024',
      location: 'Maisons-Alfort',
      type: 'Mission',
      title: 'Mission BPI France',
      highlights: [
        'Maintien en conditions opérationnelles (MCO) plateforme DataStage',
        'Supervision quotidienne des traitements et gestion ≈3 tickets/semaine',
        'Validation cohérence et qualité des données pour reporting',
        'Rétro-documentation : analyse 10 rapports SAP BusinessObjects',
        'Data lineage complet des tables BRS A (ODS → DW → Datamarts)',
        'Recueil et validation règles métier auprès équipes fonctionnelles',
        'Documentation DataGalaxy et méthode de cadrage rétro-documentation',
        'Réduction temps maintenance et temps de reprise'
      ],
      tech: ['IBM DataStage', 'SQL', 'SAP BusinessObjects', 'DataGalaxy', 'ETL']
    },
    {
      company: 'Capgemini I&D',
      role: 'Data Engineer',
      period: '02/2022 - 03/2023',
      location: 'Montreuil',
      type: 'Mission',
      title: 'Mission DGDDI',
      highlights: [
        'MCO plateforme BI DataStage : supervision quotidienne, gestion incidents',
        'Analyse et correction des incidentes jobs DataStage pour fiabilité flux BI',
        'Gestion problématiques qualité données et mise en place correctifs',
        'Maintenance documentation technique des flux existants',
        'Migration des flux DataStage vers Informatica (modernisation plateforme)',
        'Développement et adaptation flux sous Informatica',
        'Validation conformité fonctionnelle et technique des traitements migrés',
        'Définition bonnes pratiques migration pour sécuriser déploiements'
      ],
      tech: ['IBM DataStage', 'Informatica', 'SQL', 'ETL', 'BI']
    },
    {
      company: 'Groupe Renault',
      role: 'Data Engineer',
      period: '02/2021 - 08/2021',
      location: 'Guyancourt',
      type: 'Stage fin d\'études',
      title: 'Stage Master 2 - Projet incidents véhicules',
      highlights: [
        'Recueil et formalisation besoins auprès équipes métier et architecture',
        'Collecte, nettoyage, transformation et stockage données incidents Google BigQuery',
        'Mise en place pipelines préparation données pour garantir qualité/exploitabilité',
        'Conception et implémentation modèle ML non supervisé pour cas problématiques',
        'Analyse et restitution résultats auprès équipes techniques',
        'Documentation fonctionnelle pour pérennité solution'
      ],
      tech: ['Python', 'Google BigQuery', 'Machine Learning', 'Pandas']
    }
  ];

  return (
    <section id="experience" className="section-container">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Mon <span className="gradient-text">parcours</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            5 ans d'expérience Data Engineer en missions client (Capgemini I&D),
            spécialisé dans la conception et l'industrialisation de pipelines data
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - left side */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-600 to-transparent"></div>

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex gap-8 pl-16">
                {/* Timeline Dot */}
                <div className="absolute left-[18px] top-8 w-5 h-5 rounded-full
                              bg-primary-500 border-4 border-white shadow-lg shadow-primary-500/50 z-10"></div>

                {/* Full-width Content Card */}
                <div className="flex-1">
                  <div className="glass-effect rounded-2xl p-8 transition-all duration-300
                              hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary-500/20
                              hover:border-primary-300 relative hover:z-10 group">
                    {/* Company & Role */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                          {exp.company}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${
                          exp.type === 'Mission'
                            ? 'bg-accent-50 text-accent-700 border-accent-200'
                            : 'glass-effect text-primary-600 border-primary-200'
                        }`}>
                          {exp.type}
                        </span>
                      </div>
                      <h4 className="text-xl font-semibold gradient-text">
                        {exp.title}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faCalendar} className="text-primary-600" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary-600" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-3 mb-6">
                      {exp.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex gap-3">
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="text-primary-600 mt-1 flex-shrink-0"
                          />
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium
                                   border border-primary-200 hover:bg-primary-100 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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

export default Experience;
