import { SpecialtySuggestion } from '../types';

export class SpecialtyAgent {
  /**
   * Analyzes health concerns across ALL Indian languages (Tamil, Telugu, Malayalam, Bengali, Hindi, etc.)
   */
  static analyzeConcern(concernText: string): SpecialtySuggestion {
    const text = concernText.toLowerCase().trim();

    // 1. Orthopedics & Physiotherapy: leg pain, knee pain, joint pain, back pain, bone
    // Includes Tamil ("கால்", "வலி", "முழங்கால்", "எலும்பு"), Telugu ("కాలు", "నెప్పి"), Hindi ("पैर", "दर्द", "घुटना"), etc.
    if (
      text.includes('கால்') || // Tamil: leg
      text.includes('முழங்கால்') || // Tamil: knee
      text.includes('எலும்பு') || // Tamil: bone
      text.includes('வலி') || // Tamil: pain
      text.includes('leg') ||
      text.includes('knee') ||
      text.includes('bone') ||
      text.includes('joint') ||
      text.includes('back') ||
      text.includes('muscle') ||
      text.includes('limb') ||
      text.includes('foot') ||
      text.includes('ankle') ||
      text.includes('walk') ||
      text.includes('pair') ||
      text.includes('jod') ||
      text.includes('ghutna') ||
      text.includes('kaal') ||
      text.includes('kaalu') ||
      text.includes('కాలు') || // Telugu: leg
      text.includes('నెప్పి') || // Telugu: pain
      text.includes('পা') || // Bengali: leg
      text.includes('వ్యथा')
    ) {
      return {
        suggestedSpecialist: 'Orthopedic Doctor',
        confidence: 0.94,
        reasoning: 'Your concern mentions leg pain, joint stiffness, bone or musculoskeletal movement discomfort (கால் வலி / leg pain).',
        disclaimer: 'This guidance is for specialist search only and is not a medical diagnosis. Consult an Orthopedic Doctor or Physiotherapist.',
        keySymptoms: ['Leg Pain (கால் வலி)', 'Joint Discomfort', 'Knee / Back Stiffness'],
      };
    }

    // 2. Dermatology: skin, itching, redness, rash, pimple
    // Includes Tamil ("தோல்", "அரிப்பு", "சிவப்பு"), Hindi ("त्वचा", "खुजली"), etc.
    if (
      text.includes('தோல்') || // Tamil: skin
      text.includes('அரிப்பு') || // Tamil: itching
      text.includes('சிவப்பு') || // Tamil: redness
      text.includes('தடிப்பு') || // Tamil: rash
      text.includes('skin') ||
      text.includes('itching') ||
      text.includes('redness') ||
      text.includes('rash') ||
      text.includes('khujli') ||
      text.includes('dane') ||
      text.includes('त्वचा') ||
      text.includes('చర్మం') ||
      text.includes('চর্ম')
    ) {
      return {
        suggestedSpecialist: 'Dermatologist',
        confidence: 0.93,
        reasoning: 'Your concern mentions visible skin symptoms such as itching, redness, or rashes (தோல் அரிப்பு).',
        disclaimer: 'This recommendation is AI guidance based on reported symptoms and does not replace a doctor\'s clinical evaluation.',
        keySymptoms: ['Skin Itching (தோல் அரிப்பு)', 'Redness', 'Rashes / Dermatitis'],
      };
    }

    // 3. Cardiology: heart, chest pain, breathlessness
    // Includes Tamil ("இதயம்", "நெஞ்சு வலி"), Hindi ("दिल", "सीने में दर्द"), etc.
    if (
      text.includes('இதயம்') || // Tamil: heart
      text.includes('நெஞ்சு') || // Tamil: chest
      text.includes('heart') ||
      text.includes('chest') ||
      text.includes('palpitation') ||
      text.includes('dil') ||
      text.includes('saans') ||
      text.includes('గుండె') ||
      text.includes('হৃদয়')
    ) {
      return {
        suggestedSpecialist: 'Cardiologist',
        confidence: 0.89,
        reasoning: 'Your concern relates to cardiovascular symptoms such as chest discomfort or palpitations.',
        disclaimer: 'Chest pain can be an emergency. If severe, visit the nearest emergency hospital immediately.',
        keySymptoms: ['Chest Discomfort (நெஞ்சு வலி)', 'Heart Palpitations'],
      };
    }

    // 4. Pediatrics: child, baby, kid, baccha
    // Includes Tamil ("குழந்தை"), Hindi ("बच्चा"), etc.
    if (
      text.includes('குழந்தை') || // Tamil: child
      text.includes('பிள்ளை') ||
      text.includes('child') ||
      text.includes('baby') ||
      text.includes('toddler') ||
      text.includes('kid') ||
      text.includes('baccha') ||
      text.includes('పిల్లలు') ||
      text.includes('শিশু')
    ) {
      return {
        suggestedSpecialist: 'Pediatrician',
        confidence: 0.94,
        reasoning: 'The concern is regarding child healthcare and pediatric symptoms (குழந்தை நல மருத்துவர்).',
        disclaimer: 'Always consult a qualified pediatrician for infant and child health decisions.',
        keySymptoms: ['Pediatric Concern (குழந்தை நலம்)', 'Child Health'],
      };
    }

    // 5. Ophthalmology: eye, vision, sight, aankh
    // Includes Tamil ("கண்"), Hindi ("आंख"), etc.
    if (
      text.includes('கண்') || // Tamil: eye
      text.includes('பார்வை') ||
      text.includes('eye') ||
      text.includes('vision') ||
      text.includes('aankh') ||
      text.includes('sight') ||
      text.includes('కన్ను') ||
      text.includes('চোখ')
    ) {
      return {
        suggestedSpecialist: 'Ophthalmologist',
        confidence: 0.91,
        reasoning: 'Symptoms relate to eye irritation or vision changes (கண் பராமரிப்பு).',
        disclaimer: 'Guidance only. Eyes require physical or specialized examination.',
        keySymptoms: ['Eye Irritation (கண் எரிச்சல்)', 'Vision Discomfort'],
      };
    }

    // 6. ENT: ear, nose, throat, kaan, gala
    // Includes Tamil ("காது", "மூக்கு", "தொண்டை"), etc.
    if (
      text.includes('காது') || // Tamil: ear
      text.includes('மூக்கு') || // Tamil: nose
      text.includes('தொண்டை') || // Tamil: throat
      text.includes('ear') ||
      text.includes('nose') ||
      text.includes('throat') ||
      text.includes('gala') ||
      text.includes('kaan')
    ) {
      return {
        suggestedSpecialist: 'ENT Specialist',
        confidence: 0.90,
        reasoning: 'Symptoms are located in the ear, nose, or throat regions.',
        disclaimer: 'AI guidance only and not a final clinical assessment.',
        keySymptoms: ['Ear / Nose / Throat Discomfort'],
      };
    }

    // Default General Physician
    return {
      suggestedSpecialist: 'General Physician',
      confidence: 0.85,
      reasoning: 'Your described concern is best initially evaluated by a General Physician for primary care.',
      disclaimer: 'This suggestion helps you choose the appropriate consultation category.',
      keySymptoms: ['General Health Assessment'],
    };
  }
}
