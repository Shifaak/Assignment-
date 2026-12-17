"use client";

import { useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState, type ChangeEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { FieldMessage } from "@/components/ui/field-message";
import { errorMessage } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import { cropImage, getImageSize } from "@/lib/image";
import { onboardingApi } from "../api/onboarding.api";
import { AVATAR } from "../schemas/onboarding.schema";

const CropPhotoDialog = dynamic(
  () => import("./crop-photo-dialog").then((m) => m.CropPhotoDialog),
  {
    ssr: false,
  },
);

const UNSUPPORTED = "This file type isn't supported. Please use a PNG or JPG under 5MB.";
const TOO_LARGE = "This file is too large. Please use a PNG or JPG under 5MB.";

async function validate(file: File) {
  if (!(AVATAR.types as readonly string[]).includes(file.type)) return UNSUPPORTED;
  if (file.size > AVATAR.maxBytes) return TOO_LARGE;
  const { width, height } = await getImageSize(file).catch(() => ({ width: 0, height: 0 }));
  if (!width) return UNSUPPORTED;
  if (Math.min(width, height) < AVATAR.minSize) {
    return `Image should be at least ${AVATAR.minSize} × ${AVATAR.minSize}px.`;
  }
}

interface AvatarPickerProps {
  preview: string | null;
  onChange: (url: string) => void;
  warning?: string;
}

export function AvatarPicker({ preview, onChange, warning }: AvatarPickerProps) {
  const input = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string>();

  const closeCropper = () => {
    if (source) URL.revokeObjectURL(source);
    setSource(null);
    upload.reset();
  };

  const upload = useMutation({
    mutationFn: async (area: Parameters<typeof cropImage>[1]) => {
      const blob = await cropImage(source!, area);
      await onboardingApi.uploadAvatar(blob);
      return URL.createObjectURL(blob);
    },
    onSuccess: (url) => {
      if (preview) URL.revokeObjectURL(preview);
      onChange(url);
      closeCropper();
    },
  });

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const problem = await validate(file);
    setFileError(problem);
    if (!problem) setSource(URL.createObjectURL(file));
  };

  const message = fileError ?? warning;

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => input.current?.click()}
        aria-label={preview ? "Replace profile photo" : "Upload profile photo"}
        className={cn(
          "relative rounded-full transition-transform duration-150 hover:scale-[1.03]",
          message && "ring-danger ring-2 ring-offset-2",
        )}
      >
        <Avatar src={preview} className="size-24" />
        {!preview && (
          <span className="border-surface bg-action text-content-inverse absolute right-0 bottom-0 grid size-6 place-items-center rounded-full border-2">
            <Plus className="size-3.5" aria-hidden />
          </span>
        )}
      </button>
      {preview && (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="text-caption text-content-secondary hover:text-content underline underline-offset-2"
        >
          Replace Photo
        </button>
      )}
      <input
        ref={input}
        type="file"
        accept={AVATAR.types.join(",")}
        onChange={onFile}
        className="sr-only"
        tabIndex={-1}
      />
      <FieldMessage error={message} />
      <CropPhotoDialog
        src={source}
        saving={upload.isPending}
        error={upload.isError ? (errorMessage(upload.error) ?? "Upload failed") : undefined}
        onCancel={closeCropper}
        onSave={upload.mutate}
      />
    </div>
  );
}
