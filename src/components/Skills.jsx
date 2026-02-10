import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faClipboardCheck,
  faDiagramProject,
  faDatabase,
  faCode,
  faCloudArrowUp,
  faChartLine,
  faRocket
} from '@fortawesome/free-solid-svg-icons';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('languages');

  const skillCategories = [
    {
      id: 'languages',
      name: 'Langages',
      icon: faClipboardCheck,
      color: 'primary',
      skills: [
        'Python',
        'SQL (Server, Oracle, PostgreSQL)',
        'Java',
        'JSON',
        'Bash/Shell'
      ]
    },
    {
      id: 'data-platforms',
      name: 'Plateformes Data',
      icon: faDatabase,
      color: 'primary',
      skills: [
        'Dataiku DSS (Expert)',
        'Snowflake',
        'Databricks',
        'IBM InfoSphere DataStage',
        'Informatica',
        'Apache Spark / PySpark',
        'Google BigQuery',
        'ArangoDB'
      ]
    },
    {
      id: 'databases',
      name: 'Bases de données',
      icon: faDatabase,
      color: 'primary',
      skills: [
        'Azure SQL Server',
        'IBM DB2',
        'Oracle',
        'PostgreSQL',
        'MongoDB',
        'Google BigQuery'
      ]
    },
    {
      id: 'tools',
      name: 'Outils & Frameworks',
      icon: faCode,
      color: 'primary',
      skills: [
        'Git / GitLab',
        'Azure DevOps',
        'Microsoft Azure',
        'Google Cloud Platform',
        'Docker',
        'Streamlit',
        'CrewAI / Agentic AI'
      ]
    },
    {
      id: 'bi',
      name: 'Business Intelligence',
      icon: faChartLine,
      color: 'primary',
      skills: [
        'Microsoft Power BI',
        'SAP BusinessObjects',
        'IBM Cognos Analytics',
        'DataGalaxy (Gouvernance)'
      ]
    },
    {
      id: 'expertise',
      name: 'Expertise Métier',
      icon: faRocket,
      color: 'primary',
      skills: [
        'Data Engineering (conception & industrialisation)',
        'Conception pipelines ETL/ELT',
        'Migration de plateformes data',
        'Maintien en conditions opérationnelles (MCO)',
        'Qualité des données & Contrôles cohérence',
        'Data lineage & Rétro-documentation',
        'Support production & Gestion tickets',
        'Optimisation performances traitements',
        'Structuration & normalisation données',
        'Travail Agile/Scrum',
        'Collaborations cross-fonctionnelles'
      ]
    }
  ];

  const activeSkills = skillCategories.find(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="section-container bg-gradient-to-b from-white to-gray-100">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Mes <span className="gradient-text">compétences</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Compétences techniques et métier pour conception, industrialisation et maintenance
            de pipelines data complexes et performants
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-3
                ${activeCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/50 scale-105'
                  : 'glass-effect text-gray-700 hover:bg-white/10 hover:scale-105'
                }`}
            >
              <FontAwesomeIcon icon={category.icon} />
              <span className="hidden sm:inline">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="min-h-[400px]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 animate-fade-in">
            {activeSkills?.skills.map((skill, index) => (
              <div
                key={index}
                className="skill-badge text-center"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Key Differentiator */}
        <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600
                            flex items-center justify-center shadow-lg shadow-primary-500/50">
                <FontAwesomeIcon icon={faClipboardCheck} className="text-3xl text-white" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Mon différenciateur
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Une <strong className="text-primary-400">synergie entre vision fonctionnelle et expertise technique</strong> qui
                me permet de challenger les architectures, d'arbitrer efficacement entre solutions concurrentes,
                et d'accélérer les décisions produit tout en garantissant la faisabilité technique.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
