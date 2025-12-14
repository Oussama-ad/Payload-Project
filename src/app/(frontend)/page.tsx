"use client"; // needed if you are in Next.js App Router

import { headers as getHeaders } from 'next/headers.js'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'
import { fileURLToPath } from 'url'
import { useState } from 'react';

import config from '@/payload.config'


export default  function HomePage() {
 const [email, setEmail] = useState('');
const [age, setAge] = useState(0);
const [name, setName] = useState('');
const [message, setMessage] = useState('');

const handlesubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const res = await fetch('/api/add-user',{
  method : "POST" , // the method of the http req 
  headers: {
    "Content-Type" : "application/json" // to tell the api that the data is in json format 
  } ,
    body: JSON.stringify({ email, age, name }),

    })
    const data = await res.json(); // we get the respinse from the api in json format
      setMessage(data.message);
  }
    catch(err : any ) {
          setMessage('Error: ' + err.message);
    }
  }


  return (
    <div className="home">
      <h1 className='text-red-900'>HEEEEEEEeeeeeeeeelooo</h1>
      <form onSubmit={handlesubmit}>
          <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={e => setAge(Number(e.target.value))}
      />
      <br />
      <button>Click me</button>
      </form>
    </div>
  )
}
