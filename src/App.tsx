import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, CheckCircle2, ShieldCheck, MonitorSmartphone, Users, ArrowRight, FileOutput, CreditCard, ChevronDown } from 'lucide-react';

function AccordionItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors pr-4">{question}</span>
        <ChevronDown
          className={`w-6 h-6 text-slate-400 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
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
            <p className="pt-4 text-slate-600 leading-relaxed text-lg">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submit delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setIsContactOpen(false);
      }, 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-x-hidden flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Gestion Scolaire Augmentée" className="h-16 md:h-20 w-auto" />
        </div>
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium text-slate-500">
          <a href="#avantages" className="hover:text-slate-800 transition-colors">Avantages</a>
          <a href="#tarifs" className="hover:text-slate-800 transition-colors">Tarifs</a>
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-slate-400">Téléphone et WhatsApp :</span>
            <span className="text-sm font-bold text-slate-800">212 6 74 29 30 63</span>
          </div>
          <button onClick={() => setIsContactOpen(true)} className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 font-bold">
            Contact
          </button>
        </nav>
        <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-4">
          <a href="#avantages" className="block text-slate-600 font-medium">Avantages</a>
          <a href="#tarifs" className="block text-slate-600 font-medium">Tarifs</a>
          <hr className="border-slate-100" />
          <div className="block w-full text-center py-2">
            <span className="text-xs font-bold text-slate-400 block">Téléphone et WhatsApp :</span>
            <span className="text-sm font-bold text-slate-800 block">212 6 74 29 30 63</span>
          </div>
          <button onClick={() => setIsContactOpen(true)} className="block w-full bg-blue-600 text-white px-4 py-3 rounded-xl font-bold text-center shadow-lg shadow-blue-900/20">
            Contactez-nous
          </button>
        </div>
      )}

      {/* Hero */}
      <section className="px-6 md:px-12 pt-16 pb-12 text-center relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight max-w-4xl mx-auto">
            La Solution Nouvelle Génération <br className="hidden md:block" />
            <span className="text-indigo-600">Augmentée de la Gestion Scolaire</span>
          </h1>
          
          <div className="max-w-4xl mx-auto mb-8 rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-200">
            <video src="/Video%20SaaS%20Scolaire.mp4" autoPlay loop muted playsInline controls className="w-full h-auto" />
          </div>

          <p className="text-blue-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Une plateforme logicielle complète, élégante et sur-mesure, conçue pour dématérialiser et simplifier l'intégralité de l'administration des établissements scolaires.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="https://gestion-scolaire-augment-e-4311175589.europe-west2.run.app" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white rounded-full font-medium text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 group">
              Tester la démo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative max-w-5xl mx-auto w-full">
            <motion.img 
              src="/hero-mockup.png" 
              alt="Aperçu de la plateforme sur ordinateur et mobile" 
              className="w-full h-auto object-contain drop-shadow-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Avantages */}
      <section id="avantages" className="flex-1 px-6 md:px-12 pb-20 max-w-5xl mx-auto w-full">
        <div className="max-w-4xl mx-auto space-y-16 pb-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-6">Fonctionnalités Clés</h2>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center gap-6">
            <div className="shrink-0 w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">Gestion Intelligente des Élèves</h3>
              <p className="text-slate-600 leading-relaxed text-xl md:text-2xl">Un tableau de bord unifié pour inscrire les élèves, les affecter à leurs classes et gérer précisément leurs options (transport, cantine, activités, etc.).</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center gap-6">
            <div className="shrink-0 w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100">
              <CreditCard className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">Comptabilité & Facturation Automatisées</h3>
              <p className="text-slate-600 leading-relaxed text-xl md:text-2xl">Génération automatique des factures mensuelles, suivi en temps réel des encaissements et des impayés, impression des quittances, et une exportation CSV en un clic prête pour l'intégration avec votre expert-comptable.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center gap-6">
            <div className="shrink-0 w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100">
              <FileOutput className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">Interopérabilité (Prêt pour Massar)</h3>
              <p className="text-slate-600 leading-relaxed text-xl md:text-2xl">Inclut directement des outils d'export structurés compatibles avec le format Massar, supprimant les doubles saisies et offrant un gain de temps administratif majeur.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center gap-6">
            <div className="shrink-0 w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center border border-purple-100">
              <MonitorSmartphone className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">Architecture Hybride (Multi-Plateforme)</h3>
              <p className="text-slate-600 leading-relaxed text-xl md:text-2xl">Profiter de la flexibilité du Cloud avec un accès Web universel, ou installer l'application localement en tant que Véritable Logiciel de Bureau (.exe) pour une expérience ultra-fluide sur PC.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center text-center gap-6">
            <div className="shrink-0 w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center border border-rose-100">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="w-full">
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">Sécurité Cloud & Temps Réel</h3>
              <p className="text-slate-600 leading-relaxed text-xl md:text-2xl mb-6">Propulsée par une base de données cloud hautement sécurisée offrant un suivi des modifications en temps réel et une protection forte de la vie privée des étudiants.</p>
              <div className="flex justify-center w-full mt-10 mb-6">
                <img alt="Aldenaire" className="h-80 w-auto object-contain" src="/Aldenaire.png" />
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 p-10 bg-indigo-50 border border-indigo-100 rounded-3xl text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-indigo-700 mb-6">La Valeur Ajoutée :</h3>
            <p className="text-indigo-900 font-medium leading-relaxed text-xl md:text-2xl">Un outil tout-en-un qui met fin à la dispersion des fichiers Excel, élimine les erreurs de saisie et permet aux équipes administratives de se concentrer sur l'essentiel : l'excellence de l'environnement éducatif.</p>
          </motion.div>
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="py-20 px-6 md:px-12 bg-white w-full border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-6">Grille des tarifs</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Des forfaits adaptés à la taille et aux besoins de votre établissement.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 flex flex-col hover:border-blue-300 transition-colors">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Forfait de Base</h3>
              <p className="text-slate-500 mb-6 md:h-12">Parfait pour les écoles naissantes.</p>
              <div className="mb-6"><span className="text-3xl font-extrabold text-blue-600">240 dh</span><span className="text-slate-500"> / mois</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-slate-700 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></span>Limite 300 élèves</li>
              </ul>
              <button className="w-full py-3 px-4 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">Choisir ce forfait</button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-blue-600 rounded-3xl p-8 border border-blue-600 flex flex-col text-white shadow-xl shadow-blue-900/10 transform md:-translate-y-4">
              <div className="inline-block bg-blue-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full mb-4 self-start">Populaire</div>
              <h3 className="text-2xl font-bold mb-2">Forfait Pro</h3>
              <p className="text-blue-100 mb-6 md:h-12">La formule de référence pour piloter efficacement votre croissance.</p>
              <div className="mb-6"><span className="text-3xl font-extrabold">600 dh</span><span className="text-blue-200"> / mois</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-blue-50 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-white mr-3"></span>Limite 500 élèves</li>
              </ul>
              <button className="w-full py-3 px-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">Choisir ce forfait</button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 flex flex-col hover:border-blue-300 transition-colors">
              <h3 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">Forfait Groupe Scolaire <br /><span className="text-lg text-slate-600 font-medium">multi-cycles</span></h3>
              <p className="text-slate-500 mb-6 md:h-12 mt-1">La puissance maximale pour les grands établissements exigeant l'excellence.</p>
              <div className="mb-6"><span className="text-3xl font-extrabold text-blue-600">1200 dh</span><span className="text-slate-500"> / mois</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-slate-700 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></span>Effectifs élèves illimités</li>
              </ul>
              <button className="w-full py-3 px-4 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">Choisir ce forfait</button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 md:px-12 bg-slate-50 w-full border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-6">Foire Aux Questions</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Toutes les réponses à vos questions concernant la mise en place et l'accompagnement.</p>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 divide-y divide-slate-100">
            <AccordionItem 
              question="Comment se déroule la mise en place de la solution dans notre établissement ?"
              answer="La mise en place est rapide et accompagnée. Dès votre souscription, notre équipe dédiée planifie une session de configuration avec vous. Nous paramétrons les accès, formons votre équipe administrative et nous assurons que tout est prêt pour le lancement."
            />
            <AccordionItem 
              question="La migration depuis nos anciennes données (Massar) est-elle possible ?"
              answer="Oui, absolument ! Nous disposons d'outils d'importation spécifiques pour récupérer facilement vos données existantes depuis Massar ou vos fichiers Excel. L'historique de vos élèves et leurs dossiers sont transférés de manière sécurisée sans perte d'information."
            />
            <AccordionItem 
              question="Quel niveau de support technique proposez-vous ?"
              answer="Nous offrons un support technique réactif par email et WhatsApp pour tous nos forfaits. Pour les forfaits supérieurs, vous bénéficiez également d'une ligne téléphonique dédiée et d'un gestionnaire de compte personnel pour un accompagnement sur mesure."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 bg-slate-900 text-slate-400 flex flex-col items-center justify-center gap-8 mt-auto text-center">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm font-medium items-center justify-center">
          <span className="text-white">© {new Date().getFullYear()} Gestion Scolaire Augmentée</span>
          <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          <button onClick={() => setIsContactOpen(true)} className="hover:text-white transition-colors">Contact</button>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="flex -space-x-2 justify-center">
            <div className="w-6 h-6 rounded-full bg-slate-700 border-2 border-slate-900"></div>
            <div className="w-6 h-6 rounded-full bg-slate-600 border-2 border-slate-900"></div>
            <div className="w-6 h-6 rounded-full bg-slate-500 border-2 border-slate-900"></div>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Pour les professionnels</span>
        </div>
      </footer>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative">
              <button onClick={() => setIsContactOpen(false)} className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Contactez-nous</h3>
                <p className="text-slate-600 mb-6">Remplissez ce formulaire ou appelez-nous directement au 212 6 74 29 30 63.</p>
                
                {isSubmitted ? (
                  <div className="bg-emerald-50 text-emerald-600 p-6 rounded-2xl flex flex-col items-center text-center">
                    <CheckCircle2 className="w-12 h-12 mb-4" />
                    <p className="font-bold">Message envoyé avec succès !</p>
                    <p className="text-sm mt-1 opacity-80">Nous vous recontacterons très vite.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Nom et Prénom</label>
                      <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" placeholder="Votre nom" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                      <input required type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" placeholder="Votre numéro" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Établissement (Optionnel)</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" placeholder="Nom de votre école" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                      <textarea required rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                    </div>
                    <button disabled={isSubmitting} type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-70 flex justify-center items-center">
                      {isSubmitting ? <span className="animate-pulse">Envoi en cours...</span> : 'Envoyer'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
