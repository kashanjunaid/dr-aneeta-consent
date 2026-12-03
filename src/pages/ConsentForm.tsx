
import React, { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export const studyTitle =
  'Immunohistochemical Expression of p53 in Head and Neck Squamous Cell Carcinoma: A Comparative Analysis between Addicted and Non-Addicted Patients with Identification of High-Risk Populations and Predominant Addictive Agents';

export const sections = [
  {
    title: '1. PURPOSE OF THIS RESEARCH STUDY',
    text: `You are being asked to participate in a research study designed to understand how the use of addictive substances (such as tobacco, gutka, paan, chaalia, and alcohol) affects a specific gene called p53 in patients with head and neck cancer. The p53 gene normally helps protect the body from cancer, but when it is changed (mutated), it can be detected in cancer tissue using a laboratory test called immunohistochemistry (IHC). This study will compare the p53 test results between patients who have a history of using addictive substances and those who do not. The study also aims to identify which addictive substances are most commonly linked to these p53 changes and which groups of people are at the highest risk. The information gained may help doctors and policymakers develop better ways to prevent, detect early, and treat head and neck cancer in Pakistan.`
  },
  {
    title: '2. PROCEDURES',
    text: `If you agree to take part in this study, the following will happen:

• Review of your medical records: The research team will collect information from your medical file, including your age, gender, occupation, socioeconomic status, details about your tumor (its location, grade, and stage), and details of your addiction history (if any), such as the type of substance used, duration, frequency, and quantity.

• Tissue sample analysis: A small piece of the tumor tissue that was already removed from you for your diagnosis (stored as a formalin-fixed paraffin-embedded block) will be used for this study. We will perform a p53 immunohistochemistry (IHC) test on this stored tissue. This test helps us see whether the p53 protein is present in the cancer cells. This is not an experimental treatment — it is a standard laboratory test performed on tissue that has already been collected.

• Duration of participation: Your participation in this study is a one-time event. It will involve only the review of your records and the laboratory analysis of your stored tissue. There will be no additional hospital visits, biopsies, blood tests, or follow-up appointments required for the study. The overall study will run for approximately 12 months, but your active involvement will be limited to the time of consent and record review.

• Monitoring: No additional monitoring is required for this study, as no new procedures or treatments are being given.`
  },
  {
    title: '3. POSSIBLE RISKS OR DISCOMFORT',
    text: `This study involves minimal risk. There are no physical risks to you because no new procedures, medicines, or treatments will be given. The main possible risk is a potential loss of privacy or confidentiality of your personal and medical information. We will take strict steps to protect your information, as described in Section 8 below. There are no special risks to women of childbearing age, and the study does not involve any risk to a developing fetus, as no new treatments or procedures are involved. If any new information becomes available during the study that may affect your willingness to continue participating, it will be communicated to you.`
  },
  {
    title: '4. POSSIBLE BENEFITS',
    text: `There may be no direct benefit to you from taking part in this study. You will not receive any new treatment or diagnosis as a result of participating. However, the information we get from this study may help us understand how different addictive substances affect the development of head and neck cancer. This may help in creating better awareness, screening programs, and treatments for high-risk populations in Pakistan in the future.`
  },
  {
    title: '5. FINANCIAL CONSIDERATIONS',
    text: `There is no financial compensation for participation in this research. There are no additional costs to you as a result of taking part in this study. The cost of the p53 IHC laboratory test will be covered by the research study, so you will not have to pay for it. You will not receive any payment for participating.`
  },
  {
    title: '6. AVAILABLE TREATMENT ALTERNATIVES',
    text: `This study does not involve any experimental treatment. Therefore, there are no alternative treatments to consider. Your standard medical care for head and neck cancer will continue as advised by your treating doctor, regardless of whether you participate in this study or not.`
  },
  {
    title: '7. AVAILABLE MEDICAL TREATMENT FOR ADVERSE EXPERIENCES',
    text: `This study involves minimal risk. Since no new procedures, medicines, or treatments are being given, no research-related injury is expected. However, if you believe you have been harmed in any way as a direct result of taking part in this research study, emergency medical care will be provided by the medical staff at Jinnah Postgraduate Medical Centre (JPMC), Karachi, or you will be transported to your personal doctor or medical center as needed.

The cost of such treatment will be borne by [the study budget / the hospital / as per institutional policy — TO BE CONFIRMED WITH IRB].

You may also contact the Principal Investigator at the number provided in Section 11.`
  },
  {
    title: '8. CONFIDENTIALITY',
    text: `Your identity in this study will be treated as confidential. The results of the study, including laboratory or any other data, may be published for scientific purposes but will not give your name or include any identifiable references to you.

• Your name and other identifying information will be removed and replaced with a unique identification number (code).

• All data will be stored on password-protected computers accessible only to the research team. Any hard copies will be kept in a locked cabinet in a secure office.

• However, any records or data obtained as a result of your participation in this study may be inspected by the sponsor or by JSMU IRB members, or by regulatory authorities, where relevant.`
  },
  {
    title: '9. RIGHTS TO PARTICIPATE, SAY NO, OR WITHDRAW',
    text: `1. Participation in this research project is completely voluntary.

2. You have the right to say no.

3. You may change your mind at any time and can withdraw from the study without giving any reason.

4. Your decision will not affect the standard of care you receive at this hospital in any way, and you will not lose any benefits to which you are otherwise entitled.`
  },
  {
    title: '10. TERMINATION OF RESEARCH STUDY',
    text: `You are free to choose whether or not to participate or to withdraw from this study at any time. There will be no penalty or loss of benefits to which you are otherwise entitled if you choose not to participate.

• Consequences of withdrawal: If you decide to discontinue your participation, the data and tissue sample already collected may still be used for analysis unless you request otherwise. No further data will be collected from you.

• How to withdraw: Please notify the Principal Investigator, [NAME — TO BE CONFIRMED], at [PHONE NUMBER — TO BE CONFIRMED], of your decision, or inform the study staff, so that your participation can be orderly terminated.

• Termination by the investigator: Your participation in the study may be terminated by the investigator without your consent if, for example, it is discovered that you do not meet the study eligibility criteria, or if the study is stopped for administrative or safety reasons.

• Termination of the study: It may be necessary for the sponsor or investigator to terminate the study without prior notice to, or consent of, the participants in the event of loss of funding, institutional decision, or other unforeseen circumstances. You will be informed of any significant new findings developed during the course of this study that may relate to or influence your willingness to continue participation.`
  },
  {
    title: '11. AVAILABLE SOURCES OF INFORMATION',
    text: `a. Any further questions you have about this study will be answered by the Principal Investigator:

Name: Dr. Anita Vallacha
Phone Number: 0336-8025062

b. Any questions you may have about your rights as a research subject will be answered by:

Name: [IRB Chairperson / IRB Office]
Phone Number: 99205185-1087/1088
Email: irb@jsmu.edu.pk`
  },
  {
    title: '12. AUTHORIZATION',
    text: `I have read and understand this consent form, and I volunteer to participate in this research study. I understand that I will receive a copy of this form. I voluntarily choose to participate, but I understand that my consent does not take away any legal rights in the case of negligence or other legal fault of anyone who is involved in this study.

I agree to take part in this study.`
  }
];

type SignatureFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  font: string;
  onFontChange: (font: string) => void;
  placeholder: string;
};

