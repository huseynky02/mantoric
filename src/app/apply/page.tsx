"use client";

import { useTransition, useState, useCallback, useEffect } from "react";
import { submitApplication } from "../../actions/onboarding";
import { ArrowRight, ArrowLeft, Shield, User, BookOpen, Heart, Brain, CheckCircle2, Loader2 } from "lucide-react";
import { useUser, UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";

// Roman Name Options - Using Set to ensure uniqueness
const PRAENOMINA = Array.from(new Set([
  "Agrippa", "Appius", "Aulus", "Caeso", "Decimus", "Faustus", "Gaius", "Gallus", "Gnaeus", "Hostus",
  "Lucius", "Mamercus", "Manius", "Marcus", "Mettius", "Nonus", "Numerius", "Octavius", "Opiter", "Paullus",
  "Postumus", "Proculus", "Publius", "Quintus", "Septimus", "Sertor", "Servius", "Sextus", "Spurius", "Statius",
  "Tiberius", "Titus", "Tullus", "Vibius", "Volero", "Vopiscus", "Amulius", "Aventinus", "Camillus", "Drusus",
  "Fabius", "Florus", "Hadrianus", "Jovius", "Julianus", "Lucan", "Marius", "Nero", "Otho", "Plinius",
  "Pontius", "Regulus", "Rufus", "Seneca", "Tacitus", "Varro", "Vitellius", "Zeno", "Aruns", "Lar",
  "Mesius", "Nerio", "Ovinius", "Pacuvius", "Popidius", "Salvius", "Trebius", "Valerius", "Volusus", "Attius",
  "Blasio", "Celsus", "Decius", "Ennius", "Festus", "Gratus", "Helvius", "Insteius", "Justinus", "Laelius",
  "Modestus", "Nepos", "Oppius", "Passienus", "Quirinus", "Reburrus", "Silvanus", "Tatius", "Ursus", "Valens",
  "Albus", "Balbus", "Crispus", "Felix", "Gallio", "Hilarus", "Italicus", "Longus", "Maximus", "Victor"
]));

const NOMINA = Array.from(new Set([
  "Aemilius", "Antonius", "Asinius", "Atilius", "Aurelius", "Caecilius", "Calpurnius", "Cassius", "Claudius", "Cornelius",
  "Curtius", "Domitius", "Fabius", "Flavius", "Fulvius", "Furius", "Horatius", "Hostilius", "Julius", "Junius",
  "Licinius", "Livius", "Lucretius", "Manlius", "Marcius", "Marius", "Memmius", "Messala", "Metellus", "Mummius",
  "Naevius", "Octavius", "Ovidius", "Papirius", "Petronius", "Pompeius", "Popillius", "Porcius", "Quinctius",
  "Sempronius", "Sergius", "Servilius", "Sulpicius", "Terentius", "Tullius", "Valerius", "Vergilius", "Villius", "Volumnius",
  "Accius", "Acilius", "Aebutius", "Alfenus", "Anicius", "Annaeus", "Annins", "Antistius", "Apronius", "Aquillius",
  "Arrius", "Artorius", "Aufidius", "Avidius", "Baebius", "Caecina", "Caedicius", "Calvisius", "Caninius", "Carvilius",
  "Ceionius", "Cestius", "Cicereius", "Clodius", "Cocceius", "Coelius", "Cominius", "Cordius", "Didius", "Duilius",
  "Egnatius", "Genucius", "Granius", "Helvius", "Herennius", "Hirtius", "Iunius", "Juventius", "Labienus", "Larcius",
  "Lollius", "Lucilius", "Lutatius", "Magius", "Minucius", "Mucius", "Nonius", "Vipsanius", "Ulpius"
]));

const COGNOMINA = Array.from(new Set([
  "Africanus", "Agrippa", "Ahala", "Albinus", "Ambustus", "Annalis", "Aquila", "Arvina", "Asper", "Balbus",
  "Barbatus", "Bassus", "Bestia", "Bibulus", "Blaesus", "Brocchus", "Brutus", "Bubulcus", "Caecus", "Caepio",
  "Caesar", "Calvus", "Camillus", "Canina", "Capito", "Carbo", "Casca", "Cato", "Catullus", "Catulus",
  "Celer", "Celsus", "Cethegus", "Cicero", "Cinna", "Corvus", "Cotta", "Crassus", "Crispinus", "Crispus",
  "Cunctator", "Curio", "Dentatus", "Dives", "Dolabella", "Dorsuo", "Ennius", "Felix", "Flaccus", "Flaminius",
  "Florus", "Galba", "Gallus", "Geta", "Glabrio", "Gracchus", "Gurges", "Hadrianus", "Helva", "Imperiosus",
  "Italicus", "Laco", "Laenas", "Lentulus", "Lepidus", "Libo", "Longus", "Lucullus", "Lupus", "Lurco",
  "Macer", "Magnus", "Malleolus", "Marcellus", "Maximus", "Merenda", "Merula", "Messalla", "Metellus", "Murena",
  "Mus", "Naso", "Nero", "Nerva", "Paullus", "Piso", "Pius", "Pulcher", "Rufus", "Scaevola",
  "Scipio", "Seneca", "Severus", "Sulla", "Varus", "Niger", "Novellus", "Ocella", "Pacilus", "Pansa"
]));

const EXPERTISE_OPTIONS = [
  { id: "software", label: "Software / Technology" },
  { id: "history", label: "History / Philosophy" },
  { id: "arts", label: "Visual Arts / Design" },
  { id: "finance", label: "Finance / Economics" },
  { id: "sports", label: "Physical Discipline (Sports)" },
  { id: "writing", label: "Writing / Rhetoric" },
];

const SECTIONS = [
  { id: 0, title: "Identity", icon: User, subtitle: "Official Record" },
  { id: 1, title: "Background", icon: BookOpen, subtitle: "Confidential" },
  { id: 2, title: "Motivation", icon: Heart, subtitle: "Screening" },
  { id: 3, title: "Philosophy", icon: Brain, subtitle: "Depth Assessment" },
  { id: 4, title: "Identity", icon: Shield, subtitle: "Permanent" },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
  }),
};

