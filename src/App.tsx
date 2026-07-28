import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, MonitorSmartphone } from 'lucide-react';

const faqData = [
  {
    question: "Comment se déroule la mise en place de la solution dans notre établissement ?",
    answer: "La mise en place est rapide et accompagnée. Dès votre souscription, notre équipe dédiée planifie une session de configuration avec vous. Nous paramétrons les accès, formons votre équipe administrative et nous assurons que tout est prêt pour le lancement."
  },
  {
    question: "La migration depuis nos anciennes données (Massar) est-elle possible ?",
    answer: "Oui, absolument ! Nous disposons d'outils d'importation spécifiques pour récupérer facilement vos données existantes depuis Massar ou vos fichiers Excel. L'historique de vos élèves et leurs dossiers sont transférés de manière sécurisée sans perte d'information."
  },
  {
    question: "Quel niveau de support technique proposez-vous ?",
    answer: "Nous offrons un support technique réactif par email et WhatsApp pour tous nos forfaits. Pour les forfaits supérieurs, vous bénéficiez également d'une ligne téléphonique dédiée et d'un gestionnaire de compte personnel pour un accompagnement sur mesure."
  },
  {
    question: "Pouvons-nous former nos enseignants à l'utilisation de la plateforme ?",
    answer: "Bien sûr. La plateforme est conçue pour être intuitive, mais nous mettons également à votre disposition des tutoriels vidéo, une documentation complète, et nous pouvons organiser des webinaires de formation pour votre équipe pédagogique."
  }
];

function AccordionItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5 text-left focus:outline-none"
      >
        <span className="text-lg font-semibold text-slate-800">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <MonitorSmartphone className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Gestion Scolaire <span className="text-blue-600">Augmentée</span></span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#fonctionnalites" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Fonctionnalités</a>
            <a href="#tarifs" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Tarifs</a>
            <a href="#faq" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">FAQ</a>
          </nav>
          <div>
            <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20">
              Connexion
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
          Simplifiez la gestion de votre <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            établissement scolaire
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Une plateforme complète pour administrer vos élèves, communiquer avec les parents et piloter votre établissement en toute sérénité.
        </p>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Des tarifs adaptés à votre taille</h2>
            <p className="text-lg text-slate-600">Choisissez le forfait qui correspond aux besoins de votre établissement.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plan 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Essentiel</h3>
              <p className="text-slate-500 mb-6 text-sm">Pour les petites structures</p>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">49€</span>
                <span className="text-slate-500">/mois</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Jusqu'à 150 élèves</li>
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Gestion des notes</li>
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Support par email</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">Commencer</button>
            </div>

            {/* Plan 2 */}
            <div className="bg-blue-600 rounded-3xl p-8 shadow-xl shadow-blue-900/20 relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Populaire
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
              <p className="text-blue-100 mb-6 text-sm">Pour les écoles en croissance</p>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">99€</span>
                <span className="text-blue-200">/mois</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-blue-50"><CheckCircle2 className="w-5 h-5 text-blue-300" /> Jusqu'à 500 élèves</li>
                <li className="flex items-center gap-3 text-blue-50"><CheckCircle2 className="w-5 h-5 text-blue-300" /> Portail Parents</li>
                <li className="flex items-center gap-3 text-blue-50"><CheckCircle2 className="w-5 h-5 text-blue-300" /> Emplois du temps</li>
                <li className="flex items-center gap-3 text-blue-50"><CheckCircle2 className="w-5 h-5 text-blue-300" /> Support prioritaire</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl font-bold text-blue-600 bg-white hover:bg-slate-50 transition-colors shadow-sm">Commencer</button>
            </div>

            {/* Plan 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Groupe</h3>
              <p className="text-slate-500 mb-6 text-sm">Pour les grands établissements</p>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">199€</span>
                <span className="text-slate-500">/mois</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Élèves illimités</li>
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Multi-établissements</li>
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> API / Intégrations</li>
                <li className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Gestionnaire dédié</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">Nous contacter</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions fréquentes</h2>
            <p className="text-lg text-slate-600">Tout ce que vous devez savoir sur la mise en place, la migration Massar et notre support technique.</p>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200">
            {faqData.map((faq, index) => (
              <AccordionItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <MonitorSmartphone className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white">Gestion Scolaire Augmentée</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Gestion Scolaire Augmentée. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
