"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { X, Upload, CheckCircle, FileIcon, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/utils";

interface FileWithPreview extends File {
  preview?: string;
  id: string;
  progress: number;
  status: "pending" | "uploading" | "complete" | "error";
  errorMessage?: string;
}

interface FileUploaderProps {
  onUploadComplete?: (files: File[]) => void;
  maxFiles?: number;
  acceptedFileTypes?: string[];
  maxSize?: number; // in bytes
}

export function FileUploader({
  onUploadComplete,
  maxFiles = 5,
  acceptedFileTypes,
  maxSize = 5242880,
}: FileUploaderProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
          id: Math.random().toString(36).substring(7),
          progress: 0,
          status: "pending" as const,
        })
      );

      setFiles((currentFiles) => {
        const totalFiles = [...currentFiles, ...newFiles];
        // Keep only the maximum allowed number of files
        return totalFiles.slice(0, maxFiles);
      });
    },
    [maxFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles,
    accept: acceptedFileTypes
      ? Object.fromEntries(acceptedFileTypes.map((type) => [type, []]))
      : undefined,
    maxSize,
  });

  const removeFile = (fileToRemove: FileWithPreview) => {
    setFiles(files.filter((file) => file.id !== fileToRemove.id));
    if (fileToRemove.preview) {
      URL.revokeObjectURL(fileToRemove.preview);
    }
  };

  const simulateFileUpload = async (file: FileWithPreview) => {
    try {
      // Start upload
      setFiles((currentFiles) =>
        currentFiles.map((f) =>
          f.id === file.id
            ? {
                ...f, // Spread existing file properties first
                status: "uploading" as const,
                progress: 0,
                name: f.name, // Explicitly keep these properties
                size: f.size,
                preview: f.preview,
              }
            : f
        )
      );

      // Simulate progress
      for (let i = 0; i <= 100; i += 2) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setFiles((currentFiles) =>
          currentFiles.map((f) =>
            f.id === file.id
              ? {
                  ...f, // Spread existing file properties first
                  status: "uploading" as const,
                  progress: i,
                  name: f.name, // Explicitly keep these properties
                  size: f.size,
                  preview: f.preview,
                }
              : f
          )
        );
      }

      // Ensure we hit 100%
      setFiles((currentFiles) =>
        currentFiles.map((f) =>
          f.id === file.id
            ? {
                ...f, // Spread existing file properties first
                status: "uploading" as const,
                progress: 100,
                name: f.name, // Explicitly keep these properties
                size: f.size,
                preview: f.preview,
              }
            : f
        )
      );

      // Small delay at 100% before marking as complete
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Complete upload
      setFiles((currentFiles) =>
        currentFiles.map((f) =>
          f.id === file.id
            ? {
                ...f, // Spread existing file properties first
                status: "complete" as const,
                progress: 100,
                name: f.name, // Explicitly keep these properties
                size: f.size,
                preview: f.preview,
              }
            : f
        )
      );
    } catch (error) {
      setFiles((currentFiles) =>
        currentFiles.map((f) =>
          f.id === file.id
            ? {
                ...f, // Spread existing file properties first
                status: "error" as const,
                errorMessage: "Upload failed",
                name: f.name, // Explicitly keep these properties
                size: f.size,
                preview: f.preview,
              }
            : f
        )
      );
      console.error("Error uploading file:", error);
    }
  };

  const handleUpload = async () => {
    if (!files.length) return;

    setIsUploading(true);
    const pendingFiles = files.filter((f) => f.status === "pending");

    try {
      // Upload files one at a time
      for (const file of pendingFiles) {
        await simulateFileUpload(file);
      }

      if (onUploadComplete) {
        onUploadComplete(files);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const getFileExtension = (filename: string | undefined) => {
    if (!filename) return "";
    const lastDotIndex = filename.lastIndexOf(".");
    return lastDotIndex === -1 ? "" : filename.slice(lastDotIndex + 1);
  };

  const getPendingFilesCount = () =>
    files.filter((f) => f.status === "pending").length;
  const getCompleteFilesCount = () =>
    files.filter((f) => f.status === "complete").length;

  // Add this helper function for formatting file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];

    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const size = parseFloat((bytes / Math.pow(k, i)).toFixed(1));

    return `${size} ${sizes[i]}`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed border-black/12 rounded-lg p-8 text-center cursor-pointer transition-colors bg-[#F7F9FB]",
          isDragActive ? "border-primary bg-primary/5" : "border-gray-300",
          files.length >= maxFiles && "pointer-events-none opacity-60"
        )}
      >
        <input {...getInputProps()} />
        <Upload className="w-6 h-6 mx-auto mb-4 text-gray-400" />
        {isDragActive ? (
          <p className="text-sm text-gray-600">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-sm text-gray-600">
              Drag & drop files here, or click to select files
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Maximum files: {maxFiles} • Maximum size per file:{" "}
              {maxSize / 1024 / 1024}MB
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Accepted file types:{" "}
              {acceptedFileTypes?.join(", ") || "All files"}
            </p>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-4">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-black/80 border border-gray-200 dark:border-gray-800 rounded-lg"
            >
              <div className="flex items-center space-x-3 flex-1">
                <FileIcon className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      {file.name || "Unnamed file"}
                    </p>
                    {file.status === "uploading" && (
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    )}
                    {file.status === "complete" && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {file.name && (
                      <>
                        <span className="uppercase">
                          {getFileExtension(file.name)}
                        </span>
                        {" • "}
                      </>
                    )}
                    <span>
                      {typeof file.size === "number"
                        ? formatFileSize(file.size)
                        : "Unknown size"}
                    </span>
                  </p>
                  {file.status === "uploading" && (
                    <Progress value={file.progress} className="w-full mt-2" />
                  )}
                </div>
              </div>
              {file.status === "pending" && (
                <button
                  onClick={() => removeFile(file)}
                  className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full ml-2"
                  disabled={isUploading}
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              )}
            </div>
          ))}

          {getPendingFilesCount() > 0 && (
            <Button
              onClick={handleUpload}
              className="w-full"
              disabled={isUploading || getPendingFilesCount() === 0}
            >
              {isUploading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Uploading...
                </span>
              ) : (
                `Upload ${getPendingFilesCount()} ${
                  getPendingFilesCount() === 1 ? "file" : "files"
                }`
              )}
            </Button>
          )}

          {getCompleteFilesCount() === files.length && files.length > 0 && (
            <div className="flex items-center justify-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">All files uploaded successfully!</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