interface FormData {
  full_name: string;
  birth_date: string;
  email: string;
  belief_system: string;
  expertise: string[];
  daily_activity_hours: string;
  reading_habit: string;
  motivation: string;
  contribution: string;
  self_intro: string;
  will_emotion: string;
  faith_defense: string;
  name_prefix: string;
  name_middle: string;
  name_suffix: string;
}

const INITIAL_FORM_DATA: FormData = {
  full_name: "",
  birth_date: "",
  email: "",
  belief_system: "",
  expertise: [],
  daily_activity_hours: "",
  reading_habit: "",
  motivation: "",
  contribution: "",
  self_intro: "",
  will_emotion: "",
  faith_defense: "",
  name_prefix: "",
  name_middle: "",
  name_suffix: "",
};

export default function ApplyPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [direction, setDirection] = useState(1);
  const { user } = useUser();

  // Update email when user loads
  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress && !formData.email) {
      setFormData(prev => ({ ...prev, email: user.primaryEmailAddress!.emailAddress }));
    }
  }, [user, formData.email]);

  const updateField = useCallback(<K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const toggleExpertise = (id: string) => {
    setFormData(prev => ({
      ...prev,
      expertise: prev.expertise.includes(id)
        ? prev.expertise.filter(e => e !== id)
        : [...prev.expertise, id]
    }));
  };

  const handleNext = () => {
    if (currentStep < SECTIONS.length - 1) {
      setDirection(1);
      setCompletedSteps([...completedSteps, currentStep]);
      setCurrentStep(currentStep + 1);
      setErrorMsg("");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
      setErrorMsg("");
    }
  };

  const handleSubmit = async () => {
    setErrorMsg("");
    
    // Validate required fields
    if (!formData.full_name || !formData.birth_date || formData.expertise.length === 0 || 
        !formData.daily_activity_hours || !formData.reading_habit ||
        !formData.motivation || !formData.contribution || !formData.self_intro || 
        !formData.will_emotion || !formData.faith_defense ||
        !formData.name_prefix || !formData.name_middle || !formData.name_suffix) {
      setErrorMsg("Please complete all required fields in all steps.");
      return;
    }

    // Validate text length
    if (formData.motivation.length < 100 || formData.contribution.length < 100 || 
        formData.self_intro.length < 150 || formData.will_emotion.length < 100 || 
        formData.faith_defense.length < 100) {
      setErrorMsg("Please ensure all text fields meet the minimum character requirements.");
      return;
    }
    
    startTransition(async () => {
      try {
        // Create FormData from state
        const data = new globalThis.FormData();
        Object.entries(formData).forEach(([key, value]) => {
          if (key === 'expertise') {
            (value as string[]).forEach(v => data.append(key, v));
          } else {
            data.append(key, value as string);
          }
        });
        
        await submitApplication(data);
      } catch (err: any) {
        setErrorMsg(err.message || "An error occurred. Please try again.");
      }
    });
  };

  const canProceed = () => {
    if (currentStep === 4) {
      return formData.name_prefix && formData.name_middle && formData.name_suffix;
    }
    return true;
  };

  const isLastStep = currentStep === SECTIONS.length - 1;
  const CurrentIcon = SECTIONS[currentStep].icon;

  return (
    <div className="min-h-screen bg-[#000000] px-4 sm:px-6 py-6 sm:py-12 relative overflow-x-hidden">
      {/* Top right profile card */}
      {user && (
        <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20">
          <UserButton />
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-10 text-center">
          <p className="text-[#374151] text-xs tracking-[0.3em] uppercase mb-3">Imperial Registry</p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-[#e8e8e8]">
            Clan Mantoric
          </h1>
          <p className="mt-3 sm:mt-4 text-[#6b7280] text-sm max-w-lg mx-auto px-2">
            Submit your application to join a merit-based community rooted in Roman tradition.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between px-2">
            {SECTIONS.map((section, idx) => {
              const isActive = idx === currentStep;
              const isCompleted = completedSteps.includes(idx);
              const SectionIcon = section.icon;
              
              return (
                <div key={section.id} className="flex flex-col items-center flex-1 relative">
                  {/* Connector line */}
                  {idx < SECTIONS.length - 1 && (
                    <div className="absolute top-4 sm:top-5 left-1/2 w-full h-[2px] bg-[#1a1a1a] -z-10">
                      <motion.div 
                        className="h-full bg-[#4b5563]"
                        initial={{ width: 0 }}
                        animate={{ width: isCompleted ? "100%" : "0%" }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  )}
                  
                  <div className={`
                    w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center
                    transition-all duration-500
                    ${isActive ? 'bg-[#1a1a1a] border-2 border-[#6b7280] scale-110' : 
                      isCompleted ? 'bg-[#0a0a0a] border border-[#4b5563]' : 'bg-[#050505] border border-[#1a1a1a]'}
                  `}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#6b7280]" />
                    ) : (
                      <SectionIcon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-[#9ca3af]' : 'text-[#374151]'}`} />
                    )}
                  </div>
                  <span className={`text-[8px] sm:text-[10px] mt-1.5 uppercase tracking-wider transition-colors duration-300 hidden sm:block ${
                    isActive ? 'text-[#9ca3af]' : isCompleted ? 'text-[#6b7280]' : 'text-[#374151]'
                  }`}>
                    {section.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Step Title */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-1">
            <CurrentIcon className="w-4 h-4 text-[#6b7280]" />
            <span className="text-[#4b5563] text-xs uppercase tracking-wider">
              Step {currentStep + 1} of {SECTIONS.length}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl text-[#d1d5db]">
            {SECTIONS[currentStep].subtitle}
          </h2>
        </div>

        {/* Form Content */}
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            
            {/* Step 0: Identity Information */}
            {currentStep === 0 && (
              <motion.div
                key="step0"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                      Full Name <span className="text-[#374151]">(Admin access)</span>
                    </label>
                    <input 
                      required 
                      name="full_name" 
                      type="text" 
                      value={formData.full_name}
                      onChange={(e) => updateField('full_name', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937]" 
                      placeholder="Your real name..." 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                      Date of Birth <span className="text-[#374151]">(Clan balance)</span>
                    </label>
                    <input 
                      required 
                      name="birth_date" 
                      type="date" 
                      value={formData.birth_date}
                      onChange={(e) => updateField('birth_date', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Email Address <span className="text-[#374151]">(verified)</span>
                  </label>
                  <input 
                    readOnly
                    value={user?.primaryEmailAddress?.emailAddress || ""}
                    type="email" 
                    className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg px-4 py-3 text-sm text-[#4b5563] cursor-not-allowed" 
                  />
                  <input type="hidden" name="email" value={formData.email} />
                </div>
              </motion.div>
            )}

            {/* Step 1: Background */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Beliefs & Worldview <span className="text-[#374151]">(Optional)</span>
                  </label>
                  <textarea 
                    name="belief_system" 
                    rows={3}
                    value={formData.belief_system}
                    onChange={(e) => updateField('belief_system', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="Briefly express your worldview..."
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Expertise & Hobbies <span className="text-red-500/60">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EXPERTISE_OPTIONS.map((option) => (
                      <label key={option.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${formData.expertise.includes(option.id) ? 'bg-[#0a0a0a] border-[#4b5563]' : 'bg-[#050505] border-[#0f0f0f] hover:border-[#1a1a1a]'}`}>
                        <input 
                          type="checkbox" 
                          name="expertise" 
                          value={option.id}
                          checked={formData.expertise.includes(option.id)}
                          onChange={() => toggleExpertise(option.id)}
                          className="accent-white/50 w-4 h-4"
                        />
                        <span className="text-sm text-[#9ca3af]">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                      Daily Activity <span className="text-red-500/60">*</span>
                    </label>
                    <select 
                      required
                      name="daily_activity_hours"
                      value={formData.daily_activity_hours}
                      onChange={(e) => updateField('daily_activity_hours', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors"
                    >
                      <option value="">Select...</option>
                      <option value="1-2">1-2 hours</option>
                      <option value="2-4">2-4 hours</option>
                      <option value="4-6">4-6 hours</option>
                      <option value="6+">6+ hours</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                      Reading Habit <span className="text-red-500/60">*</span>
                    </label>
                    <select 
                      required
                      name="reading_habit"
                      value={formData.reading_habit}
                      onChange={(e) => updateField('reading_habit', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors"
                    >
                      <option value="">Select...</option>
                      <option value="0-5">0-5 hours/week</option>
                      <option value="5-10">5-10 hours/week</option>
                      <option value="10-20">10-20 hours/week</option>
                      <option value="20+">20+ hours/week</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Motivation */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Reason for Joining <span className="text-red-500/60">*</span>
                    <span className="block text-[10px] text-[#4b5563] normal-case mt-1">
                      "What are you leaving behind from the modern world?"
                    </span>
                  </label>
                  <textarea 
                    required
                    name="motivation" 
                    minLength={100}
                    rows={4}
                    value={formData.motivation}
                    onChange={(e) => updateField('motivation', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="At least 100 characters..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Contribution <span className="text-red-500/60">*</span>
                    <span className="block text-[10px] text-[#4b5563] normal-case mt-1">
                      "What skill will you bring to the clan?"
                    </span>
                  </label>
                  <textarea 
                    required
                    name="contribution" 
                    minLength={100}
                    rows={4}
                    value={formData.contribution}
                    onChange={(e) => updateField('contribution', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="At least 100 characters..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Self Introduction <span className="text-red-500/60">*</span>
                    <span className="block text-[10px] text-[#4b5563] normal-case mt-1">
                      "As a Roman, what is your story?"
                    </span>
                  </label>
                  <textarea 
                    required
                    name="self_intro" 
                    minLength={150}
                    rows={5}
                    value={formData.self_intro}
                    onChange={(e) => updateField('self_intro', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="At least 150 characters..."
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Philosophy */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Will and Emotion <span className="text-red-500/60">*</span>
                    <span className="block text-[10px] text-[#4b5563] normal-case mt-1">
                      "Should emotions govern mind, or mind govern emotions? Explain."
                    </span>
                  </label>
                  <textarea 
                    required
                    name="will_emotion" 
                    minLength={100}
                    rows={4}
                    value={formData.will_emotion}
                    onChange={(e) => updateField('will_emotion', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="At least 100 characters..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">
                    Defense of Belief <span className="text-red-500/60">*</span>
                    <span className="block text-[10px] text-[#4b5563] normal-case mt-1">
                      "Defend God's existence or non-existence logically."
                    </span>
                  </label>
                  <textarea 
                    required
                    name="faith_defense" 
                    minLength={100}
                    rows={4}
                    value={formData.faith_defense}
                    onChange={(e) => updateField('faith_defense', e.target.value)}
                    className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-4 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors placeholder:text-[#1f2937] resize-y" 
                    placeholder="At least 100 characters..."
                  />
                </div>
              </motion.div>
            )}

            {/* Step 4: Identity Selection */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-5"
              >
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  Choose your <span className="text-[#9ca3af]">Roman triad</span> identity. 
                  This name is permanent and stored in imperial archives.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">Praenomen</label>
                    <select 
                      required
                      value={formData.name_prefix}
                      onChange={(e) => updateField('name_prefix', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-3 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors"
                    >
                      <option value="">Select...</option>
                      {PRAENOMINA.map(name => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">Nomen</label>
                    <select 
                      required
                      value={formData.name_middle}
                      onChange={(e) => updateField('name_middle', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-3 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors"
                    >
                      <option value="">Select...</option>
                      {NOMINA.map(name => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#6b7280]">Cognomen</label>
                    <select 
                      required
                      value={formData.name_suffix}
                      onChange={(e) => updateField('name_suffix', e.target.value)}
                      className="w-full bg-[#050505] border border-[#0f0f0f] rounded-lg px-3 py-3 text-sm text-[#9ca3af] focus:outline-none focus:border-[#4b5563] transition-colors"
                    >
                      <option value="">Select...</option>
                      {COGNOMINA.map(name => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.name_prefix && formData.name_middle && formData.name_suffix && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-[#050505] border border-[#1a1a1a] text-center"
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#4b5563] mb-1">Selected Identity</p>
                    <p className="font-serif text-xl sm:text-2xl text-[#e8e8e8]">
                      {formData.name_prefix} {formData.name_middle} {formData.name_suffix}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Message */}
          {errorMsg && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 bg-red-500/10 border border-red-500/20 p-3 text-red-300/80 text-sm rounded-lg"
            >
              {errorMsg}
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 flex items-center justify-center gap-2 bg-[#050505] border border-[#0f0f0f] text-[#6b7280] text-sm uppercase tracking-[0.15em] py-4 rounded-lg hover:bg-[#0a0a0a] hover:border-[#1a1a1a] transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            )}
            
            {!isLastStep ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex-1 flex items-center justify-center gap-2 bg-[#050505] border border-[#0f0f0f] text-[#9ca3af] text-sm uppercase tracking-[0.15em] py-4 rounded-lg hover:bg-[#0a0a0a] hover:border-[#2a2a2a] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isPending || !canProceed()}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0a0a0a] border border-[#1a1a1a] text-[#9ca3af] text-sm uppercase tracking-[0.15em] py-4 rounded-lg hover:bg-[#1a1a1a] hover:border-[#2a2a2a] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Complete Application</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Step indicator for mobile */}
          <p className="mt-4 text-center text-[10px] text-[#374151]">
            Step {currentStep + 1} of {SECTIONS.length}
            {!isLastStep && canProceed() && " - Press Continue to proceed"}
          </p>
        </form>
      </div>
    </div>
  );
}
