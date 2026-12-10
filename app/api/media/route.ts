import { MediaLocation } from "@/app/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { getUser } from "@/utils/authentication";
import { getMediaType, isValidFile, supabase } from "@/utils/fileHandling";
import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const formData = await request.formData();

		const file = formData.get("file");

		if (!isValidFile(file)) {
			return NextResponse.json(
				{
					message: "Invalid file",
				},
				{
					status: 400,
				},
			);
		}

        //generate a unique file name and assign it to the file object
        const uniqueFileName = randomUUID() + "-" + (file as File).name;

        await supabase.storage.from("media").upload(uniqueFileName, file as File , {
            contentType : (file as File).type,
            upsert : false
        })
        
        

        const media = await prisma.media.create({
            data : {
                url : uniqueFileName,
                location : MediaLocation.SUPABASE,
                type : getMediaType(file as File)
            }
        })

        return NextResponse.json(
            {
                message : "File uploaded successfully",
                media : media
            }
        )
	} catch (error) {
		if (error instanceof Error) {
			return NextResponse.json(
				{
					message: error.message,
				},
				{
					status: 400,
				},
			);
		}
	}
}
