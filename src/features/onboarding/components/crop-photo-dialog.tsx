"use client";

import { ImageMinus, ImagePlus, TriangleAlert } from "lucide-react";
import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

interface CropPhotoDialogProps {
  src: string | null;
  saving: boolean;
  error?: string;
  onCancel: () => void;
  onSave: (area: Area) => void;
}

export function CropPhotoDialog({ src, saving, error, onCancel, onSave }: CropPhotoDialogProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const failed = !!error;

  return (
    <Dialog
      open={!!src}
      onOpenChange={(open) => !open && !saving && onCancel()}
      title={failed ? "Upload failed" : "Crop your photo"}
      description={
        failed ? error : "For best results, use a PNG or JPG image at least 300 × 300px."
      }
    >
      <div className="flex flex-col gap-5">
        <div className="bg-action relative h-72 overflow-hidden rounded-md">
          {failed ? (
            <div className="animate-fade-in bg-surface-muted text-small text-content absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="bg-surface grid size-10 place-items-center rounded-full">
                <TriangleAlert className="size-5" aria-hidden />
              </span>
              Upload failed
            </div>
          ) : (
            src && (
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setArea(pixels)}
              />
            )
          )}
        </div>
        {!failed && (
          <div className="text-content-tertiary flex items-center gap-3">
            <ImageMinus className="size-4" aria-hidden />
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              aria-label="Zoom"
              className="accent-action h-1 w-full"
            />
            <ImagePlus className="size-5" aria-hidden />
          </div>
        )}
        <div className="grid grid-cols-[1fr_2fr] gap-3">
          <Button variant="ghost" onClick={onCancel} disabled={saving}>
            Cancel
          </Button>
          <Button loading={saving} disabled={!area} onClick={() => area && onSave(area)}>
            {failed ? "Try Again" : "Save Photo"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
