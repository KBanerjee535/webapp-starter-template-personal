import React from 'react'
import { FaRegFilePdf } from 'react-icons/fa'
import { GoFileZip } from 'react-icons/go'
import { FaRegFileAlt } from "react-icons/fa";

export default function MediaMimeTypeComponent({mimeType}:{mimeType: any}) {
  return (
    <>
    {mimeType === 'application/pdf' && <FaRegFilePdf className='text-5xl' />}
    {mimeType === 'application/zip' && <GoFileZip className='text-5xl' />}
    {!mimeType.includes('image') && mimeType !== 'application/pdf' && mimeType !== 'application/zip' && <FaRegFileAlt className='text-5xl' />}
    </>
  )
}