function SignatureField({
  label,
  value,
  onChange,
  font,
  onFontChange,
  placeholder
}: SignatureFieldProps) {
  return (
    <div className="border rounded-lg bg-white p-5 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              {label} *
            </label>
            <input
              type="text"
              required
              value={value}
              onChange={e => onChange(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
              placeholder={placeholder}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 bg-slate-50 border rounded-lg p-3">
            <label className="text-sm font-medium">Select Font:</label>
            <select
              value={font}
              onChange={e => onFontChange(e.target.value)}
              className="flex-1 min-w-32 px-3 py-2 border rounded-lg bg-white"
            >
              <option value="Caveat">Caveat</option>
              <option value="Dancing Script">Dancing Script</option>
              <option value="Pacifico">Pacifico</option>
            </select>
          </div>
        </div>
        <div className="min-h-32 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 p-4">
          <span
            className="text-3xl text-slate-900 text-center break-words"
            style={{ fontFamily: font, fontWeight: 500 }}
          >
            {value || 'Signature Preview'}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ConsentForm() {
  const [participantName, setParticipantName] = useState('');
  const [date, setDate] = useState('');
  const [signatureText, setSignatureText] = useState('');
  const [participantSignatureFont, setParticipantSignatureFont] = useState('Caveat');
  const [participantSignatureDate, setParticipantSignatureDate] = useState('');
  const [piSignature, setPiSignature] = useState('');
  const [piSignatureFont, setPiSignatureFont] = useState('Caveat');
  const [piDate, setPiDate] = useState('');
  const [consentObtainerSignature, setConsentObtainerSignature] = useState('');
  const [consentObtainerDate, setConsentObtainerDate] = useState('');
  const [consentObtainerFont, setConsentObtainerFont] = useState('Caveat');
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load signature fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Dancing+Script:wght@400;500;600;700&family=Pacifico&display=swap';
    link.rel = 'stylesheet';

    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreed) {
      alert('Please confirm that you agree to the consent form.');
      return;
    }

    // Open new tab immediately to avoid popup blocking
    const googleFormTab = window.open('about:blank', '_blank');

    try {
      setIsSubmitting(true);

      const collRef = collection(db, 'consents');
      const snapshot = await getDocs(collRef);

      const p53Docs = snapshot.docs.filter(
        item => item.data().studyId === 'p53'
      );

      const participantCode =
        `P53-${String(p53Docs.length + 1).padStart(3, '0')}`;

      await addDoc(collRef, {
        studyId: 'p53',
        studyTitle,
        participantCode,
        participantName: participantName.trim(),
        date,
        signature: signatureText.trim(),
        participantSignatureFont,
        participantSignatureDate,
        piSignature: piSignature.trim(),
        piSignatureFont,
        piDate,
        consentObtainerSignature: consentObtainerSignature.trim(),
        consentObtainerDate,
        consentObtainerFont,
        agreed: true,
        consentVersion: 'p53-consent-v1',
        createdAt: serverTimestamp()
      });

      const googleFormUrl =
        'https://docs.google.com/forms/d/e/1FAIpQLSf3UZm_J1SESxGGQzlpI15YwptoqX0G0aJBVWRZhKrib_cFqQ/viewform';

      if (googleFormTab) {
        googleFormTab.location.href = googleFormUrl;
      }

      // Reset all authorization fields
      setParticipantName('');
      setDate('');
      setSignatureText('');
      setParticipantSignatureFont('Caveat');
      setParticipantSignatureDate('');
      setPiSignature('');
      setPiSignatureFont('Caveat');
      setPiDate('');
      setConsentObtainerSignature('');
      setConsentObtainerDate('');
      setConsentObtainerFont('Caveat');
      setAgreed(false);

      alert(
        `Your consent form has been submitted successfully. Participant ID: ${participantCode}`
      );

    } catch (error) {
      console.error('Error saving consent:', error);

      if (googleFormTab) {
        googleFormTab.close();
      }

      alert('There was an error saving your consent form. Please try again.');

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-4 mb-16 px-3">
      <div className="bg-white p-6 sm:p-10 rounded-xl shadow-md border border-slate-200">

        <div className="text-center border-b pb-6 mb-8">
          <h2 className="text-xl font-bold text-slate-900">
            Jinnah Postgraduate Medical Centre (JPMC)
          </h2>
          <p className="text-slate-600">
            Rafiqui Shaheed Road, Karachi
          </p>
          <p className="text-blue-700">
            jpmc.edu.pk
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold mt-6">
            INFORMED CONSENT FORM
          </h1>
          <p className="text-sm text-slate-700 mt-4 font-semibold">
            {studyTitle}
          </p>
        </div>

        <section className="bg-slate-50 border rounded-lg p-5 mb-8">
          <h3 className="text-lg font-bold mb-4">
            Project Information
          </h3>

          <div className="space-y-3 text-sm">
            <p><strong>Principal Investigator:</strong> Dr. Anita Vallacha</p>
            <p><strong>Organization:</strong> Jinnah Postgraduate Medical Centre (JPMC), Karachi</p>
            <p><strong>Location:</strong> Department of Oncology, JPMC, Karachi</p>
            <p><strong>Phone:</strong> 0336-8025062</p>
            <hr />
            <p><strong>Other Investigator:</strong> Prof. Dr. Ghulam Haider</p>
            <p><strong>Organization:</strong> Jinnah Postgraduate Medical Centre (JPMC), Karachi</p>
            <p><strong>Location:</strong> Department of Oncology, JPMC, Karachi</p>
            <p><strong>Phone:</strong> 0300-2307257</p>
          </div>
        </section>

        <div className="space-y-8 text-slate-700">
          {sections.map((section, index) => (
            <section key={index}>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {section.title}
              </h3>
              <p className="whitespace-pre-line leading-7 text-sm sm:text-base">
                {section.text}
              </p>
            </section>
          ))}
        </div>

        <hr className="my-8" />

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-slate-50 p-6 rounded-xl border"
        >
          <h3 className="text-xl font-bold text-slate-900">
            Participant Authorization
          </h3>

          <p className="text-sm text-slate-600">
            Please enter the required details below.
          </p>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Name of Participant (Printed or Typed) *
            </label>
            <input
              type="text"
              required
              value={participantName}
              onChange={e => setParticipantName(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
              placeholder="Enter participant full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Date *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
            />
          </div>

          <SignatureField
            label="Signature of Participant"
            value={signatureText}
            onChange={setSignatureText}
            font={participantSignatureFont}
            onFontChange={setParticipantSignatureFont}
            placeholder="Participant signature / typed name"
          />

          <div>
            <label className="block text-sm font-semibold mb-2">
              Date *
            </label>
            <input
              type="date"
              required
              value={participantSignatureDate}
              onChange={e => setParticipantSignatureDate(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
            />
          </div>

          <hr />

          <h4 className="font-bold text-slate-800">
            Principal Investigator
          </h4>

          <SignatureField
            label="Signature of Principal Investigator"
            value={piSignature}
            onChange={setPiSignature}
            font={piSignatureFont}
            onFontChange={setPiSignatureFont}
            placeholder="Principal Investigator signature"
          />

          <div>
            <label className="block text-sm font-semibold mb-2">
              Date *
            </label>
            <input
              type="date"
              required
              value={piDate}
              onChange={e => setPiDate(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
            />
          </div>

          <hr />

          <h4 className="font-bold text-slate-800">
            Person Obtaining Consent
          </h4>

          <SignatureField
            label="Signature of Person Obtaining Consent"
            value={consentObtainerSignature}
            onChange={setConsentObtainerSignature}
            font={consentObtainerFont}
            onFontChange={setConsentObtainerFont}
            placeholder="Enter signature"
          />

          <div>
            <label className="block text-sm font-semibold mb-2">
              Date *
            </label>
            <input
              type="date"
              required
              value={consentObtainerDate}
              onChange={e => setConsentObtainerDate(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg bg-white"
            />
          </div>

          <p className="text-xs text-slate-500">
            Typed names are not verified handwritten signatures.
            Confirm the electronic signature process with the IRB.
          </p>

          <label className="flex items-start gap-3 p-4 bg-white border rounded-lg cursor-pointer">
            <input
              type="checkbox"
              required
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              className="mt-1 w-5 h-5"
            />
            <span className="text-sm leading-6">
              I have read and understood this informed consent form.
              I voluntarily agree to participate in this research study.
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-6 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting Consent...' : 'Submit Consent Form'}
          </button>
        </form>
      </div>
    </div>
  );
}
