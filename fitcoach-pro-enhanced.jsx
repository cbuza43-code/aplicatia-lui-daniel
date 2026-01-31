import React, { useState, useEffect } from 'react';
import { Activity, Apple, TrendingDown, TrendingUp, Dumbbell, Check, Camera, Upload, AlertCircle, Play, Pause, RotateCcw, Calendar, Award, Target, Zap, Heart, Wind, Home, Building2, Droplet, Moon, Star, Trophy, TrendingUp as TrendingUpIcon, ChevronRight, X, Info, BarChart3, LineChart, Download, Share2, Bell } from 'lucide-react';

export default function FitCoachProEnhanced() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    goal: '',
    location: '',
    age: '',
    weight: '',
    height: '',
    gender: '',
    activityLevel: '',
    experience: ''
  });
  const [plan, setPlan] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [completedDays, setCompletedDays] = useState([]);
  const [workoutMode, setWorkoutMode] = useState(false);
  const [currentDay, setCurrentDay] = useState(0);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  
  // NEW: Meal tracking
  const [mealCheckMode, setMealCheckMode] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [mealAnalysis, setMealAnalysis] = useState(null);
  const [mealHistory, setMealHistory] = useState([]);
  
  // NEW: Progress tracking
  const [weightHistory, setWeightHistory] = useState([]);
  const [progressView, setProgressView] = useState(false);
  
  // NEW: Water tracking
  const [waterIntake, setWaterIntake] = useState(0);
  const [waterGoal] = useState(2500); // ml
  
  // NEW: Sleep tracking
  const [sleepHours, setSleepHours] = useState(0);
  const [sleepQuality, setSleepQuality] = useState(3);
  
  // NEW: Achievements
  const [achievements, setAchievements] = useState([]);
  const [showAchievements, setShowAchievements] = useState(false);
  
  // NEW: Exercise library
  const [showExerciseLibrary, setShowExerciseLibrary] = useState(false);
  const [selectedExerciseInfo, setSelectedExerciseInfo] = useState(null);

  // NEW: Dashboard view
  const [showDashboard, setShowDashboard] = useState(false);

  // Load data from storage
  useEffect(() => {
    loadFromStorage();
  }, []);

  // Save data to storage
  useEffect(() => {
    if (plan) {
      saveToStorage();
    }
  }, [plan, completedDays, mealHistory, weightHistory, waterIntake, sleepHours, achievements]);

  const loadFromStorage = async () => {
    try {
      const planData = await window.storage.get('fitcoach-plan');
      const completedData = await window.storage.get('fitcoach-completed');
      const mealsData = await window.storage.get('fitcoach-meals');
      const weightData = await window.storage.get('fitcoach-weight');
      const achievementsData = await window.storage.get('fitcoach-achievements');
      
      if (planData?.value) {
        setPlan(JSON.parse(planData.value));
        setStep(4);
      }
      if (completedData?.value) setCompletedDays(JSON.parse(completedData.value));
      if (mealsData?.value) setMealHistory(JSON.parse(mealsData.value));
      if (weightData?.value) setWeightHistory(JSON.parse(weightData.value));
      if (achievementsData?.value) setAchievements(JSON.parse(achievementsData.value));
    } catch (error) {
      console.log('No saved data');
    }
  };

  const saveToStorage = async () => {
    try {
      await window.storage.set('fitcoach-plan', JSON.stringify(plan));
      await window.storage.set('fitcoach-completed', JSON.stringify(completedDays));
      await window.storage.set('fitcoach-meals', JSON.stringify(mealHistory));
      await window.storage.set('fitcoach-weight', JSON.stringify(weightHistory));
      await window.storage.set('fitcoach-achievements', JSON.stringify(achievements));
    } catch (error) {
      console.log('Storage error:', error);
    }
  };

  // Achievement system
  const checkAchievements = () => {
    const newAchievements = [];
    
    if (completedDays.length >= 1 && !achievements.find(a => a.id === 'first-workout')) {
      newAchievements.push({ id: 'first-workout', name: 'Primul Antrenament', icon: '🎯', date: new Date() });
    }
    if (completedDays.length >= 7 && !achievements.find(a => a.id === 'week-warrior')) {
      newAchievements.push({ id: 'week-warrior', name: 'Războinic 7 Zile', icon: '⚡', date: new Date() });
    }
    if (completedDays.length >= 30 && !achievements.find(a => a.id === 'month-master')) {
      newAchievements.push({ id: 'month-master', name: 'Maestru Lunar', icon: '🏆', date: new Date() });
    }
    if (mealHistory.length >= 10 && !achievements.find(a => a.id === 'nutrition-pro')) {
      newAchievements.push({ id: 'nutrition-pro', name: 'Pro Nutriție', icon: '🍎', date: new Date() });
    }
    
    if (newAchievements.length > 0) {
      setAchievements([...achievements, ...newAchievements]);
      newAchievements.forEach(ach => {
        setTimeout(() => alert(`🎉 Achievement Unlocked: ${ach.icon} ${ach.name}!`), 100);
      });
    }
  };

  useEffect(() => {
    checkAchievements();
  }, [completedDays.length, mealHistory.length]);

  useEffect(() => {
    let interval = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(seconds => seconds - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      playSound();
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  const playSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const goalOptions = [
    { id: 'slabit', title: 'Slăbit', subtitle: 'Pierdere greutate', icon: TrendingDown, color: 'from-blue-500 to-cyan-500' },
    { id: 'muschi', title: 'Mușchi', subtitle: 'Masă musculară', icon: Dumbbell, color: 'from-red-500 to-orange-500' },
    { id: 'tonifiere', title: 'Tonifiere', subtitle: 'Definire musculară', icon: Target, color: 'from-purple-500 to-pink-500' },
    { id: 'rezistenta', title: 'Rezistență', subtitle: 'Cardio & Endurance', icon: Zap, color: 'from-green-500 to-emerald-500' }
  ];

  const exerciseLibrary = {
    'Push-ups': {
      name: 'Push-ups (Flotări)',
      difficulty: 'Începător-Intermediar',
      muscles: 'Piept, Triceps, Umeri',
      description: 'Exercițiu fundamental pentru partea superioară a corpului.',
      steps: [
        'Poziție plank cu mâinile la lățimea umerilor',
        'Corp drept de la cap la călcâie',
        'Coboară pieptul aproape de podea',
        'Împinge înapoi până brațele sunt drepte',
        'Respiră în jos, expiră în sus'
      ],
      tips: [
        'Menține abdomenul contractat',
        'Nu lăsa șoldurile să cadă',
        'Coatele la 45° față de corp'
      ]
    },
    'Squats': {
      name: 'Squats (Genuflexiuni)',
      difficulty: 'Începător',
      muscles: 'Cvadriceps, Fesieri, Hamstrings',
      description: 'Rege al exercițiilor pentru picioare.',
      steps: [
        'Picioare la lățimea umerilor',
        'Coboară șoldul înapoi și jos',
        'Genunchii în linie cu degetele',
        'Coboară până coapsele sunt paralele'
      ],
      tips: [
        'Greutatea pe călcâie',
        'Piept sus, privire înainte',
        'Nu lăsa genunchii să treacă de degete'
      ]
    },
    'Burpees': {
      name: 'Burpees',
      difficulty: 'Intermediar-Avansat',
      muscles: 'Full Body, Cardio',
      description: 'Exercițiu complet de cardio și forță.',
      steps: [
        'Începe în picioare',
        'Coboară în squat, mâini la podea',
        'Sari cu picioarele înapoi în plank',
        'Fă o flotare (opțional)',
        'Sari cu picioarele înainte',
        'Sari exploziv în sus'
      ],
      tips: [
        'Menține ritmul constant',
        'Focus pe formă, nu viteză',
        'Respirație ritmică'
      ]
    }
  };

  const getExercisesForGoalAndLocation = (goal, location) => {
    const isHome = location === 'acasa';
    
    const exercises = {
      slabit: {
        acasa: {
          1: [
            { name: 'Încălzire', description: 'Jumping jacks + mers pe loc', duration: 300, type: 'warmup' },
            { name: 'Burpees', description: 'Exercițiu complet', duration: 180, sets: 4, reps: 12, rest: 45 },
            { name: 'Mountain Climbers', description: 'Poziție plank, genunchi la piept', duration: 150, sets: 4, reps: 20, rest: 40 },
            { name: 'Jump Squats', description: 'Genuflexiune + săritură', duration: 150, sets: 4, reps: 15, rest: 45 },
            { name: 'Stretching', description: 'Întinderi finale', duration: 300, type: 'cooldown' }
          ],
          2: [
            { name: 'Încălzire', description: 'Dans pe loc', duration: 300, type: 'warmup' },
            { name: 'Running in place', description: 'Alergare intensă', duration: 240, sets: 5, reps: '45s', rest: 30 },
            { name: 'Bicycle Crunches', description: 'Abdomen alternant', duration: 150, sets: 4, reps: 25, rest: 30 },
            { name: 'Jumping Lunges', description: 'Lunges cu săritură', duration: 150, sets: 4, reps: 16, rest: 45 },
            { name: 'Stretching', description: 'Relaxare', duration: 300, type: 'cooldown' }
          ],
          3: [
            { name: 'Încălzire', description: 'Rotații brațe', duration: 300, type: 'warmup' },
            { name: 'Push-ups', description: 'Flotări clasice', duration: 180, sets: 4, reps: 15, rest: 60 },
            { name: 'Tricep Dips', description: 'Dips pe scaun', duration: 150, sets: 4, reps: 15, rest: 45 },
            { name: 'Plank', description: 'Plank static', duration: 120, sets: 3, reps: '60s', rest: 40 },
            { name: 'Stretching', description: 'Întinderi', duration: 300, type: 'cooldown' }
          ],
          5: [
            { name: 'Încălzire', description: 'Mobilizare picioare', duration: 300, type: 'warmup' },
            { name: 'Squats', description: 'Genuflexiuni profunde', duration: 180, sets: 4, reps: 20, rest: 45 },
            { name: 'Lunges', description: 'Pași lungi alternativ', duration: 180, sets: 3, reps: '20 pași', rest: 45 },
            { name: 'Glute Bridges', description: 'Ridică șoldul', duration: 150, sets: 4, reps: 20, rest: 40 },
            { name: 'Stretching', description: 'Întinderi picioare', duration: 300, type: 'cooldown' }
          ],
          6: [
            { name: 'Încălzire', description: 'Cardio ușor', duration: 300, type: 'warmup' },
            { name: 'HIIT Circuit', description: 'Burpees + Jumps + Plank', duration: 300, sets: 4, reps: '10 fiecare', rest: 60 },
            { name: 'Stretching', description: 'Recuperare', duration: 300, type: 'cooldown' }
          ]
        },
        sala: {
          1: [
            { name: 'Încălzire', description: 'Bicicletă 5 min', duration: 300, type: 'warmup' },
            { name: 'Treadmill HIIT', description: '1 min sprint, 1 min mers', duration: 600, sets: 10, reps: '10 cicluri', rest: 0 },
            { name: 'Kettlebell Swings', description: 'Balansează kettlebell', duration: 180, sets: 4, reps: 20, rest: 60 },
            { name: 'Box Jumps', description: 'Sari pe cutie', duration: 180, sets: 4, reps: 12, rest: 60 },
            { name: 'Stretching', description: 'Foam roller', duration: 300, type: 'cooldown' }
          ],
          2: [
            { name: 'Încălzire', description: 'Eliptică 5 min', duration: 300, type: 'warmup' },
            { name: 'Bench Press', description: 'Împins bancă', duration: 240, sets: 4, reps: 12, rest: 90 },
            { name: 'Lat Pulldown', description: 'Tracțiuni scripete', duration: 180, sets: 4, reps: 12, rest: 60 },
            { name: 'Stairmaster', description: 'Scări 15 min', duration: 900, type: 'cardio' },
            { name: 'Stretching', description: 'Întinderi', duration: 300, type: 'cooldown' }
          ],
          3: [
            { name: 'Încălzire', description: 'Bike 5 min', duration: 300, type: 'warmup' },
            { name: 'Leg Press', description: 'Presă picioare', duration: 240, sets: 4, reps: 15, rest: 90 },
            { name: 'Romanian Deadlifts', description: 'RDL cu bară', duration: 180, sets: 4, reps: 12, rest: 90 },
            { name: 'Leg Curls', description: 'Bucle picioare', duration: 150, sets: 3, reps: 15, rest: 60 },
            { name: 'Stretching', description: 'Întinderi', duration: 300, type: 'cooldown' }
          ],
          5: [
            { name: 'Încălzire', description: 'Cardio mixt', duration: 300, type: 'warmup' },
            { name: 'Circuit Training', description: 'Burpees + Rows + Lunges', duration: 300, sets: 4, reps: '12 fiecare', rest: 90 },
            { name: 'Rowing Machine', description: 'Vâslire 10 min', duration: 600, type: 'cardio' },
            { name: 'Stretching', description: 'Recuperare', duration: 300, type: 'cooldown' }
          ],
          6: [
            { name: 'Încălzire', description: 'Mers rapid', duration: 300, type: 'warmup' },
            { name: 'Treadmill Run', description: 'Alergare 20 min', duration: 1200, type: 'cardio' },
            { name: 'Core Work', description: 'Plank + Twists', duration: 300, sets: 3, reps: '45s fiecare', rest: 45 },
            { name: 'Stretching', description: 'Întinderi', duration: 300, type: 'cooldown' }
          ]
        }
      }
    };

    return exercises.slabit[isHome ? 'acasa' : 'sala'];
  };

  const calculatePlan = () => {
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    const age = parseInt(formData.age);
    
    let bmr;
    if (formData.gender === 'barbat') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const activityMultipliers = {
      'sedentar': 1.2,
      'usor': 1.375,
      'moderat': 1.55,
      'activ': 1.725,
      'foarte-activ': 1.9
    };

    const tdee = bmr * activityMultipliers[formData.activityLevel];

    let calories, protein, carbs, fats;

    if (formData.goal === 'slabit') {
      calories = Math.round(tdee - 500);
      protein = Math.round(weight * 2);
      fats = Math.round(weight * 0.8);
      carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
    } else {
      calories = Math.round(tdee + 300);
      protein = Math.round(weight * 2.2);
      fats = Math.round(weight * 1);
      carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
    }

    const exercisesByLocation = getExercisesForGoalAndLocation(formData.goal, formData.location);

    const weeklySchedule = [
      { day: 1, name: 'Luni', type: 'workout', focus: 'Full Body', exercises: exercisesByLocation[1] },
      { day: 2, name: 'Marți', type: 'workout', focus: 'Cardio + Core', exercises: exercisesByLocation[2] },
      { day: 3, name: 'Miercuri', type: 'workout', focus: 'Upper Body', exercises: exercisesByLocation[3] },
      { day: 4, name: 'Joi', type: 'rest', focus: 'Odihnă' },
      { day: 5, name: 'Vineri', type: 'workout', focus: 'Lower Body', exercises: exercisesByLocation[5] },
      { day: 6, name: 'Sâmbătă', type: 'workout', focus: 'HIIT', exercises: exercisesByLocation[6] },
      { day: 7, name: 'Duminică', type: 'rest', focus: 'Odihnă' }
    ];

    const mealPlan = {
      micDejun: { calories: Math.round(calories * 0.25), protein: Math.round(protein * 0.25), carbs: Math.round(carbs * 0.25), fats: Math.round(fats * 0.25) },
      gustare1: { calories: Math.round(calories * 0.1), protein: Math.round(protein * 0.1), carbs: Math.round(carbs * 0.1), fats: Math.round(fats * 0.1) },
      pranz: { calories: Math.round(calories * 0.35), protein: Math.round(protein * 0.35), carbs: Math.round(carbs * 0.35), fats: Math.round(fats * 0.35) },
      gustare2: { calories: Math.round(calories * 0.1), protein: Math.round(protein * 0.1), carbs: Math.round(carbs * 0.1), fats: Math.round(fats * 0.1) },
      cina: { calories: Math.round(calories * 0.2), protein: Math.round(protein * 0.2), carbs: Math.round(carbs * 0.2), fats: Math.round(fats * 0.2) }
    };

    setPlan({ calories, protein, carbs, fats, mealPlan, weeklySchedule });
    setWeightHistory([{ date: new Date(), weight }]);
    setStep(4);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.name]: e.value });
  };

  const startWorkout = (dayIndex) => {
    setWorkoutMode(true);
    setCurrentDay(dayIndex);
    setCurrentExercise(0);
    setTimerSeconds(0);
    setTimerRunning(false);
  };

  const completeExercise = () => {
    const currentDayPlan = plan.weeklySchedule[currentDay];
    if (currentExercise < currentDayPlan.exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setTimerSeconds(0);
      setTimerRunning(false);
    } else {
      setWorkoutMode(false);
      const today = new Date().toDateString();
      if (!completedDays.includes(today)) {
        setCompletedDays([...completedDays, today]);
      }
      alert('🎉 Felicitări! Ai completat antrenamentul!');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setUploadedImage(reader.result);
    reader.readAsDataURL(file);
  };

  const analyzeMeal = async () => {
    if (!uploadedImage || !selectedMeal) return;

    setAnalyzing(true);
    setMealAnalysis(null);

    try {
      const base64Image = uploadedImage.split(',')[1];
      const mealTarget = plan.mealPlan[selectedMeal];

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64Image } },
              { type: 'text', text: `Analizează mâncarea pentru ${formData.goal}. Target ${selectedMeal}: ${mealTarget.calories}cal, ${mealTarget.protein}g proteine, ${mealTarget.carbs}g carbs, ${mealTarget.fats}g grăsimi. Răspunde JSON: {"calories": nr, "protein": nr, "carbs": nr, "fats": nr, "description": "text", "suitable": bool, "feedback": "text", "tips": ["sfat1", "sfat2"]}` }
            ]
          }]
        })
      });

      const data = await response.json();
      const text = data.content.map(i => i.text || '').join('\n');
      const cleanText = text.replace(/```json|```/g, '').trim();
      const analysis = JSON.parse(cleanText);

      const comparison = {
        calories: { actual: analysis.calories, target: mealTarget.calories, diff: analysis.calories - mealTarget.calories },
        protein: { actual: analysis.protein, target: mealTarget.protein, diff: analysis.protein - mealTarget.protein },
        carbs: { actual: analysis.carbs, target: mealTarget.carbs, diff: analysis.carbs - mealTarget.carbs },
        fats: { actual: analysis.fats, target: mealTarget.fats, diff: analysis.fats - mealTarget.fats }
      };

      setMealAnalysis({ ...analysis, comparison, isGood: analysis.suitable });
      setMealHistory([...mealHistory, { date: new Date(), meal: selectedMeal, image: uploadedImage, analysis: { ...analysis, comparison } }]);

    } catch (error) {
      alert('Eroare la analiză. Încearcă din nou.');
    } finally {
      setAnalyzing(false);
    }
  };

  const addWater = (amount) => {
    setWaterIntake(Math.min(waterIntake + amount, waterGoal * 2));
  };

  // RENDER FUNCTIONS
  const renderGoalSelection = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-5xl font-black text-white mb-3 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">Alege-ți Obiectivul</h2>
        <p className="text-gray-200 text-lg">Transformarea începe acum</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goalOptions.map((goal) => {
          const Icon = goal.icon;
          return (
            <button key={goal.id} onClick={() => { setFormData({ ...formData, goal: goal.id }); setStep(2); }}
              className="group relative p-8 bg-black/40 backdrop-blur-md rounded-2xl border-2 border-white/20 hover:border-white/60 hover:scale-105 transition-all">
              <div className={`absolute inset-0 bg-gradient-to-br ${goal.color} opacity-10 group-hover:opacity-20 rounded-2xl`}></div>
              <Icon className="relative w-16 h-16 mx-auto mb-4 text-white" strokeWidth={1.5} />
              <h3 className="relative text-2xl font-black text-white mb-2">{goal.title}</h3>
              <p className="relative text-gray-300">{goal.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderLocationSelection = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-5xl font-black text-white mb-3">Unde te antrenezi?</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <button onClick={() => { setFormData({ ...formData, location: 'acasa' }); setStep(3); }}
          className="group p-12 bg-black/40 backdrop-blur-md rounded-3xl border-2 border-white/20 hover:border-white/60 hover:scale-105 transition-all">
          <Home className="w-24 h-24 mx-auto mb-6 text-white" strokeWidth={1.5} />
          <h3 className="text-3xl font-black text-white mb-3">Acasă</h3>
          <p className="text-gray-300">Exerciții fără echipament</p>
        </button>
        <button onClick={() => { setFormData({ ...formData, location: 'sala' }); setStep(3); }}
          className="group p-12 bg-black/40 backdrop-blur-md rounded-3xl border-2 border-white/20 hover:border-white/60 hover:scale-105 transition-all">
          <Building2 className="w-24 h-24 mx-auto mb-6 text-white" strokeWidth={1.5} />
          <h3 className="text-3xl font-black text-white mb-3">La sală</h3>
          <p className="text-gray-300">Echipament complet</p>
        </button>
      </div>
      <div className="text-center">
        <button onClick={() => setStep(1)} className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/30">← Înapoi</button>
      </div>
    </div>
  );

  const renderForm = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black text-white mb-2">Profilul Tău</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div><label className="block text-sm font-bold text-white mb-2">Vârstă</label>
          <input type="number" name="age" value={formData.age} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white" placeholder="25" />
        </div>
        <div><label className="block text-sm font-bold text-white mb-2">Greutate (kg)</label>
          <input type="number" name="weight" value={formData.weight} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white" placeholder="75" />
        </div>
        <div><label className="block text-sm font-bold text-white mb-2">Înălțime (cm)</label>
          <input type="number" name="height" value={formData.height} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white" placeholder="175" />
        </div>
        <div><label className="block text-sm font-bold text-white mb-2">Sex</label>
          <select name="gender" value={formData.gender} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white">
            <option value="">Selectează</option>
            <option value="barbat">Bărbat</option>
            <option value="femeie">Femeie</option>
          </select>
        </div>
        <div className="md:col-span-2"><label className="block text-sm font-bold text-white mb-2">Nivel activitate</label>
          <select name="activityLevel" value={formData.activityLevel} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white">
            <option value="">Selectează</option>
            <option value="sedentar">Sedentar</option>
            <option value="usor">Ușor activ</option>
            <option value="moderat">Moderat</option>
            <option value="activ">Activ</option>
            <option value="foarte-activ">Foarte activ</option>
          </select>
        </div>
        <div className="md:col-span-2"><label className="block text-sm font-bold text-white mb-2">Experiență</label>
          <select name="experience" value={formData.experience} onChange={(e) => handleInputChange(e.target)}
            className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white">
            <option value="">Selectează</option>
            <option value="incepator">Începător</option>
            <option value="intermediar">Intermediar</option>
            <option value="avansat">Avansat</option>
          </select>
        </div>
      </div>
      <div className="flex gap-4 pt-6">
        <button onClick={() => setStep(2)} className="flex-1 px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl">← Înapoi</button>
        <button onClick={calculatePlan} disabled={!formData.age || !formData.weight || !formData.height || !formData.gender || !formData.activityLevel || !formData.experience}
          className="flex-1 px-6 py-4 bg-white hover:bg-gray-100 disabled:bg-gray-600 text-black font-black rounded-xl">Generează Plan →</button>
      </div>
    </div>
  );

  const renderDashboard = () => {
    const todayCalories = mealHistory.filter(m => new Date(m.date).toDateString() === new Date().toDateString()).reduce((sum, m) => sum + m.analysis.calories, 0);
    const weeklyWorkouts = completedDays.filter(d => (new Date() - new Date(d)) / (1000 * 60 * 60 * 24) <= 7).length;

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-black text-white">Dashboard</h2>
          <button onClick={() => setShowDashboard(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/40 p-4 rounded-xl border border-white/20">
            <Trophy className="w-5 h-5 text-yellow-400 mb-2" />
            <p className="text-2xl font-black text-white">{achievements.length}</p>
            <p className="text-xs text-gray-300">Trofee</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-white/20">
            <Dumbbell className="w-5 h-5 text-red-400 mb-2" />
            <p className="text-2xl font-black text-white">{weeklyWorkouts}/7</p>
            <p className="text-xs text-gray-300">Săptămâna</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-white/20">
            <Apple className="w-5 h-5 text-green-400 mb-2" />
            <p className="text-2xl font-black text-white">{todayCalories}</p>
            <p className="text-xs text-gray-300">Cal azi</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-white/20">
            <Droplet className="w-5 h-5 text-blue-400 mb-2" />
            <p className="text-2xl font-black text-white">{Math.round((waterIntake/waterGoal)*100)}%</p>
            <p className="text-xs text-gray-300">Apă</p>
          </div>
        </div>

        {weightHistory.length > 1 && (
          <div className="bg-black/40 p-6 rounded-xl border border-white/20">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <LineChart className="w-5 h-5" />Evoluție Greutate
            </h3>
            <div className="h-40 flex items-end gap-2">
              {weightHistory.map((entry, idx) => {
                const max = Math.max(...weightHistory.map(e => e.weight));
                const min = Math.min(...weightHistory.map(e => e.weight));
                const height = ((entry.weight - min) / (max - min || 1)) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t-lg" style={{ height: `${height}%`, minHeight: '20%' }}></div>
                    <span className="text-xs text-gray-400 mt-2">{entry.weight}kg</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mealHistory.length > 0 && (
          <div className="bg-black/40 p-6 rounded-xl border border-white/20">
            <h3 className="text-lg font-bold text-white mb-4">Mese Recente</h3>
            <div className="space-y-3">
              {mealHistory.slice(-3).reverse().map((meal, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                  <img src={meal.image} alt="Meal" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-white font-semibold capitalize">{meal.meal}</p>
                    <p className="text-xs text-gray-400">{meal.analysis.calories} cal</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMealCheck = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-white">Verificare Masă</h2>
        <button onClick={() => { setMealCheckMode(false); setUploadedImage(null); setMealAnalysis(null); }} 
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white"><X className="w-5 h-5" /></button>
      </div>

      <div className="bg-black/40 p-6 rounded-xl border border-white/20">
        <select value={selectedMeal} onChange={(e) => setSelectedMeal(e.target.value)}
          className="w-full px-4 py-3 bg-black/40 border-2 border-white/30 rounded-xl text-white mb-4">
          <option value="">Alege masa...</option>
          <option value="micDejun">Mic Dejun</option>
          <option value="gustare1">Gustare 1</option>
          <option value="pranz">Prânz</option>
          <option value="gustare2">Gustare 2</option>
          <option value="cina">Cină</option>
        </select>

        {selectedMeal && (
          <div className="bg-white/5 p-4 rounded-lg mb-4">
            <h4 className="text-white font-bold mb-2">Ținte {selectedMeal}:</h4>
            <div className="grid grid-cols-4 gap-2 text-sm text-center">
              <div><p className="text-gray-400">Calorii</p><p className="text-white font-bold">{plan.mealPlan[selectedMeal].calories}</p></div>
              <div><p className="text-gray-400">Proteine</p><p className="text-white font-bold">{plan.mealPlan[selectedMeal].protein}g</p></div>
              <div><p className="text-gray-400">Carbs</p><p className="text-white font-bold">{plan.mealPlan[selectedMeal].carbs}g</p></div>
              <div><p className="text-gray-400">Grăsimi</p><p className="text-white font-bold">{plan.mealPlan[selectedMeal].fats}g</p></div>
            </div>
          </div>
        )}

        <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center mb-4">
          {uploadedImage ? (
            <div className="relative">
              <img src={uploadedImage} alt="Meal" className="max-w-full h-64 mx-auto rounded-lg object-cover" />
              <button onClick={() => setUploadedImage(null)} className="absolute top-2 right-2 p-2 bg-red-500 rounded-full text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="cursor-pointer">
              <Camera className="w-16 h-16 mx-auto mb-4 text-white/50" />
              <p className="text-white mb-2">Click pentru fotografie</p>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          )}
        </div>

        <button onClick={analyzeMeal} disabled={!uploadedImage || !selectedMeal || analyzing}
          className="w-full px-6 py-4 bg-white hover:bg-gray-100 disabled:bg-gray-600 text-black font-black rounded-xl">
          {analyzing ? '🔄 Analizare...' : '🔍 Analizează Masa'}
        </button>
      </div>

      {mealAnalysis && (
        <div className="bg-black/40 p-6 rounded-xl border border-white/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Rezultate</h3>
            <div className={`px-4 py-2 rounded-full font-black ${mealAnalysis.isGood ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
              {mealAnalysis.suitable ? '✓ Potrivit' : '⚠ Ajustează'}
            </div>
          </div>

          <p className="text-gray-300">{mealAnalysis.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.keys(mealAnalysis.comparison).map(nutrient => {
              const data = mealAnalysis.comparison[nutrient];
              const labels = { calories: 'Calorii', protein: 'Proteine', carbs: 'Carbs', fats: 'Grăsimi' };
              return (
                <div key={nutrient} className="bg-white/5 p-4 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">{labels[nutrient]}</p>
                  <p className="text-xl font-bold text-white mb-1">{data.actual}{nutrient !== 'calories' && 'g'}</p>
                  <p className={`text-xs ${data.diff > 0 ? 'text-red-400' : 'text-blue-400'}`}>
                    {data.diff > 0 ? '+' : ''}{data.diff}{nutrient !== 'calories' && 'g'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-white/5 p-4 rounded-lg">
            <h4 className="text-white font-bold mb-2">Feedback:</h4>
            <p className="text-gray-300 text-sm mb-3">{mealAnalysis.feedback}</p>
            <h5 className="text-white font-semibold mb-2">Sfaturi:</h5>
            <ul className="space-y-1">
              {mealAnalysis.tips.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-yellow-400" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );

  const renderExerciseLibrary = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-white">Librărie Exerciții</h2>
        <button onClick={() => { setShowExerciseLibrary(false); setSelectedExerciseInfo(null); }}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white"><X className="w-5 h-5" /></button>
      </div>

      {!selectedExerciseInfo ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(exerciseLibrary).map(key => {
            const ex = exerciseLibrary[key];
            return (
              <button key={key} onClick={() => setSelectedExerciseInfo(ex)}
                className="bg-black/40 p-6 rounded-xl border border-white/20 hover:border-white/40 transition-all text-left group">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400">{ex.name}</h3>
                <p className="text-sm text-gray-400 mb-2">{ex.difficulty}</p>
                <p className="text-sm text-gray-300">{ex.muscles}</p>
                <ChevronRight className="w-5 h-5 text-white/50 mt-2 group-hover:translate-x-1 transition-transform" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          <button onClick={() => setSelectedExerciseInfo(null)} className="flex items-center gap-2 text-white/70 hover:text-white">
            <ChevronRight className="w-4 h-4 rotate-180" />Înapoi
          </button>
          <div className="bg-black/40 p-8 rounded-xl border border-white/20">
            <h2 className="text-3xl font-black text-white mb-4">{selectedExerciseInfo.name}</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-xs text-gray-400">Dificultate</p>
                <p className="text-white font-bold">{selectedExerciseInfo.difficulty}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-xs text-gray-400">Mușchi</p>
                <p className="text-white font-bold">{selectedExerciseInfo.muscles}</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6">{selectedExerciseInfo.description}</p>
            <div className="mb-6">
              <h3 className="text-white font-bold mb-3">Pași:</h3>
              <ol className="space-y-2">
                {selectedExerciseInfo.steps.map((step, idx) => (
                  <li key={idx} className="flex gap-3 text-gray-300">
                    <span className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-xs font-bold text-white">{idx + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h3 className="text-yellow-400 font-bold mb-3">Sfaturi:</h3>
              <ul className="space-y-2">
                {selectedExerciseInfo.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                    <Star className="w-4 h-4 mt-0.5 text-yellow-400" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderWorkout = () => {
    const currentDayPlan = plan.weeklySchedule[currentDay];
    const exercise = currentDayPlan.exercises[currentExercise];
    const progress = Math.round(((currentExercise + 1) / currentDayPlan.exercises.length) * 100);

    return (
      <div className="space-y-6">
        <div className="relative h-2 bg-black/40 rounded-full overflow-hidden">
          <div className="absolute h-full bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 transition-all" style={{ width: `${progress}%` }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-black text-white">{currentExercise + 1} / {currentDayPlan.exercises.length}</span>
          </div>
        </div>

        <div className="bg-black/60 backdrop-blur-xl p-10 rounded-3xl border-2 border-white/30">
          <div className="text-center mb-8">
            <Activity className="w-16 h-16 mx-auto mb-4 text-white" />
            <h2 className="text-4xl font-black text-white mb-3">{exercise.name}</h2>
            {exercise.sets && <p className="text-xl text-gray-200 font-bold">{exercise.sets} seturi × {exercise.reps} repetări</p>}
          </div>

          <div className="bg-white/10 p-6 rounded-2xl mb-6">
            <p className="text-white text-lg">{exercise.description}</p>
          </div>

          {exercise.duration && (
            <div className="flex flex-col items-center mb-6">
              <div className="text-6xl font-black text-white mb-6">{formatTime(timerSeconds)}</div>
              <div className="flex gap-4">
                <button onClick={() => { if (!timerRunning) { if (timerSeconds === 0) setTimerSeconds(exercise.duration); setTimerRunning(true); }}}
                  disabled={timerRunning} className="p-5 bg-green-500 disabled:bg-gray-600 text-white rounded-full">
                  <Play className="w-7 h-7" />
                </button>
                <button onClick={() => setTimerRunning(false)} disabled={!timerRunning}
                  className="p-5 bg-yellow-500 disabled:bg-gray-600 text-white rounded-full">
                  <Pause className="w-7 h-7" />
                </button>
                <button onClick={() => { setTimerRunning(false); setTimerSeconds(exercise.duration || 0); }}
                  className="p-5 bg-red-500 text-white rounded-full">
                  <RotateCcw className="w-7 h-7" />
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button onClick={() => { if (currentExercise < currentDayPlan.exercises.length - 1) { setCurrentExercise(currentExercise + 1); setTimerSeconds(0); setTimerRunning(false); }}}
              className="flex-1 px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl">Sari peste</button>
            <button onClick={completeExercise}
              className="flex-2 px-8 py-4 bg-white hover:bg-gray-100 text-black font-black rounded-xl flex items-center gap-3">
              <Check className="w-6 h-6" />Completat
            </button>
          </div>
        </div>

        <button onClick={() => setWorkoutMode(false)}
          className="w-full px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-white font-semibold rounded-xl">
          Ieși din antrenament
        </button>
      </div>
    );
  };

  const renderPlan = () => {
    const weekProgress = (completedDays.length % 7) * (100 / 7);
    const waterPercent = Math.round((waterIntake / waterGoal) * 100);

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-4xl font-black text-white mb-2">Planul Tău</h2>
          <p className="text-gray-200"><span className="font-bold capitalize">{formData.goal}</span> • {formData.location === 'acasa' ? '🏠 Acasă' : '🏋️ Sală'}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button onClick={() => setShowDashboard(true)}
            className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl hover:scale-105 transition-all">
            <BarChart3 className="w-6 h-6 text-purple-300 mx-auto mb-2" />
            <p className="text-xs text-white font-semibold">Dashboard</p>
          </button>
          <button onClick={() => setMealCheckMode(true)}
            className="p-4 bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl hover:scale-105 transition-all">
            <Camera className="w-6 h-6 text-green-300 mx-auto mb-2" />
            <p className="text-xs text-white font-semibold">Scan Masă</p>
          </button>
          <button onClick={() => setShowExerciseLibrary(true)}
            className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl hover:scale-105 transition-all">
            <Dumbbell className="w-6 h-6 text-blue-300 mx-auto mb-2" />
            <p className="text-xs text-white font-semibold">Exerciții</p>
          </button>
          <button onClick={() => setShowAchievements(true)}
            className="p-4 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl hover:scale-105 transition-all">
            <Trophy className="w-6 h-6 text-yellow-300 mx-auto mb-2" />
            <p className="text-xs text-white font-semibold">Trofee ({achievements.length})</p>
          </button>
        </div>

        {/* Water & Sleep */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black/40 p-6 rounded-2xl border-2 border-white/30">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Droplet className="w-5 h-5 text-blue-400" />Hidratare</h3>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{waterIntake}ml / {waterGoal}ml</span>
                <span className="text-white font-bold">{waterPercent}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div className="h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" style={{ width: `${Math.min(waterPercent, 100)}%` }}></div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => addWater(250)} className="flex-1 px-4 py-2 bg-blue-500/20 border border-blue-500/50 text-blue-200 rounded-lg font-semibold">+250ml</button>
              <button onClick={() => addWater(500)} className="flex-1 px-4 py-2 bg-blue-500/20 border border-blue-500/50 text-blue-200 rounded-lg font-semibold">+500ml</button>
            </div>
          </div>

          <div className="bg-black/40 p-6 rounded-2xl border-2 border-white/30">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Moon className="w-5 h-5 text-purple-400" />Somn</h3>
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-sm text-gray-300 block mb-2">Ore dormit</label>
                <input type="range" min="0" max="12" step="0.5" value={sleepHours} onChange={(e) => setSleepHours(parseFloat(e.target.value))} className="w-full" />
                <p className="text-white font-bold text-center mt-1">{sleepHours}h</p>
              </div>
              <div>
                <label className="text-sm text-gray-300 block mb-2">Calitate (1-5)</label>
                <div className="flex gap-2 justify-center">
                  {[1,2,3,4,5].map(val => (
                    <button key={val} onClick={() => setSleepQuality(val)}
                      className={`w-10 h-10 rounded-full font-bold transition-all ${sleepQuality >= val ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => alert(`Somn: ${sleepHours}h, calitate ${sleepQuality}/5`)}
              className="w-full px-4 py-2 bg-purple-500/20 border border-purple-500/50 text-purple-200 rounded-lg font-semibold">Salvează</button>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-black/40 p-6 rounded-2xl border-2 border-white/30">
          <div className="flex justify-between mb-3">
            <h3 className="font-bold text-white">Progres săptămână</h3>
            <span className="text-sm text-gray-200">{completedDays.length % 7}/7 zile</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-4">
            <div className="h-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 rounded-full" style={{ width: `${weekProgress}%` }}></div>
          </div>
        </div>

        {/* Macros */}
        <div className="bg-black/40 p-6 rounded-2xl border-2 border-white/30">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Apple className="w-5 h-5" />Macros Zilnice</h3>
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center bg-white/5 p-3 rounded-lg">
              <p className="text-xs text-gray-400">Calorii</p>
              <p className="text-2xl font-black text-white">{plan.calories}</p>
            </div>
            <div className="text-center bg-white/5 p-3 rounded-lg">
              <p className="text-xs text-gray-400">Proteine</p>
              <p className="text-2xl font-black text-red-400">{plan.protein}g</p>
            </div>
            <div className="text-center bg-white/5 p-3 rounded-lg">
              <p className="text-xs text-gray-400">Carbs</p>
              <p className="text-2xl font-black text-blue-400">{plan.carbs}g</p>
            </div>
            <div className="text-center bg-white/5 p-3 rounded-lg">
              <p className="text-xs text-gray-400">Grăsimi</p>
              <p className="text-2xl font-black text-yellow-400">{plan.fats}g</p>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-black/40 p-6 rounded-2xl border-2 border-white/30">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Calendar className="w-5 h-5" />Program</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {plan.weeklySchedule.map((dayPlan, idx) => {
              const isToday = dayPlan.day === new Date().getDay() || (new Date().getDay() === 0 && dayPlan.day === 7);
              const isCompleted = completedDays.some(d => new Date(d).getDay() === dayPlan.day % 7);
              return (
                <div key={dayPlan.day} className={`p-4 rounded-xl border-2 ${isToday ? 'border-white/60 bg-white/20' : isCompleted ? 'border-green-400/50 bg-green-500/20' : 'border-white/30 bg-black/20'}`}>
                  <div className="flex justify-between mb-2">
                    <div>
                      <div className="font-bold text-white">{dayPlan.name}</div>
                      <div className="text-sm text-gray-300">{dayPlan.focus}</div>
                    </div>
                    {isCompleted && <Check className="w-5 h-5 text-green-400" />}
                    {isToday && <Heart className="w-5 h-5 text-white animate-pulse" />}
                  </div>
                  {dayPlan.type === 'workout' && !isCompleted && (
                    <button onClick={() => startWorkout(idx)} className="w-full mt-2 px-4 py-2 bg-white hover:bg-gray-100 text-black text-sm font-bold rounded-lg">Începe →</button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button onClick={() => { if (confirm('Sigur vrei un plan nou?')) { setStep(1); setPlan(null); setFormData({ goal: '', location: '', age: '', weight: '', height: '', gender: '', activityLevel: '', experience: '' }); setCompletedDays([]); setMealHistory([]); setWeightHistory([]); setWaterIntake(0); }}}
          className="w-full px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/30">Plan Nou</button>
      </div>
    );
  };

  const renderAchievements = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-white">Realizări</h2>
        <button onClick={() => setShowAchievements(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white"><X className="w-5 h-5" /></button>
      </div>
      {achievements.length === 0 ? (
        <div className="text-center py-12">
          <Trophy className="w-24 h-24 mx-auto mb-4 text-white/30" />
          <p className="text-gray-400">Începe antrenamentele!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((ach) => (
            <div key={ach.id} className="bg-black/40 p-6 rounded-xl border-2 border-yellow-500/30 text-center">
              <div className="text-6xl mb-3">{ach.icon}</div>
              <h3 className="text-xl font-black text-white mb-2">{ach.name}</h3>
              <p className="text-sm text-gray-400">{new Date(ach.date).toLocaleDateString('ro-RO')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1200 800\'%3E%3Cdefs%3E%3Cpattern id=\'grid\' width=\'40\' height=\'40\' patternUnits=\'userSpaceOnUse\'%3E%3Cpath d=\'M 40 0 L 0 0 0 40\' fill=\'none\' stroke=\'rgba(255,255,255,0.03)\' stroke-width=\'1\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'url(%23grid)\'/%3E%3C/svg%3E")',
        backgroundColor: '#0a0a0a'
      }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 rounded-full filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full filter blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Creator Credit */}
      <div className="absolute bottom-4 left-4 z-20">
        <p className="text-white font-black text-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
          Creator: <span className="text-yellow-400">Cărbunaru Daniel</span>
        </p>
      </div>

      <div className="max-w-5xl mx-auto py-8 px-4 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-7xl font-black mb-3 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">💪 FITCOACH PRO</h1>
          <p className="text-gray-200 text-xl font-bold drop-shadow-lg tracking-wide">TRANSFORMĂ-TE ÎN VERSIUNEA TA SUPREMĂ</p>
        </div>

        <div className="bg-black/30 backdrop-blur-2xl rounded-3xl shadow-[0_0_80px_rgba(255,255,255,0.1)] p-8 border-2 border-white/20">
          {step === 1 && renderGoalSelection()}
          {step === 2 && renderLocationSelection()}
          {step === 3 && !plan && renderForm()}
          {step === 4 && plan && !workoutMode && !mealCheckMode && !showExerciseLibrary && !showAchievements && !showDashboard && renderPlan()}
          {workoutMode && renderWorkout()}
          {mealCheckMode && renderMealCheck()}
          {showExerciseLibrary && renderExerciseLibrary()}
          {showAchievements && renderAchievements()}
          {showDashboard && renderDashboard()}
        </div>
      </div>
    </div>
  );
}