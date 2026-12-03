
import React, { useState, useEffect } from 'react';
import {
  collection,
  query,
  orderBy,
  getDocs,
  doc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { jsPDF } from 'jspdf';
import { studyTitle, sections } from './ConsentForm';

interface ConsentRecord {
  id: string;
  studyId?: string;
  studyTitle?: string;
  participantCode?: string;
  participantName?: string;
  date?: string;
  signature?: string;
  participantSignatureFont?: string;
  participantSignatureDate?: string;
  piSignature?: string;
  piSignatureFont?: string;
  piDate?: string;
  consentObtainerSignature?: string;
  consentObtainerDate?: string;
  consentObtainerFont?: string;
  agreed?: boolean;
  createdAt?: any;
}

export function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('adminAuth') === 'true'
  );
  const [password, setPassword] = useState('');
  const [consents, setConsents] = useState<ConsentRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<ConsentRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchConsents = async () => {
    setIsLoading(true);

    try {
      const q = query(
        collection(db, 'consents'),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);

      const records: ConsentRecord[] = snapshot.docs
        .map(item => ({
          id: item.id,
          ...item.data()
        } as ConsentRecord))
        .filter(record => record.studyId === 'p53');

      setConsents(records);
    } catch (error) {
      console.error('Firebase records error:', error);
      alert('Records load nahi ho sake. Firebase connection aur permissions check karein.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchConsents();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === 'ctumhrf') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      setPassword('');
    } else {
      alert('Incorrect password');
    }
  };

  const filteredConsents = consents.filter(record =>
    (record.participantName || '')
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
    (record.participantCode || '')
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const confirmDelete = async () => {
    if (!deleteConfirmId) return;

    setIsDeleting(true);

    try {
      await deleteDoc(doc(db, 'consents', deleteConfirmId));

      setConsents(previous =>
        previous.filter(record => record.id !== deleteConfirmId)
      );

      if (selectedRecord?.id === deleteConfirmId) {
        setSelectedRecord(null);
      }

      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Delete error:', error);
      alert('Record delete nahi ho saka.');
    } finally {
      setIsDeleting(false);
    }
  };

  const downloadCompletePDF = async (record: ConsentRecord) => {
    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 18;
      const contentWidth = pageWidth - margin * 2;
      const bottomLimit = pageHeight - 20;

      let y = 18;

      const addPageIfNeeded = (neededHeight: number) => {
        if (y + neededHeight > bottomLimit) {
          pdf.addPage();
          y = 20;
        }
      };

      const addHeading = (text: string, size = 12) => {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(size);

        const lines = pdf.splitTextToSize(text, contentWidth);
        const height = lines.length * 6 + 3;

        addPageIfNeeded(height);

        pdf.text(lines, margin, y);
        y += height;
      };

      const addParagraph = (text: string, size = 10) => {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(size);

        const lines = pdf.splitTextToSize(text, contentWidth);
        const lineHeight = 5.2;

        for (const line of lines) {
          addPageIfNeeded(lineHeight);
          pdf.text(line, margin, y);
          y += lineHeight;
        }

        y += 3;
      };

      const addField = (label: string, value?: string | boolean) => {
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'bold');

        const labelText = `${label}:`;
        const labelWidth = pdf.getTextWidth(labelText);

        pdf.text(labelText, margin, y);

        pdf.setFont('helvetica', 'normal');

        const actualValue =
          value === true ? 'Yes' :
          value === false ? 'No' :
          value || 'Not provided';

        const availableWidth = contentWidth - labelWidth - 3;
        const lines = pdf.splitTextToSize(String(actualValue), availableWidth);

        if (lines.length === 1) {
          pdf.text(lines[0], margin + labelWidth + 3, y);
          y += 7;
        } else {
          y += 5;
          for (const line of lines) {
            addPageIfNeeded(5);
            pdf.text(line, margin + 3, y);
            y += 5;
          }
          y += 2;
        }
      };

      const addSignatureImage = async (
        label: string,
        value: string | undefined,
        fontFamily: string | undefined
      ) => {
        const signature = value?.trim() || 'Not provided';
        const allowedFonts = ['Caveat', 'Dancing Script', 'Pacifico'];
        const selectedFont = allowedFonts.includes(fontFamily || '')
          ? fontFamily!
          : 'Caveat';

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10);
        const labelLines = pdf.splitTextToSize(`${label}:`, contentWidth);
        addPageIfNeeded(labelLines.length * 5 + 20);
        pdf.text(labelLines, margin, y);
        y += labelLines.length * 5 + 2;

        if (signature === 'Not provided') {
          addField('Signature', signature);
          addField('Selected Signature Font', selectedFont);
          return;
        }

        try {
          const fontLinkId = 'signature-google-fonts';
          if (!document.getElementById(fontLinkId)) {
            const link = document.createElement('link');
            link.id = fontLinkId;
            link.rel = 'stylesheet';
            link.href =
              'https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Dancing+Script:wght@400;500;600;700&family=Pacifico&display=swap';
            document.head.appendChild(link);
          }

          await document.fonts.load(`48px "${selectedFont}"`);

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          if (!context) {
            addField('Signature', signature);
            addField('Selected Signature Font', selectedFont);
            return;
          }

          context.font = `48px "${selectedFont}"`;
          const metrics = context.measureText(signature);
          canvas.width = Math.max(180, Math.ceil(metrics.width + 30));
          canvas.height = 90;

          context.font = `48px "${selectedFont}"`;
          context.fillStyle = '#000000';
          context.textBaseline = 'middle';
          context.fillText(signature, 10, 45);

          const imageData = canvas.toDataURL('image/png');
          const desiredHeight = 16;
          const imageWidth = Math.min(
            contentWidth,
            (canvas.width / canvas.height) * desiredHeight
          );
          const imageHeight = (canvas.height / canvas.width) * imageWidth;

          addPageIfNeeded(imageHeight + 10);
          pdf.addImage(
            imageData,
            'PNG',
            margin,
            y,
            imageWidth,
            imageHeight
          );
          y += imageHeight + 4;
          addField('Selected Signature Font', selectedFont);
        } catch (fontError) {
          console.warn(`Could not render ${selectedFont} signature font:`, fontError);
          addField('Signature', signature);
          addField('Selected Signature Font', selectedFont);
        }
      };

      // JPMC heading
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(15);
      pdf.text('Jinnah Postgraduate Medical Centre (JPMC)', pageWidth / 2, y, {
        align: 'center'
      });
      y += 7;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text('Rafiqui Shaheed Road, Karachi', pageWidth / 2, y, {
        align: 'center'
      });
      y += 5;

      pdf.text('jpmc.edu.pk', pageWidth / 2, y, {
        align: 'center'
      });
      y += 9;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.text('INFORMED CONSENT FORM', pageWidth / 2, y, {
        align: 'center'
      });
      y += 10;

      addParagraph(studyTitle, 10);

      // Project information
      addHeading('PROJECT INFORMATION', 13);
      addField('Principal Investigator', 'Dr. Anita Vallacha');
      addField('Organization', 'Jinnah Postgraduate Medical Centre (JPMC), Karachi');
      addField('Location', 'Department of Oncology, JPMC, Karachi');
      addField('Phone', '0336-8025062');

      y += 2;
      addField('Other Investigator', 'Prof. Dr. Ghulam Haider');
      addField('Organization', 'Jinnah Postgraduate Medical Centre (JPMC), Karachi');
      addField('Location', 'Department of Oncology, JPMC, Karachi');
      addField('Phone', '0300-2307257');

      y += 5;

      // All 12 original consent sections
      sections.forEach(section => {
        addHeading(section.title, 11);
        addParagraph(section.text, 9.5);
      });

      // Participant authorization
      addHeading('PARTICIPANT AUTHORIZATION', 13);

      addParagraph(
        'I have read and understand this consent form, and I volunteer to participate in this research study. I understand that I will receive a copy of this form. I voluntarily choose to participate, but I understand that my consent does not take away any legal rights in the case of negligence or other legal fault of anyone who is involved in this study.',
        9.5
      );

      addParagraph('I agree to take part in this study.', 9.5);

      addHeading('PARTICIPANT INFORMATION', 11);
      addField('Participant ID', record.participantCode);
      addField('Name of Participant', record.participantName);
      addField('Date', record.date);
      await addSignatureImage(
        'Signature of Participant',
        record.signature,
        record.participantSignatureFont
      );
      addField('Participant Signature Date', record.participantSignatureDate);

      y += 3;
      addHeading('PRINCIPAL INVESTIGATOR', 11);
      await addSignatureImage(
        'Signature of Principal Investigator',
        record.piSignature,
        record.piSignatureFont
      );
      addField('Date', record.piDate);

      y += 3;
      addHeading('PERSON OBTAINING CONSENT', 11);
      await addSignatureImage(
        'Signature of Person Obtaining Consent',
        record.consentObtainerSignature,
        record.consentObtainerFont
      );
      addField('Date', record.consentObtainerDate);

      y += 3;
      addField('Participant Agreement Confirmed', record.agreed);

      // Page numbers on all pages
      const totalPages = pdf.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);

        pdf.text(
          `Participant ID: ${record.participantCode || 'N/A'}`,
          margin,
          pageHeight - 10
        );

        pdf.text(
          `Page ${page} of ${totalPages}`,
          pageWidth - margin,
          pageHeight - 10,
          { align: 'right' }
        );
      }

      const safeName = (record.participantCode || 'Participant')
        .replace(/[^a-zA-Z0-9-_]/g, '_');

      pdf.save(`JPMC_p53_Consent_${safeName}.pdf`);

    } catch (error) {
      console.error('PDF download error:', error);
      alert('PDF generate nahi ho saka. Please try again.');
    }
  };

  const DetailRow = ({
    label,
    value
  }: {
    label: string;
    value?: string | boolean;
  }) => (
    <div className="py-3 border-b border-slate-100">
      <p className="text-xs font-semibold text-slate-500 mb-1">
        {label}
      </p>
      <p className="text-sm text-slate-800 font-medium break-words">
        {value === true ? 'Yes' : value === false ? 'No' : value || '—'}
      </p>
    </div>
  );

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-xl shadow-md border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Admin Access
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Enter your passcode to view consent records.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter admin passcode"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Secure Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-slate-200 mt-4 max-w-6xl mx-auto">

      <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b">
        <div>
          <p className="text-xs font-semibold text-blue-700 mb-2">
            JPMC ONCOLOGY RESEARCH
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
            p53 Research Dashboard
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage participant consent records.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchConsents}
            className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold"
          >
            Refresh
          </button>

          <button
            onClick={() => {
              setIsAuthenticated(false);
              localStorage.removeItem('adminAuth');
            }}
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="my-6 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-800">
            Consent Records
          </h3>
          <p className="text-sm text-slate-500">
            Total records: {consents.length}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search by participant name or ID..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full sm:w-80 px-4 py-2 border border-slate-300 rounded-lg text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left bg-white">
          <thead>
            <tr className="bg-slate-50 border-b">
              <th className="p-4 text-sm font-semibold">Participant ID</th>
              <th className="p-4 text-sm font-semibold">Participant Name</th>
              <th className="p-4 text-sm font-semibold">Date Signed</th>
              <th className="p-4 text-sm font-semibold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-500">
                  Loading records...
                </td>
              </tr>
            ) : filteredConsents.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-500">
                  No consent records found.
                </td>
              </tr>
            ) : (
              filteredConsents.map(record => (
                <tr key={record.id}>
                  <td className="p-4 text-sm font-semibold">
                    {record.participantCode || '—'}
                  </td>
                  <td className="p-4 text-sm">
                    {record.participantName || '—'}
                  </td>
                  <td className="p-4 text-sm">
                    {record.date || '—'}
                  </td>
                  <td className="p-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-semibold mr-4"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => setDeleteConfirmId(record.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">

            <div className="flex justify-between items-start border-b pb-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700 mb-1">
                  JPMC ONCOLOGY RESEARCH
                </p>
                <h3 className="text-xl font-bold text-slate-900">
                  Participant Consent Details
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {selectedRecord.participantCode || 'No Participant ID'}
                </p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="text-slate-500 hover:text-slate-900 text-2xl"
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <h4 className="font-bold text-slate-800 mt-5">
              Participant Information
            </h4>
            <DetailRow label="Participant Name" value={selectedRecord.participantName} />
            <DetailRow label="Participant Date" value={selectedRecord.date} />
            <DetailRow label="Participant Signature" value={selectedRecord.signature} />
            <DetailRow label="Participant Signature Font" value={selectedRecord.participantSignatureFont || 'Caveat'} />
            <DetailRow label="Participant Signature Date" value={selectedRecord.participantSignatureDate} />

            <h4 className="font-bold text-slate-800 mt-6">
              Principal Investigator
            </h4>
            <DetailRow label="PI Signature" value={selectedRecord.piSignature} />
            <DetailRow label="PI Signature Font" value={selectedRecord.piSignatureFont || 'Caveat'} />
            <DetailRow label="PI Date" value={selectedRecord.piDate} />

            <h4 className="font-bold text-slate-800 mt-6">
              Person Obtaining Consent
            </h4>
            <DetailRow label="Consent Obtainer Signature" value={selectedRecord.consentObtainerSignature} />
            <DetailRow label="Consent Obtainer Font" value={selectedRecord.consentObtainerFont || 'Caveat'} />
            <DetailRow label="Consent Obtainer Date" value={selectedRecord.consentObtainerDate} />

            <h4 className="font-bold text-slate-800 mt-6">
              Consent Confirmation
            </h4>
            <DetailRow label="Participant Agreed" value={selectedRecord.agreed} />

            <div className="mt-6 flex flex-col sm:flex-row justify-between gap-3">
              <button
                onClick={() => downloadCompletePDF(selectedRecord)}
                className="px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
              >
                Download Complete PDF
              </button>

              <button
                onClick={() => setSelectedRecord(null)}
                className="px-5 py-3 bg-slate-100 text-slate-700 rounded-lg font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-3">
              Delete Record?
            </h3>

            <p className="text-sm text-slate-600 mb-6">
              Are you sure? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                disabled={isDeleting}
                className="px-4 py-2 bg-slate-100 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                {isDeleting ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
