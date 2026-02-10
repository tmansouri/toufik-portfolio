import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faCalendar, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';

const Formation = () => {
  const formations = [
    {
      type: 'Diplôme',
      title: 'Master 2 Big Data et fouille de données',
      institution: 'Université Paris 8 Vincennes-Saint-Denis',
      period: '09/2019 – 09/2021',
      location: 'Saint-Denis',
      details: 'Spécialisation : Data Engineering, Machine Learning, Fouille de données'
    },
    {
      type: 'Diplôme',
      title: 'Licence 3 Micro Informatique et Machines Embarquées',
      institution: 'Université Paris 8 Vincennes-Saint-Denis',
      period: '09/2018 – 09/2019',
      location: 'Saint-Denis',
      details: 'Foundation en informatique et systèmes embarqués'
    },
    {
      type: 'Diplôme',
      title: 'Licence 3 Informatique',
      institution: 'Institut Golden Collar',
      period: '09/2017 – 09/2018',
      location: 'Paris',
      details: 'Fondamentaux de l\'informatique et programmation'
    },
    {
      type: 'Certification',
      title: 'Snowflake for Data Engineering',
      institution: 'Snowflake University',
      period: '07/2025',
      location: 'Online',
      details: 'Certification avancée en Snowflake cloud data platform'
    },
    {
      type: 'Certification',
      title: 'Databricks Academy - Lakehouse Fundamentals',
      institution: 'Databricks',
      period: '05/2024 – 06/2024',
      location: 'Paris',
      details: 'Data Lakehouse architecture et Databricks platform'
    },
    {
      type: 'Certification',
      title: 'Dataiku DSS - Core Designer',
      institution: 'DataIku',
      period: '05/2023',
      location: 'Online',
      details: 'Expert certification for Dataiku data science platform'
    }
  ];

  return (
    <section id="formation" className="section-container bg-gradient-to-b from-white to-gray-100">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Ma <span className="gradient-text">formation</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Master en Big Data avec certifications et formations spécialisées en data engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {formations.map((formation, index) => (
            <div key={index} className="glass-effect rounded-2xl p-8 card-hover group transition-all duration-300">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl ${
                    formation.type === 'Diplôme' 
                      ? 'bg-gradient-to-br from-accent-300 to-accent-400'
                      : 'bg-gradient-to-br from-primary-400 to-primary-600'
                  } flex items-center justify-center shadow-lg shadow-primary-300/50`}>
                    <FontAwesomeIcon icon={faGraduationCap} className="text-2xl text-white" />
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {formation.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      formation.type === 'Diplôme'
                        ? 'bg-accent-100 text-accent-700 border border-accent-300'
                        : 'bg-primary-100 text-primary-700 border border-primary-300'
                    }`}>
                      {formation.type}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 font-medium">
                    {formation.institution}
                  </p>
                  <p className="text-gray-600">
                    {formation.details}
                  </p>
                  <div className="flex flex-wrap gap-4 text-gray-600 text-sm pt-2">
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faCalendar} className="text-primary-600" />
                      <span>{formation.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary-600" />
                      <span>{formation.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Formation;
