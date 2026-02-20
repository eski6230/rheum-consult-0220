
import React, { useState } from 'react';
import { ClinicalFeatures, JointPattern, OnsetSpeed, ConsultMode, CSpineStatus, HLAB27Status, TestResult } from '../types';
import { JOINTS_LIST, PATTERNS, ONSETS, PREOP_MEDS, ANESTHESIA_TYPES, FANA_PATTERNS, FANA_TITERS } from '../constants';
import { Check, AlertCircle, Activity, ClipboardList, ShieldAlert, Camera, FileText, Pill, Stethoscope, ThumbsUp, ThumbsDown, Search, Thermometer, Zap, Eye, Flame, Snowflake, Info, History, Layers, FlaskConical, X } from 'lucide-react';

interface Props {
  onSubmit: (data: ClinicalFeatures) => void;
  isLoading: boolean;
}

const ClinicalForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [mode, setMode] = useState<ConsultMode>('JOINT_PAIN');
  const [formData, setFormData] = useState<ClinicalFeatures>({
    mode: 'JOINT_PAIN',
    age: '',
    gender: 'Male',
    language: 'Korean',
    medications: '',
    comorbidities: '',
    labs: '',
    pattern: JointPattern.MONO,
    onset: OnsetSpeed.ACUTE,
    morningStiffness: false,
    betterWithActivity: false,
    worseWithActivity: false,
    traumaHistory: false,
    redness: false,
    limitedMotion: false,
    jointEdema: false,
    fever: false,
    psoriasis: false,
    malarRash: false,
    oralUlcers: false,
    genitalUlcers: false,
    uveitis: false,
    diarrhea: false,
    raynauds: false,
    ild: false,
    dryEyeMouth: false,
    customSigns: '',
    affectedJoints: [],
    surgeryName: '',
    anesthesiaType: 'General',
    rheumaticDiagnosis: '',
    otherRheumaticDiagnosis: '',
    hlaB27Status: 'NOT_DONE',
    diseaseDuration: '',
    currentSymptoms: '',
    diseaseActivityScore: 1,
    specificMeds: [],
    cspineStatus: 'NOT_DONE',
    miscDiagnosis: '',
    miscContext: '',
    fanaTiter: '',
    fanaPattern: '',
    rfResult: 'NOT_DONE',
    antiCcpResult: 'NOT_DONE',
    hlaB27Result: 'NOT_DONE',
    hlaB51Result: 'NOT_DONE',
    ancaResult: 'NOT_DONE',
    ancaMpoResult: 'NOT_DONE',
    ancaPr3Result: 'NOT_DONE',
    antiSmResult: 'NOT_DONE',
    antiRoResult: 'NOT_DONE',
    antiLaResult: 'NOT_DONE',
    antiScl70Result: 'NOT_DONE',
    antiJo1Result: 'NOT_DONE',
    antiDsDnaResult: 'NOT_DONE',
    myositisPanelResult: 'NOT_DONE',
    antiPl7Result: 'NOT_DONE',
    antiPl12Result: 'NOT_DONE',
    antiEjResult: 'NOT_DONE',
    antiOjResult: 'NOT_DONE',
    antiSrpResult: 'NOT_DONE',
    antiMi2AlphaResult: 'NOT_DONE',
    antiMi2BetaResult: 'NOT_DONE',
    antiMda5Result: 'NOT_DONE',
    antiTif1GammaResult: 'NOT_DONE',
    antiNxp2Result: 'NOT_DONE',
    lupusAnticoagulantResult: 'NOT_DONE',
    antiCardiolipinResult: 'NOT_DONE',
    antiB2GP1Result: 'NOT_DONE'
  });

  const handleModeChange = (newMode: ConsultMode) => {
    setMode(newMode);
    setFormData(prev => ({ ...prev, mode: newMode }));
  };

  const toggleJoint = (joint: string) => {
    setFormData(prev => ({
      ...prev,
      affectedJoints: prev.affectedJoints?.includes(joint)
        ? prev.affectedJoints.filter(j => j !== joint)
        : [...(prev.affectedJoints || []), joint]
    }));
  };

  const toggleSpecificMed = (medId: string) => {
    setFormData(prev => ({
      ...prev,
      specificMeds: prev.specificMeds?.includes(medId)
        ? prev.specificMeds.filter(m => m !== medId)
        : [...(prev.specificMeds || []), medId]
    }));
  };

  const toggleBoolean = (key: keyof ClinicalFeatures) => {
    setFormData(prev => ({ ...prev, [key]: !prev[key as keyof ClinicalFeatures] }));
  };

  const setTestResult = (key: keyof ClinicalFeatures, result: TestResult) => {
    setFormData(prev => ({ ...prev, [key]: result }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isRiskDiagnosis = formData.rheumaticDiagnosis === 'RA' || formData.rheumaticDiagnosis === 'SpA' || formData.otherRheumaticDiagnosis.length > 0;

  const getActivityColor = (score: number) => {
    switch(score) {
      case 1: return 'bg-emerald-500 border-emerald-600 text-white';
      case 2: return 'bg-lime-500 border-lime-600 text-white';
      case 3: return 'bg-yellow-400 border-yellow-500 text-slate-900';
      case 4: return 'bg-orange-500 border-orange-600 text-white';
      case 5: return 'bg-red-500 border-red-600 text-white';
      default: return 'bg-slate-100 border-slate-200 text-slate-400';
    }
  };

  const TestResultSwitcher: React.FC<{ label: string, field: keyof ClinicalFeatures, small?: boolean }> = ({ label, field, small }) => {
    const value = formData[field] as TestResult;
    return (
      <div className={`flex flex-col gap-1.5 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-600 ${small ? 'scale-90 origin-left' : ''}`}>
        <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter truncate" title={label}>{label}</span>
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setTestResult(field, 'POSITIVE')}
            className={`flex-1 py-1 text-[10px] font-black rounded transition-all ${value === 'POSITIVE' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            (+)
          </button>
          <button
            type="button"
            onClick={() => setTestResult(field, 'NEGATIVE')}
            className={`flex-1 py-1 text-[10px] font-black rounded transition-all ${value === 'NEGATIVE' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            (-)
          </button>
          <button
            type="button"
            onClick={() => setTestResult(field, 'NOT_DONE')}
            className={`flex-1 py-1 text-[10px] font-black rounded transition-all ${value === 'NOT_DONE' ? 'bg-slate-500 dark:bg-slate-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            ND
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300">
      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => handleModeChange('JOINT_PAIN')}
          className={`flex-1 py-4 text-[13px] font-bold flex items-center justify-center gap-2 transition-all ${
            mode === 'JOINT_PAIN' 
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30 dark:bg-blue-900/10' 
              : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Activity size={16} /> 관절통
        </button>
        <button
          onClick={() => handleModeChange('PRE_OP')}
          className={`flex-1 py-4 text-[13px] font-bold flex items-center justify-center gap-2 transition-all ${
            mode === 'PRE_OP' 
              ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50/30 dark:bg-purple-900/10' 
              : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ClipboardList size={16} /> 수술 전 평가
        </button>
        <button
          onClick={() => handleModeChange('MISC')}
          className={`flex-1 py-4 text-[13px] font-bold flex items-center justify-center gap-2 transition-all ${
            mode === 'MISC' 
              ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50/30 dark:bg-emerald-900/10' 
              : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Layers size={16} /> 기타 의뢰
        </button>
      </div>

      <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <AlertCircle size={18} className={mode === 'JOINT_PAIN' ? "text-blue-600" : mode === 'PRE_OP' ? "text-purple-600" : "text-emerald-600"} />
          {mode === 'JOINT_PAIN' ? '관절 통증 관련 협진 의뢰' : mode === 'PRE_OP' ? '류마티스 내과 수술 전 평가' : '임상 상황 및 혈청검사 마커 기반 의뢰'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        {/* Basic Info */}
        <div className="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-lg border border-slate-100 dark:border-slate-700 flex gap-6 items-center">
           <div className="flex-1 max-w-[120px]">
             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Age</label>
             <input 
                type="number" 
                value={formData.age}
                onChange={(e) => setFormData(prev => ({...prev, age: e.target.value}))}
                placeholder="나이"
                className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-600 text-sm bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-1 focus:ring-slate-400 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
             />
           </div>
           <div className="flex-1">
             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Gender</label>
             <div className="flex gap-2">
               {['Male', 'Female'].map((g) => (
                 <button
                  key={g}
                  type="button"
                  onClick={() => setFormData(prev => ({...prev, gender: g as 'Male' | 'Female'}))}
                  className={`px-4 py-2 text-sm rounded-md border transition-colors ${
                    formData.gender === g
                    ? 'bg-slate-800 dark:bg-slate-600 text-white border-slate-800 font-medium'
                    : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                  }`}
                 >
                   {g}
                 </button>
               ))}
             </div>
           </div>
        </div>

        {mode === 'JOINT_PAIN' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Joint Pattern</label>
                <div className="grid grid-cols-1 gap-2">
                  {PATTERNS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, pattern: opt.value })}
                      className={`px-4 py-2 text-sm rounded-lg border text-left transition-colors ${
                        formData.pattern === opt.value
                          ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-700 dark:text-blue-300 font-medium shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Onset & Duration</label>
                <div className="grid grid-cols-1 gap-2">
                  {ONSETS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, onset: opt.value })}
                      className={`px-4 py-2 text-sm rounded-lg border text-left transition-colors ${
                        formData.onset === opt.value
                          ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-medium shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Affected Joints</label>
              <div className="flex flex-wrap gap-2">
                {JOINTS_LIST.map(joint => {
                  const isSelected = formData.affectedJoints?.includes(joint);
                  return (
                    <button 
                      key={joint} 
                      type="button" 
                      onClick={() => toggleJoint(joint)}
                      className={`px-2.5 py-1 text-[11px] rounded border transition-all duration-200 ${
                        isSelected 
                          ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-md transform scale-[1.05]' 
                          : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {joint}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">임상 양상 및 전신 증상 (Signs & Symptoms)</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {[
                  { id: 'morningStiffness', label: '조조 강직 (>30m)', icon: <Zap size={14} /> },
                  { id: 'betterWithActivity', label: '활동 시 호전', icon: <Activity size={14} /> },
                  { id: 'jointEdema', label: '관절 부종', icon: <Flame size={14} /> },
                  { id: 'redness', label: '피부 발적', icon: <Flame size={14} className="text-red-500" /> },
                  { id: 'fever', label: '전신 발열', icon: <Thermometer size={14} /> },
                  { id: 'traumaHistory', label: '외상력 있음', icon: <Info size={14} /> },
                  { id: 'psoriasis', label: '건선 피부염', icon: <Info size={14} /> },
                  { id: 'malarRash', label: '나비모양 발진', icon: <Info size={14} /> },
                  { id: 'oralUlcers', label: '구강 궤양', icon: <Info size={14} /> },
                  { id: 'uveitis', label: '포도막염', icon: <Eye size={14} /> },
                  { id: 'raynauds', label: '레이노 현상', icon: <Snowflake size={14} /> },
                  { id: 'ild', label: 'ILD (간질성 폐질환)', icon: <Info size={14} /> }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleBoolean(item.id as keyof ClinicalFeatures)}
                    className={`flex items-center gap-2 px-3 py-2 text-xs rounded-lg border transition-all ${
                      formData[item.id as keyof ClinicalFeatures]
                        ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-700 dark:text-blue-300 font-bold shadow-sm'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {item.icon} {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
               <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">기타 증상 및 신체 진찰 소견 (Custom Signs / Physical Exam)</label>
               <textarea
                value={formData.customSigns}
                onChange={e => setFormData({...formData, customSigns: e.target.value})}
                placeholder="관절 외 증상이나 직접 관찰하신 신체 진찰 소견을 적어주세요."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm p-4 focus:ring-2 focus:ring-blue-500 outline-none shadow-inner dark:text-white"
                rows={3}
               />
            </div>
          </div>
        ) : mode === 'PRE_OP' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">수술 정보 (Surgery Info)</label>
                <input
                  type="text"
                  value={formData.surgeryName}
                  onChange={e => setFormData({...formData, surgeryName: e.target.value})}
                  placeholder="수술명 (예: THR, TKR, Spinal surgery...)"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none shadow-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  {ANESTHESIA_TYPES.map(type => (
                    <button key={type.id} type="button" onClick={() => setFormData({...formData, anesthesiaType: type.id as any})}
                      className={`px-3 py-2 text-[10px] rounded-md border text-left transition-all ${formData.anesthesiaType === type.id ? 'bg-purple-600 text-white border-purple-600 font-bold shadow-md' : 'bg-white dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 text-slate-500 border-slate-200 hover:bg-slate-50'}`}>
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">류마티스 질환 (Diagnosis)</label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {[{ id: 'RA', label: 'RA (류마티스관절염)' }, { id: 'SpA', label: 'SpA (척추관절염)' }].map(dx => (
                      <button key={dx.id} type="button" onClick={() => {
                        setFormData({...formData, rheumaticDiagnosis: formData.rheumaticDiagnosis === dx.id ? '' : dx.id as any, otherRheumaticDiagnosis: ''})
                      }}
                        className={`flex-1 px-3 py-3 text-sm rounded-lg border font-black transition-all ${formData.rheumaticDiagnosis === dx.id ? 'bg-red-600 text-white border-red-600 shadow-md transform scale-[1.02]' : 'bg-white dark:bg-slate-800 dark:text-slate-300 text-slate-600 border-slate-200 dark:border-slate-700 hover:border-red-300'}`}>
                        {dx.label}
                      </button>
                    ))}
                  </div>
                  <div className="relative group w-full">
                    <div className={`flex flex-col rounded-xl border-2 transition-all p-1 w-full ${formData.otherRheumaticDiagnosis.length > 0 ? 'bg-red-600 border-red-600 shadow-md transform scale-[1.01]' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                      <div className="px-3 pt-2 pb-1">
                        <span className={`text-[10px] font-black uppercase tracking-wider ${formData.otherRheumaticDiagnosis.length > 0 ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'}`}>기타 류마티스 질환 (SLE, gout 등)</span>
                      </div>
                      <input
                        type="text"
                        value={formData.otherRheumaticDiagnosis}
                        onChange={e => setFormData({...formData, otherRheumaticDiagnosis: e.target.value, rheumaticDiagnosis: ''})}
                        placeholder="질환명을 직접 입력"
                        className={`w-full bg-transparent px-3 pb-3 pt-1 text-sm font-bold outline-none border-none placeholder-slate-300 dark:placeholder-slate-500 ${formData.otherRheumaticDiagnosis.length > 0 ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="relative">
                  <span className="absolute -top-2 left-3 px-2 bg-white dark:bg-slate-950 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">유병 기간 (Disease Duration)</span>
                  <input
                    type="text"
                    value={formData.diseaseDuration}
                    onChange={e => setFormData({...formData, diseaseDuration: e.target.value})}
                    placeholder="예: 10년, 최근 진단 등"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm dark:text-white focus:ring-1 focus:ring-slate-400 outline-none shadow-inner"
                  />
                </div>
                <div className="space-y-4 p-5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-inner">
                  <label className="block text-[11px] font-black text-slate-500 uppercase ml-1 tracking-widest">질병조절상태 (Disease Activity)</label>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-1 text-emerald-600 dark:text-emerald-500 opacity-80">
                       <ThumbsUp size={24} />
                       <span className="text-[10px] font-bold">Stable</span>
                    </div>
                    <div className="flex-1 flex gap-1 h-14 relative group">
                      {[1, 2, 3, 4, 5].map((point) => (
                        <button key={point} type="button" onClick={() => setFormData({...formData, diseaseActivityScore: point})}
                          className={`flex-1 rounded-xl border-2 transition-all flex flex-col items-center justify-center font-black text-sm relative z-10 ${formData.diseaseActivityScore === point ? `${getActivityColor(point)} shadow-lg scale-y-110 -translate-y-1` : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-300 hover:border-slate-300 hover:text-slate-400'}`}>
                          {point}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col items-center gap-1 text-red-600 dark:text-red-500 opacity-80">
                       <ThumbsDown size={24} />
                       <span className="text-[10px] font-bold">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className={`p-5 rounded-2xl border-2 transition-all ${isRiskDiagnosis ? 'bg-red-50/50 dark:bg-red-950/40 border-red-200 dark:border-red-600 shadow-lg' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}>
                <div className="flex items-center gap-2 mb-4">
                  <ShieldAlert className={isRiskDiagnosis ? "text-red-600 animate-pulse" : "text-slate-400"} size={20} />
                  <h3 className={`text-sm font-black uppercase tracking-tight ${isRiskDiagnosis ? "text-red-800 dark:text-red-100" : "text-slate-700 dark:text-slate-200"}`}>
                    C-spine Stability & Airway Check
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { id: 'NOT_DONE', label: '미확인 (X-ray 촬영 전)', icon: <Camera size={16} /> },
                    { id: 'NORMAL', label: '정상 (Normal)', icon: <Check size={16} /> },
                    { id: 'SUBLUXATION', label: formData.rheumaticDiagnosis === 'SpA' ? 'Ankylosis / Bamboo spine 있음' : 'Subluxation / Instability 있음', icon: <AlertCircle size={16} /> }
                  ].map(status => (
                    <button key={status.id} type="button" onClick={() => setFormData({...formData, cspineStatus: status.id as CSpineStatus})}
                      className={`flex items-center justify-center gap-3 py-3 rounded-xl border text-xs font-black transition-all ${formData.cspineStatus === status.id ? (status.id === 'SUBLUXATION' ? 'bg-red-600 text-white border-red-600 shadow-lg' : status.id === 'NORMAL' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-800 dark:bg-slate-100 dark:text-slate-900 text-white border-slate-800') : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'}`}>
                      {status.icon} {status.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Pill size={16} className="text-blue-500" /> 류마티스 약제 (Rheum Meds)
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {PREOP_MEDS.map(med => (
                    <button key={med.id} type="button" onClick={() => toggleSpecificMed(med.id)}
                      className={`flex flex-col items-start px-3 py-2 rounded-md border text-left transition-all ${formData.specificMeds?.includes(med.id) ? 'bg-blue-50 border-blue-500 dark:bg-blue-900/30 shadow-sm' : 'bg-white dark:bg-slate-800 dark:border-slate-700 border-slate-200 hover:border-slate-300'}`}>
                      <div className="flex items-center gap-1 w-full">
                        <span className={`text-[10px] font-bold ${formData.specificMeds?.includes(med.id) ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-300'}`}>{med.label}</span>
                        {formData.specificMeds?.includes(med.id) && <Check size={10} className="text-blue-600 ml-auto" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* 1. Clinical Context (Top Focus) */}
            <div className="space-y-6 bg-slate-50 dark:bg-slate-800/20 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
               <div className="space-y-2">
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                   <FileText size={18} className="text-emerald-500" /> 류마티스내과 협진 경위 (Clinical Context)
                 </label>
                 <textarea
                  value={formData.miscContext}
                  onChange={e => setFormData({...formData, miscContext: e.target.value})}
                  placeholder="환자의 주증상, 장기 침범 양상, 류마티스내과 협진 경위 등을 구체적으로 입력해주세요."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none shadow-inner"
                  rows={5}
                 />
               </div>

               <div className="space-y-2">
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                   <Activity size={18} className="text-slate-400" /> 의심되는 질환 (Suspected Diagnosis - Optional)
                 </label>
                 <input
                  type="text"
                  value={formData.miscDiagnosis}
                  onChange={e => setFormData({...formData, miscDiagnosis: e.target.value})}
                  placeholder="의심되는 특정 질환명이 있는 경우에만 입력 (예: SLE, Myositis, APS 등)"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm dark:text-white focus:ring-2 focus:ring-slate-400 outline-none"
                 />
                 <p className="text-[11px] text-slate-500 dark:text-slate-400 italic mt-2">
                   * 진단명이 불확실하거나 질문만 있는 경우 비워두셔도 좋습니다. AI가 임상 소견을 우선하여 분석합니다.
                 </p>
               </div>
            </div>

            {/* 2. Serological Markers (Supporting Data) */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <FlaskConical size={18} className="text-blue-500" /> 혈청검사 및 면역학적 지표 (Serological Markers)
              </h3>
              
              {/* FANA Section */}
              <div className="bg-slate-50 dark:bg-slate-800/20 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase mb-3 tracking-widest">FANA (Fluorescent ANA)</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <select value={formData.fanaPattern} onChange={e => setFormData({...formData, fanaPattern: e.target.value})}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500 dark:text-white">
                      <option value="">Pattern 선택 (Select Pattern)</option>
                      {FANA_PATTERNS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <select value={formData.fanaTiter} onChange={e => setFormData({...formData, fanaTiter: e.target.value})}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500 dark:text-white">
                      <option value="">Titer 선택 (Select Titer)</option>
                      {FANA_TITERS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Primary Screening Group */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                <TestResultSwitcher label="RF (Rheumatoid Factor)" field="rfResult" />
                <TestResultSwitcher label="anti-CCP Antibody" field="antiCcpResult" />
                <TestResultSwitcher label="ANCA (General)" field="ancaResult" />
                <TestResultSwitcher label="HLA-B27" field="hlaB27Result" />
              </div>

              {/* Conditional ANCA Sub-panel */}
              {formData.ancaResult === 'POSITIVE' && (
                <div className="animate-in slide-in-from-top-2 duration-300 p-4 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-900/50 flex flex-col gap-3">
                   <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-300">
                     <AlertCircle size={14} />
                     <span className="text-xs font-bold">ANCA 상세 결과 입력</span>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                     <TestResultSwitcher label="anti-MPO Antibody (p-ANCA)" field="ancaMpoResult" />
                     <TestResultSwitcher label="anti-PR3 Antibody (c-ANCA)" field="ancaPr3Result" />
                   </div>
                </div>
              )}

              {/* ENA & Specific Panel */}
              <div className="space-y-3">
                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">ENA Panel & Specific Antibodies</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  <TestResultSwitcher label="anti-Sm Antibody" field="antiSmResult" />
                  <TestResultSwitcher label="anti-Ro (SS-A) Antibody" field="antiRoResult" />
                  <TestResultSwitcher label="anti-La (SS-B) Antibody" field="antiLaResult" />
                  <TestResultSwitcher label="anti-Scl-70 Antibody" field="antiScl70Result" />
                  <TestResultSwitcher label="anti-Jo-1 Antibody" field="antiJo1Result" />
                  <TestResultSwitcher label="anti-dsDNA Antibody" field="antiDsDnaResult" />
                </div>
              </div>

              {/* Myositis Specific Panel (Conditional 11-Antibody Panel) */}
              <div className="space-y-3">
                <TestResultSwitcher label="Myositis Specific Antibody Panel" field="myositisPanelResult" />
                {formData.myositisPanelResult === 'POSITIVE' && (
                  <div className="animate-in slide-in-from-top-2 duration-300 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/50 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                      <Layers size={14} />
                      <span className="text-xs font-bold uppercase tracking-tight">세부 Myositis Specific Antibodies (11 Panel)</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      <TestResultSwitcher label="anti-Jo-1 Antibody" field="antiJo1Result" small />
                      <TestResultSwitcher label="anti-PL-7 Antibody" field="antiPl7Result" small />
                      <TestResultSwitcher label="anti-PL-12 Antibody" field="antiPl12Result" small />
                      <TestResultSwitcher label="anti-EJ Antibody" field="antiEjResult" small />
                      <TestResultSwitcher label="anti-OJ Antibody" field="antiOjResult" small />
                      <TestResultSwitcher label="anti-SRP Antibody" field="antiSrpResult" small />
                      <TestResultSwitcher label="anti-Mi-2 alpha Antibody" field="antiMi2AlphaResult" small />
                      <TestResultSwitcher label="anti-Mi-2 beta Antibody" field="antiMi2BetaResult" small />
                      <TestResultSwitcher label="anti-MDA5 Antibody" field="antiMda5Result" small />
                      <TestResultSwitcher label="anti-TIF1 gamma Antibody" field="antiTif1GammaResult" small />
                      <TestResultSwitcher label="anti-NXP-2 Antibody" field="antiNxp2Result" small />
                    </div>
                  </div>
                )}
              </div>

              {/* APS Panel */}
              <div className="space-y-3">
                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Antiphospholipid Antibodies (APS)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <TestResultSwitcher label="Lupus Anticoagulant" field="lupusAnticoagulantResult" />
                  <TestResultSwitcher label="Anti-cardiolipin Antibody" field="antiCardiolipinResult" />
                  <TestResultSwitcher label="Anti-β2-GP I Antibody" field="antiB2GP1Result" />
                </div>
              </div>

              {/* Genetic Markers */}
              <div className="space-y-3">
                <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Genetic Markers</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <TestResultSwitcher label="HLA-B51" field="hlaB51Result" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <History size={18} className="text-blue-500" />
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">주요 진단 및 병력 (Medical History)</label>
            </div>
            <textarea value={formData.comorbidities} onChange={e => setFormData({ ...formData, comorbidities: e.target.value })}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm p-4 font-mono focus:ring-2 focus:ring-blue-500 outline-none shadow-inner placeholder-slate-300 dark:placeholder-slate-600"
              placeholder="#. NSCLC (RUL), pT1aN3b&#10; s/p RULobectomy (25.11.12)&#10;#. HTN&#10;#. DM" rows={6} />
          </div>
          <div className="space-y-3">
             <div className="flex items-center gap-2">
              <Thermometer size={18} className="text-red-500" />
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">주요 혈액검사 수치 (Labs / Vitals)</label>
            </div>
            <textarea value={formData.labs} onChange={e => setFormData({ ...formData, labs: e.target.value })}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm p-4 focus:ring-2 focus:ring-red-500 outline-none shadow-inner placeholder-slate-300 dark:placeholder-slate-600"
              placeholder="CRP: 12.5, ESR: 45&#10;Cr: 0.85" rows={6} />
          </div>
        </div>

        {/* Action Section */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-6 items-center">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">회신 언어:</span>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                {['Korean', 'English'].map(lang => (
                  <button key={lang} type="button" onClick={() => setFormData(prev => ({ ...prev, language: lang as 'Korean' | 'English' }))}
                    className={`px-6 py-2 text-xs font-black rounded-lg transition-all ${formData.language === lang ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-100 dark:border-slate-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
                    {lang === 'Korean' ? '한국어' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={isLoading}
              className={`w-full py-5 px-4 flex justify-center items-center gap-3 rounded-2xl text-white font-black shadow-xl transition-all active:scale-[0.98] ${isLoading ? 'bg-slate-400' : (mode === 'JOINT_PAIN' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20' : mode === 'PRE_OP' ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/20' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20')}`}>
              {isLoading ? 'AI 분석 중...' : <><Stethoscope size={22} /> {formData.language === 'Korean' ? (mode === 'JOINT_PAIN' ? '협진 답변 생성' : mode === 'PRE_OP' ? '수술 전 평가 생성' : '기타 협진 답변 생성') : 'Generate Consultation'}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ClinicalForm;
