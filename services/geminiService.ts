
import { GoogleGenAI, Type } from "@google/genai";
import { ClinicalFeatures, ConsultResponse } from "../types";

export const generateRheumAssessment = async (
  data: ClinicalFeatures
): Promise<ConsultResponse> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey === 'undefined') {
    throw new Error("API_KEY가 설정되지 않았습니다. Vercel 환경 변수 설정을 확인하고 다시 배포해주세요.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  let systemContext = '';
  let dataSummary = '';

  const activityLevels = [
    "Well controlled (Stable)",
    "Mostly well controlled",
    "Moderate disease activity",
    "High disease activity",
    "Very high/Poorly controlled activity"
  ];
  const activityLevel = data.diseaseActivityScore ? activityLevels[data.diseaseActivityScore - 1] : 'Unknown';

  if (data.mode === 'JOINT_PAIN') {
    systemContext = 'Act as a senior Rheumatologist focusing on joint pain diagnosis and differential diagnosis.';
    dataSummary = `
      MODE: Joint Pain Evaluation
      - Pattern: ${data.pattern}
      - Onset: ${data.onset}
      - Joint Swelling: ${data.jointEdema ? 'Yes' : 'No'}
      - Morning Stiffness: ${data.morningStiffness ? 'Yes (>30m)' : 'No'}
      - Better with activity: ${data.betterWithActivity ? 'Yes' : 'No'}
      - Systemic Signs: Fever(${data.fever}), Psoriasis(${data.psoriasis}), Malar Rash(${data.malarRash}), Oral Ulcers(${data.oralUlcers}), Uveitis(${data.uveitis}), Raynauds(${data.raynauds}), ILD(${data.ild})
      - Custom Findings: ${data.customSigns}
      - Affected Joints: ${data.affectedJoints?.join(", ")}
    `;
  } else if (data.mode === 'PRE_OP') {
    systemContext = 'Act as a senior Rheumatologist focusing on Pre-operative evaluation and management.';
    const diagStr = `Rheumatic Diagnosis: ${data.rheumaticDiagnosis || 'None'} ${data.otherRheumaticDiagnosis ? `(${data.otherRheumaticDiagnosis})` : ''} 
                    ${data.rheumaticDiagnosis === 'SpA' ? `[HLA-B27: ${data.hlaB27Status}]` : ''}`;
      
    dataSummary = `
      MODE: Pre-operative Evaluation
      - Surgery: ${data.surgeryName} (${data.anesthesiaType})
      - Primary Diagnosis: ${diagStr}
      - Disease Activity: ${activityLevel}
      - C-spine Stability Status: ${data.cspineStatus}
      - Specific Rheum Meds: ${data.specificMeds?.join(", ")}
    `;
  } else {
    systemContext = 'Act as a senior Rheumatologist focusing on serological marker interpretation, ENA panel, and Myositis panels.';
    dataSummary = `
      MODE: Miscellaneous / Serology Consult
      - Clinical Context: ${data.miscContext}
      - Suspected Diagnosis: ${data.miscDiagnosis || 'Not specified by referrer'}
      - FANA: Pattern(${data.fanaPattern}), Titer(${data.fanaTiter})
      - Markers: RF(${data.rfResult}), anti-CCP(${data.antiCcpResult}), HLA-B27(${data.hlaB27Result}), HLA-B51(${data.hlaB51Result})
      - ANCA Section: General(${data.ancaResult}), MPO(${data.ancaMpoResult}), PR3(${data.ancaPr3Result})
      - ENA Panel: Sm(${data.antiSmResult}), Ro(${data.antiRoResult}), La(${data.antiLaResult}), Scl70(${data.antiScl70Result}), Jo1(${data.antiJo1Result}), dsDNA(${data.antiDsDnaResult})
      - Myositis Panel: Result(${data.myositisPanelResult}), PL-7(${data.antiPl7Result}), PL-12(${data.antiPl12Result}), EJ(${data.antiEjResult}), OJ(${data.antiOjResult}), SRP(${data.antiSrpResult}), Mi2-alpha(${data.antiMi2AlphaResult}), Mi2-beta(${data.antiMi2BetaResult}), MDA5(${data.antiMda5Result}), TIF1-gamma(${data.antiTif1GammaResult}), NXP2(${data.antiNxp2Result})
      - APS Panel: LA(${data.lupusAnticoagulantResult}), ACL(${data.antiCardiolipinResult}), B2GP1(${data.antiB2GP1Result})
    `;
  }

  const prompt = `
    ${systemContext}
    Analyze the following patient data for a ${data.language} consult response:
    
    DEMOGRAPHICS: Age ${data.age}, Gender ${data.gender}
    CLINICAL SUMMARY: ${dataSummary}
    
    MEDICAL HISTORY & DIAGNOSES:
    ${data.comorbidities}

    LABORATORY RESULTS & VITALS:
    ${data.labs}

    TASK:
    Draft a professional SOAP consult note. 
    
    CRITICAL FORMATTING RULES FOR ASSESSMENT (A:) SECTION:
    - Use numbered bullets (#.) followed by indented details.
    - Language: ${data.language}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            differentials: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  condition: { type: Type.STRING },
                  likelihood: { type: Type.STRING, enum: ["High", "Moderate", "Low"] },
                  reasoning: { type: Type.STRING },
                  keyTests: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["condition", "likelihood", "reasoning", "keyTests"],
              },
            },
            consultNote: { type: Type.STRING },
            suggestedPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["differentials", "consultNote", "suggestedPlan"],
        },
      },
    });

    return JSON.parse(response.text || "{}") as ConsultResponse;
  } catch (e: any) {
    console.error("Gemini API Error:", e);
    throw new Error(e.message || "Failed to generate assessment.");
  }
};
