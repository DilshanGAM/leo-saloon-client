import { MediaType } from "@/app/generated/prisma/enums";
import { createClient } from "@supabase/supabase-js";

export function isValidFile(file: FormDataEntryValue | null): boolean {
    if (!file || !(file instanceof File)) {
        return false;
    }
    
    //check file size is less than 50MB
    if (file.size > 50 * 1024 * 1024) {
        return false;
    }

    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf";

    return isImage || isPdf;
}

export const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.SUPABASE_SECRET_KEY || "",
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    }
)

export function getMediaType(file: File):MediaType{
    if (file.type.startsWith("image/")) {
        return MediaType.IMAGE;
    } else if (file.type === "application/pdf") {
        return MediaType.PDF;
    } else if (file.type.startsWith("video/")) {
        return MediaType.VIDEO;
    }else {
        throw new Error("Unknown media type");
    }
}

export async function uploadFileToSupabase(file: File) {
    
}