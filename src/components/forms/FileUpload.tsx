import React, { useRef } from 'react';
import { FileUp, X } from 'lucide-react';

export const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.xlsx', '.jpg', '.jpeg', '.png'];
export const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'image/jpeg',
  'image/png',
]);
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface FileUploadProps {
  id: string;
  file: File | null;
  error?: string;
  onFileChange: (file: File | null, validationError?: string) => void;
}

export function validateAttachmentFile(file: File): string | undefined {
  const lowerName = file.name.toLowerCase();
  const hasValidExtension = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = file.type === '' || ALLOWED_MIME_TYPES.has(file.type);

  if (!hasValidExtension || !hasValidMime) {
    return 'Unsupported file type. Allowed formats: PDF, DOCX, XLSX, JPG, PNG.';
  }

  if (file.size === 0) {
    return 'The selected file is empty (0 bytes). Please upload a valid non-empty document.';
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'Attachment exceeds the 10 MB file size limit.';
  }

  return undefined;
}

export function FileUpload({ id, file, error, onFileChange }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    if (!selected) {
      onFileChange(null, undefined);
      return;
    }
    const validationError = validateAttachmentFile(selected);
    if (validationError) {
      if (inputRef.current) {
        inputRef.current.value = '';
      }
      onFileChange(null, validationError);
      return;
    }
    onFileChange(selected, undefined);
  };

  const clearFile = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onFileChange(null, undefined);
  };

  return (
    <div className="space-y-2">
      <div className="border border-dashed border-slate-300 bg-[#F3F6F9]/70 rounded-sm p-4">
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"
          onChange={handleSelect}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
          className="sr-only"
        />

        {!file ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <FileUp className="w-5 h-5 text-[#142A45] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#5B6875]">
                <p className="font-medium text-[#202B36]">
                  Attach specification, BOQ, or drawing (optional)
                </p>
                <p id={`${id}-hint`} className="mt-0.5 text-xs">
                  Accepted: PDF, DOCX, XLSX, JPG, PNG · Max 10 MB · Stored privately
                </p>
              </div>
            </div>
            <label
              htmlFor={id}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-semibold text-[#142A45] bg-white border border-slate-300 rounded-sm hover:border-[#142A45] cursor-pointer whitespace-nowrap shrink-0"
            >
              Choose File
            </label>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-sm px-3.5 py-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#142A45] truncate">{file.name}</p>
              <p className="text-xs text-[#5B6875] tabular-nums">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={clearFile}
              aria-label="Remove attached file"
              className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-sm text-[#5B6875] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
