import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';
import type { BilingualText } from '../../data/defaultContent';
import type { Lang } from '../../data/avenoreData';
import { readImageAsDataUrl } from '../../utils/imageUpload';

export const SectionCard: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, action, children }) => (
  <div className="rounded-[24px] bg-white border border-[#430DFF]/12 p-5 sm:p-6 shadow-sm space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#430DFF]/10">
      <div>
        <h3 className="font-display text-lg font-bold text-[#140836]">{title}</h3>
        {subtitle && <p className="text-xs text-[#140836]/60 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
    {children}
  </div>
);

export const TextField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  dir?: 'ltr' | 'rtl';
  type?: string;
}> = ({ label, value, onChange, placeholder, dir, type = 'text' }) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-[#140836]/75">{label}</span>
    <input
      type={type}
      value={value}
      dir={dir}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 px-3.5 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836]"
    />
  </label>
);

export const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  dir?: 'ltr' | 'rtl';
  placeholder?: string;
}> = ({ label, value, onChange, rows = 3, dir, placeholder }) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-[#140836]/75">{label}</span>
    <textarea
      rows={rows}
      dir={dir}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3.5 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836] resize-y"
    />
  </label>
);

export const BilingualField: React.FC<{
  label: string;
  value: BilingualText;
  onChange: (next: BilingualText) => void;
  multiline?: boolean;
  rows?: number;
}> = ({ label, value, onChange, multiline = false, rows = 3 }) => (
  <div className="space-y-1.5">
    <span className="block text-xs font-bold text-[#430DFF]">{label}</span>
    <div className="grid md:grid-cols-2 gap-3">
      {multiline ? (
        <>
          <textarea
            rows={rows}
            dir="ltr"
            value={value.en}
            placeholder="English..."
            onChange={(e) => onChange({ ...value, en: e.target.value })}
            className="w-full p-3 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836] resize-y"
          />
          <textarea
            rows={rows}
            dir="rtl"
            value={value.ar}
            placeholder="العربية..."
            onChange={(e) => onChange({ ...value, ar: e.target.value })}
            className="w-full p-3 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836] resize-y"
          />
        </>
      ) : (
        <>
          <input
            type="text"
            dir="ltr"
            value={value.en}
            placeholder="English..."
            onChange={(e) => onChange({ ...value, en: e.target.value })}
            className="w-full h-10 px-3.5 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836]"
          />
          <input
            type="text"
            dir="rtl"
            value={value.ar}
            placeholder="العربية..."
            onChange={(e) => onChange({ ...value, ar: e.target.value })}
            className="w-full h-10 px-3.5 rounded-xl border border-[#430DFF]/15 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm text-[#140836]"
          />
        </>
      )}
    </div>
  </div>
);

export const ImageUploadField: React.FC<{
  label: string;
  value: string;
  onChange: (url: string) => void;
  lang: Lang;
  darkPreview?: boolean;
  defaultValue?: string;
  maxWidth?: number;
}> = ({ label, value, onChange, lang, darkPreview = false, defaultValue, maxWidth = 1400 }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const dataUrl = await readImageAsDataUrl(file, maxWidth, 0.82);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="rounded-2xl border border-[#430DFF]/12 bg-[#FBFAFF] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#140836]">{label}</span>
        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-[#430DFF] text-white text-xs font-semibold hover:brightness-110 cursor-pointer disabled:opacity-60"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>
              {uploading
                ? lang === 'ar'
                  ? 'جاري الرفع...'
                  : 'Uploading...'
                : lang === 'ar'
                  ? 'رفع صورة'
                  : 'Upload Image'}
            </span>
          </button>
          {defaultValue !== undefined && value !== defaultValue && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="px-3 h-8 rounded-full border border-[#430DFF]/20 text-xs font-semibold text-[#430DFF] hover:bg-[#430DFF]/8 cursor-pointer"
            >
              {lang === 'ar' ? 'الافتراضي' : 'Reset'}
            </button>
          )}
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
              title={lang === 'ar' ? 'إزالة الصورة' : 'Remove'}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-12 gap-3 items-center">
        <div
          className={`sm:col-span-4 h-24 rounded-xl border border-[#430DFF]/12 flex items-center justify-center overflow-hidden p-2 ${
            darkPreview ? 'bg-[#140542]' : 'bg-white'
          }`}
        >
          {value ? (
            <img src={value} alt={label} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="flex flex-col items-center gap-1 text-[#140836]/40 text-[11px]">
              <ImageIcon className="w-5 h-5" />
              <span>{lang === 'ar' ? 'لا توجد صورة' : 'No image'}</span>
            </div>
          )}
        </div>
        <div className="sm:col-span-8 space-y-1.5">
          <input
            type="text"
            dir="ltr"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith('data:')
                ? lang === 'ar'
                  ? 'تم رفع صورة محلية — الصق رابطاً جديداً للاستبدال'
                  : 'Local image uploaded — paste a URL to replace'
                : 'https://... or /brand/...'
            }
            className="w-full h-9 px-3 rounded-lg border border-[#430DFF]/15 bg-white text-xs text-[#140836] focus:border-[#430DFF] focus:outline-none"
          />
          <p className="text-[11px] text-[#140836]/55">
            {lang === 'ar'
              ? 'يمكنك رفع صورة من جهازك (يتم ضغطها تلقائياً) أو لصق رابط مباشر.'
              : 'Upload a local image (auto-compressed) or paste a direct image URL.'}
          </p>
          {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
        </div>
      </div>
    </div>
  );
};
