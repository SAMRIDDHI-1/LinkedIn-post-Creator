import React, { useState } from 'react';
import { PostGenerator } from './components/PostGenerator';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <PostGenerator />
      </main>
      <Footer />
    </div>
  );
}

export default App;