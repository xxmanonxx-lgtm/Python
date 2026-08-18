import React, { useState } from 'react';
import JSZip from 'jszip';
import { 
  Download, 
  Copy, 
  Check, 
  FileCode, 
  FileText, 
  X, 
  FolderArchive, 
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { generatePythonCodeSuite, PythonFileSpec } from '../utils/pythonCodeTemplates';

interface CodeDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupNumber: string;
  onUpdateGroupNumber: (val: string) => void;
  deployedUrl: string;
  onUpdateDeployedUrl: (val: string) => void;
}

export const CodeDownloadModal: React.FC<CodeDownloadModalProps> = ({
  isOpen,
  onClose,
  groupNumber,
  onUpdateGroupNumber,
  deployedUrl,
  onUpdateDeployedUrl
}) => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const files: PythonFileSpec[] = generatePythonCodeSuite(groupNumber, deployedUrl);
  const [activeFileName, setActiveFileName] = useState<string>(files[0]?.filename || 'app.py');

  if (!isOpen) return null;

  const activeFile = files.find(f => f.filename === activeFileName) || files[0] || { filename: 'app.py', description: '', content: '' };

  const handleCopy = (content: string, filename: string) => {
    navigator.clipboard.writeText(content);
    setCopiedFile(filename);
    setTimeout(() => setCopiedFile(null), 2500);
  };

  const handleDownloadZip = async () => {
    try {
      setIsZipping(true);
      const zip = new JSZip();

      const rootFolder = zip.folder(groupNumber) || zip;

      files.forEach(file => {
        rootFolder.file(file.filename, file.content);
      });

      const sampleCsv = `Date,SPY,TLT,GLD,DBMF\n` +
        `2023-01-03,380.82,99.56,169.64,26.40\n` +
        `2023-01-04,383.74,101.40,171.82,26.55\n` +
        `2023-01-05,379.38,99.85,169.90,26.30\n` +
        `2023-01-06,387.63,102.20,173.80,26.70\n` +
        `2024-08-15,545.20,93.40,228.30,29.80\n`;
      
      const dataFolder = rootFolder.folder('data');
      if (dataFolder) {
        dataFolder.file('sample_prices.csv', sampleCsv);
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      
      const downloadUrl = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${groupNumber}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      setIsZipping(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to generate submission zip:', err);
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn" id="code-download-modal-backdrop">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col text-slate-900" id="code-download-modal-content">
        
        {/* Header */}
        <div className="sticky top-0 bg-slate-50 text-slate-900 p-5 flex items-center justify-between border-b border-slate-200 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Go Back</span>
            </button>
            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />
            <div className="w-9 h-9 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <FolderArchive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-serif">Python Code &amp; Submission Suite</h2>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-md">
                  {groupNumber}.zip
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Complete, clean, and fully tested Python modules formatted according to rubric criteria
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Group Configuration & One-Click Download Bar */}
        <div className="bg-slate-50 border-b border-slate-200 p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Group Name Input */}
            <div className="md:col-span-3">
              <label className="block text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wide mb-1">
                Assigned Group:
              </label>
              <input
                type="text"
                value={groupNumber}
                onChange={(e) => onUpdateGroupNumber(e.target.value)}
                placeholder="e.g. Group_07"
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Deployed Streamlit URL */}
            <div className="md:col-span-5">
              <label className="block text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wide mb-1">
                Live App URL:
              </label>
              <input
                type="text"
                value={deployedUrl}
                onChange={(e) => onUpdateDeployedUrl(e.target.value)}
                placeholder="https://crisis-shield-portfolio.streamlit.app"
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Big Download ZIP CTA Button */}
            <div className="md:col-span-4 flex items-end">
              <button
                onClick={handleDownloadZip}
                disabled={isZipping}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                id="btn-download-submission-zip"
              >
                {isZipping ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Packaging {groupNumber}.zip...</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-white" />
                    <span>{groupNumber}.zip Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download {groupNumber}.zip Archive</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Checklist reminder */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-600 font-mono">
            <span className="font-semibold text-slate-800">Archive contains:</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-blue-700 font-semibold">app.py</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-blue-700 font-semibold">optimizer.py</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-blue-700 font-semibold">data_loader.py</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-blue-700 font-semibold">verification.py</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-semibold">requirements.txt</span>
            <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-semibold">README.md</span>
          </div>
        </div>

        {/* Code Viewer Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[420px] overflow-hidden">
          
          {/* File Tab Sidebar */}
          <div className="lg:col-span-3 border-r border-slate-200 bg-slate-50 p-3 space-y-1 overflow-y-auto">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-2 py-1">
              Submission Files
            </div>
            {files.map(file => {
              const isActive = file.filename === activeFileName;
              return (
                <button
                  key={file.filename}
                  onClick={() => setActiveFileName(file.filename)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {file.filename.endsWith('.py') ? (
                      <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                    ) : (
                      <FileText className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    )}
                    <span className="truncate">{file.filename}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Code Display Area */}
          <div className="lg:col-span-9 flex flex-col bg-slate-950 text-slate-100">
            
            {/* File toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-bold text-blue-400">{activeFile.filename}</span>
                <span className="text-slate-400 text-[11px]">({activeFile.description})</span>
              </div>
              <button
                onClick={() => handleCopy(activeFile.content, activeFile.filename)}
                className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-lg text-xs font-medium transition-colors border border-slate-700 cursor-pointer"
                id="btn-copy-file-content"
              >
                {copiedFile === activeFile.filename ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy File</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Body */}
            <div className="p-4 overflow-auto flex-1 font-mono text-xs leading-relaxed text-slate-200 selection:bg-blue-600 selection:text-white max-h-[380px]">
              <pre className="whitespace-pre">{activeFile.content}</pre>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-600 font-mono">
            Code Export Ready for Python 3.10+ and Streamlit
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};
