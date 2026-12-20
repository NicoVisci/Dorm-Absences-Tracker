  import React, { useState, useEffect, useMemo } from 'react';
  import { Calendar, ChevronLeft, ChevronRight, Save, RotateCcw, Info, Home } from 'lucide-react';

  // --- CONFIGURAZIONE & LOGICA DI BUSINESS ---

  // Helper per formattare la data come YYYY-MM-DD (evita problemi di fuso orario)
  const toDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Helper per analizzare YYYY-MM-DD in modo sicuro
  const parseDateString = (dateStr) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
  };

  // Calcolo della Pasqua (Algoritmo fornito)
  const getEasterDates = (year) => {
    const m = 24;
    const n = 5;
    const a = year % 19;
    const b = year % 4;
    const c = year % 7;
    const d = (19 * a + m) % 30;
    const e = (2 * b + 4 * c + 6 * d + n) % 7;

    let day = 0;
    let month = 0;

    if (d + e < 10) {
      day = d + e + 22;
      month = 3; 
    } else if (d + e - 9 === 26) {
      day = 19;
      month = 4; 
    } else if (d + e - 9 === 25 && d === 28 && e === 6 && a > 10) {
      day = 18;
      month = 4;
    } else {
      day = d + e - 9;
      month = 4;
    }

    const easterSunday = new Date(year, month - 1, day);
    const dates = [];
    
    // Aggiunge da 0 a +1 giorni relativi alla Pasqua (Pasqua e Pasquetta)
    for (let i = 0; i <= 1; i++) {
      const tempDate = new Date(easterSunday);
      tempDate.setDate(easterSunday.getDate() + i);
      dates.push(toDateString(tempDate));
    }
    return dates;
  };

  // Genera il set di giorni festivi per l'Anno Accademico specifico
  const generateHolidaySet = (startYear) => {
    const holidays = new Set();
    const endYear = startYear + 1;

    // 1. Feste Fisse (Ott - Dic dell'anno di inizio)
    holidays.add(`${startYear}-10-04`); // San Francesco d'Assisi
    holidays.add(`${startYear}-11-01`); // Ognissanti
    holidays.add(`${startYear}-12-08`); // Immacolata

    // 2. Vacanze di Natale (23 Dic - 31 Dic)
    for (let i = 23; i <= 31; i++) {
      holidays.add(`${startYear}-12-${String(i).padStart(2, '0')}`);
    }

    // 3. Vacanze di Capodanno (1 Gen - 6 Gen)
    for (let i = 1; i <= 6; i++) {
      holidays.add(`${endYear}-01-${String(i).padStart(2, '0')}`);
    }

    // 4. Pasqua (Variabile)
    const easterDates = getEasterDates(endYear);
    easterDates.forEach(d => holidays.add(d));

    // 5. Feste Primavera/Estate
    holidays.add(`${endYear}-04-25`); // Liberazione
    holidays.add(`${endYear}-05-01`); // Lavoro
    holidays.add(`${endYear}-06-02`); // Repubblica

    // 6. Agosto (Intero Mese)
    for (let i = 1; i <= 31; i++) {
      holidays.add(`${endYear}-08-${String(i).padStart(2, '0')}`);
    }

    return holidays;
  };

  // Determina l'anno accademico corrente in base alla data odierna
  const getCurrentAcademicYearStartYear = () => {
    const now = new Date();
    const currentMonth = now.getMonth(); // 0 = Gennaio, 8 = Settembre, 9 = Ottobre
    const currentYear = now.getFullYear();

    // Se siamo a Ottobre (9) o dopo, l'anno accademico inizia quest'anno.
    // Se siamo tra Gennaio e Settembre, è iniziato l'anno scorso.
    if (currentMonth >= 9) {
      return currentYear;
    } else {
      return currentYear - 1;
    }
  };

  const getAcademicYearConfig = (entryDateObj) => {
    // Calcola i limiti basandosi sulla data di ingresso dell'utente
    let startYear = entryDateObj.getFullYear();
    if (entryDateObj.getMonth() < 9) { 
      startYear = startYear - 1;
    }

    const acadStart = new Date(startYear, 9, 1); // 1 Ottobre
    const acadEnd = new Date(startYear + 1, 8, 30); // 30 Settembre
    
    return { startYear, acadStart, acadEnd };
  };


  // --- COMPONENTI ---

  const SetupScreen = ({ onComplete }) => {
    // Default alla data di oggi
    const [dateStr, setDateStr] = useState(toDateString(new Date()));

    const handleSubmit = (e) => {
      e.preventDefault();
      onComplete(dateStr);
    };

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-center mb-6">
            {/* Uso l'icona personalizzata se disponibile, altrimenti fallback */}
            <img src="/Icon.png" alt="Logo" className="w-24 h-24 object-contain" onError={(e) => e.target.style.display='none'} />
            <Home size={64} className="text-blue-600 hidden" style={{display: 'var(--show-fallback, none)'}} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 text-center mb-2">Benvenuto</h1>
          <p className="text-slate-600 text-center mb-8">
            Per iniziare, inserisci la data del tuo <b>primo ingresso</b> in dormitorio per l'anno accademico corrente.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Data di Ingresso</label>
              <input 
                type="date" 
                required
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Inizia Tracciamento
            </button>
          </form>
        </div>
      </div>
    );
  };

  const StatCard = ({ label, value, subtext, color }) => (
    <div className={`bg-white p-4 rounded-xl shadow-sm border-l-4 ${color}`}>
      <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      {subtext && <p className="text-[10px] text-slate-500">{subtext}</p>}
    </div>
  );

  const Dashboard = ({ entryDateStr, onReset }) => {
    const [absences, setAbsences] = useState(new Set());
    const [viewDate, setViewDate] = useState(new Date());
    
    const { entryDate, config, holidaySet, stats } = useMemo(() => {
      const entry = parseDateString(entryDateStr);
      const cfg = getAcademicYearConfig(entry);
      const hSet = generateHolidaySet(cfg.startYear);

      let eligibleDaysCount = 0;
      let iterDate = new Date(cfg.acadStart);

      while (iterDate <= cfg.acadEnd) {
        const dStr = toDateString(iterDate);
        const isHoliday = hSet.has(dStr);
        const isBeforeEntry = iterDate < entry;

        if (!isHoliday && !isBeforeEntry) {
          eligibleDaysCount++;
        }
        
        iterDate.setDate(iterDate.getDate() + 1);
      }

      const maxAbsences = Math.round(eligibleDaysCount * 0.44);

      return { 
        entryDate: entry, 
        config: cfg, 
        holidaySet: hSet, 
        stats: { eligibleDaysCount, maxAbsences } 
      };
    }, [entryDateStr]);

    // Carica assenze salvate
    useEffect(() => {
      const stored = localStorage.getItem('dorm_absences');
      if (stored) {
        setAbsences(new Set(JSON.parse(stored)));
      }
    }, []);

    // Salva assenze
    useEffect(() => {
      localStorage.setItem('dorm_absences', JSON.stringify([...absences]));
    }, [absences]);

    const toggleDate = (dayStr) => {
      const newAbsences = new Set(absences);
      if (newAbsences.has(dayStr)) {
        newAbsences.delete(dayStr);
      } else {
        newAbsences.add(dayStr);
      }
      setAbsences(newAbsences);
    };

    // Navigazione Mesi
    const nextMonth = () => {
      const d = new Date(viewDate);
      d.setMonth(d.getMonth() + 1);
      setViewDate(d);
    };
    
    const prevMonth = () => {
      const d = new Date(viewDate);
      d.setMonth(d.getMonth() - 1);
      setViewDate(d);
    };

    const generateCalendarDays = () => {
      const year = viewDate.getFullYear();
      const month = viewDate.getMonth();
      
      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0);
      const daysInMonth = lastDayOfMonth.getDate();
      const startingDayIndex = (firstDayOfMonth.getDay() + 6) % 7; // Lunedì = 0

      const days = [];

      for (let i = 0; i < startingDayIndex; i++) {
        days.push({ type: 'padding', key: `pad-${i}` });
      }

      for (let i = 1; i <= daysInMonth; i++) {
        const current = new Date(year, month, i);
        const dStr = toDateString(current);
        const isHoliday = holidaySet.has(dStr);
        const isBeforeEntry = current < entryDate;
        const isSelected = absences.has(dStr);
        const isOutsideAcadYear = current < config.acadStart || current > config.acadEnd;
        
        // Calcola se è weekend per stile visivo (opzionale)
        const isWeekend = current.getDay() === 0 || current.getDay() === 6;

        const isInteractive = !isHoliday && !isBeforeEntry && !isOutsideAcadYear;

        days.push({
          type: 'day',
          date: current,
          dayNum: i,
          dateStr: dStr,
          isHoliday,
          isBeforeEntry,
          isSelected,
          isInteractive,
          isWeekend,
          key: dStr
        });
      }
      return days;
    };

    const gridDays = generateCalendarDays();
    // Nome mese in Italiano
    const monthName = viewDate.toLocaleString('it-IT', { month: 'long', year: 'numeric' });
    const usedAbsences = absences.size;
    const remaining = stats.maxAbsences - usedAbsences;

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col pb-6 select-none">
        {/* Header */}
        <div className="bg-white shadow-sm p-4 mb-4 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <img src="/Icon.png" className="w-8 h-8 object-contain" alt="Icon" />
                <h1 className="text-lg font-bold text-slate-800 leading-tight">
                  Calendario<br/><span className="text-blue-600">Assenze</span>
                </h1>
              </div>
              <button 
                onClick={onReset}
                className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-slate-100 transition-colors"
                title="Reimposta data ingresso"
              >
                <RotateCcw size={18} />
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-2">
              <StatCard 
                label="Concessi" 
                value={stats.maxAbsences} 
                subtext="44% idonei"
                color="border-blue-500"
              />
              <StatCard 
                label="Usati" 
                value={usedAbsences} 
                subtext="Assenze fatte"
                color={usedAbsences > stats.maxAbsences ? "border-red-500" : "border-orange-400"}
              />
              <StatCard 
                label="Rimasti" 
                value={remaining} 
                subtext="Disponibili"
                color={remaining < 0 ? "border-red-500" : "border-green-500"}
              />
            </div>
          </div>
        </div>

        {/* Calendar Controls */}
        <div className="max-w-3xl mx-auto w-full px-4 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-xl shadow-sm">
            <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
              <ChevronLeft />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 capitalize">{monthName}</h2>
            <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
              <ChevronRight />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="bg-white p-4 rounded-xl shadow-sm flex-1">
            <div className="grid grid-cols-7 mb-2">
              {['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'].map(d => (
                <div key={d} className="text-center text-xs font-bold text-slate-400 uppercase py-2">
                  {d}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-2 auto-rows-fr">
              {gridDays.map((day) => {
                if (day.type === 'padding') {
                  return <div key={day.key} className="aspect-square" />;
                }

                let bgClass = "bg-slate-50 text-slate-700";
                let borderClass = "border-transparent";
                
                if (!day.isInteractive) {
                  // Stati Disabilitati
                  bgClass = "bg-slate-100 text-slate-300 cursor-not-allowed";
                  if (day.isHoliday) bgClass = "bg-purple-50 text-purple-300 flex flex-col items-center justify-center"; 
                } else if (day.isSelected) {
                  // Selezionato
                  bgClass = "bg-red-500 text-white shadow-md transform scale-105";
                } else {
                  // Interattivo Default
                  bgClass = "bg-white text-slate-700 hover:bg-blue-50 cursor-pointer border-slate-100 shadow-sm";
                  if (day.isWeekend) bgClass += " text-blue-600 font-semibold"; // Evidenzia weekend leggermente
                }

                return (
                  <button
                    key={day.key}
                    disabled={!day.isInteractive}
                    onClick={() => toggleDate(day.dateStr)}
                    className={`
                      aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 border relative
                      ${bgClass} ${borderClass}
                    `}
                  >
                    <span>{day.dayNum}</span>
                    {day.isHoliday && <span className="text-[8px] uppercase mt-[-2px]">Festa</span>}
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-xl flex gap-3 items-start text-sm text-blue-700">
            <Info size={18} className="shrink-0 mt-0.5" />
            <p>
              Tocca i giorni per segnare le assenze. I giorni festivi (viola), agosto e i giorni prima del tuo arrivo sono esclusi automaticamente dal calcolo del 44%.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // --- APP PRINCIPALE ---

  const App = () => {
    const [entryDate, setEntryDate] = useState(null);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
      const checkAcademicYear = () => {
        const savedEntry = localStorage.getItem('dorm_entry_date');
        
        if (savedEntry) {
          const entryDateObj = parseDateString(savedEntry);
          const currentAcadStartYear = getCurrentAcademicYearStartYear();
          
          // Calcoliamo l'anno accademico a cui appartiene la data salvata
          const savedAcadConfig = getAcademicYearConfig(entryDateObj);

          // Se l'anno accademico salvato è diverso da quello attuale (es. salvato 2024, siamo nel 2025)
          // Resettiamo tutto per far reinserire la data.
          if (savedAcadConfig.startYear !== currentAcadStartYear) {
            console.log("Nuovo anno accademico rilevato. Reset dati.");
            localStorage.removeItem('dorm_entry_date');
            localStorage.removeItem('dorm_absences'); // Reset anche delle assenze del vecchio anno
            setEntryDate(null);
          } else {
            setEntryDate(savedEntry);
          }
        }
        setIsChecking(false);
      };

      checkAcademicYear();
    }, []);

    const handleSetupComplete = (date) => {
      setEntryDate(date);
      localStorage.setItem('dorm_entry_date', date);
    };

    const handleReset = () => {
      if (window.confirm("Vuoi davvero reimpostare la data di ingresso? Le assenze attuali verranno mantenute.")) {
        localStorage.removeItem('dorm_entry_date');
        setEntryDate(null);
      }
    };

    if (isChecking) return null; // O un loading spinner

    if (!entryDate) {
      return <SetupScreen onComplete={handleSetupComplete} />;
    }

    return <Dashboard entryDateStr={entryDate} onReset={handleReset} />;
  };

  export default App;