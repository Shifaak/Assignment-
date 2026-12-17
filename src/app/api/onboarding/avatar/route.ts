import { AVATAR } from "@/features/onboarding/schemas/onboarding.schema";
import { HttpError, route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

const hasImageSignature = (bytes: Uint8Array) =>
  (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) ||
  (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff);

export const POST = route(
  { auth: true, limit: { max: 10, windowMs: 60_000 }, maxBytes: AVATAR.maxBytes + 1024 },
  async ({ req, userId }) => {
    const file = (await req.formData()).get("file");
    if (!(file instanceof File) || !(AVATAR.types as readonly string[]).includes(file.type)) {
      throw new HttpError(
        415,
        "invalid_file",
        "This file type isn't supported. Please use a PNG or JPG under 5MB.",
      );
    }
    if (file.size > AVATAR.maxBytes)
      throw new HttpError(
        413,
        "file_too_large",
        "This file is too large. Please use a PNG or JPG under 5MB.",
      );
    if (!hasImageSignature(new Uint8Array(await file.slice(0, 4).arrayBuffer()))) {
      throw new HttpError(415, "invalid_file", "That file isn't a valid image.");
    }
    userRepo.update(userId, { hasAvatar: true });
    return null;
  },
);
