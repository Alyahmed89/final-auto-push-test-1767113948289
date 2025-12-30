
import React from 'react';

import { header } from '~/components/header';
import { hero } from '~/components/hero';



export default function homePage() {
  
  return (
    <>
      <div className="home-page">
        <h1>Home</h1>
      <header />
      <hero />
      </div>
    </>
  );
}

export function meta() {
  return [
    { title: 'Home' },
    { name: 'description', content: '' },
  ];
}
