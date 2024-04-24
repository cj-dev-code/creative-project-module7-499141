"use client"

// for the github gist feature
import dynamic from 'next/dynamic'
import react from 'react'
import { Gist } from 'gist-react';


const SGist = ({gId}) => {
    if (gId == null) gId="2223329"
    return (<Gist gistId={gId} />)
}

export default SGist;