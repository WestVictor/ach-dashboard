"use client"
import { userProfileRoute } from '@/utils/routeMap';
import { Types } from 'mongoose';
import { CldUploadWidget, CloudinaryUploadWidgetInfo } from 'next-cloudinary';
import { useEffect, useState } from 'react';

export default function ImageUpload({ id }: { id: string | Types.ObjectId}){
    const [ imageUrl, setImageUrl ] = useState<string>()

    useEffect(() => {
        const sendNewImageUrl = async() => {
            if (!imageUrl) return;

            try {
                const res = await fetch("/api/image-upload/new-image-url", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ imageUrl, id })
                })
                if (res.ok){
                    window.location.reload()
                }
            } catch (error) {
                console.log(error)
            }
        }
        sendNewImageUrl()
    }, [imageUrl])
    return(
        <CldUploadWidget 
            signatureEndpoint="/api/image-upload"
            options={{ sources: ['local'] }}
            onSuccess={(results, { widget }) => {
                if (results && typeof results.info === 'object' && 'secure_url' in results.info) {
                    setImageUrl((results.info as CloudinaryUploadWidgetInfo).secure_url);
                }
                widget.close()
            }}
        >
        {({ open }) => {
            return (
            <button onClick={() => open()} className='cursor-pointer hover:opacity-80'>
                Change Profile Picture
            </button>
            );
        }}
        </CldUploadWidget>
    )
}