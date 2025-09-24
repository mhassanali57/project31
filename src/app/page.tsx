"use client";

import React from "react";

export const SITE_CONFIG = {
  "siteKey": "airbnb",
  "title": "Airbnb",
  "variant": "media",
  "nav": [
    "Places to stay",
    "Experiences",
    "Online Experiences",
    "Host"
  ],
  "heroTitle": "Belong anywhere",
  "heroSubtitle": "Visual listings and discovery-first UI \u2014 Hassan's demo."
};

const Container: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-gray-50 dark:bg-[#071026] text-slate-900 dark:text-slate-100">
    <div className="max-w-7xl mx-auto px-6 py-8">{children}</div>
  </div>
);

const Header: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <header className="flex items-center justify-between py-4">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
        {config.title.charAt(0)}
      </div>
      <div className="font-semibold text-lg">{config.title} — Hassan</div>
    </div>

    <nav className="hidden md:flex items-center gap-6">
      {config.nav.map((n) => (
        <a key={n} className="text-sm hover:underline" href="#">{n}</a>
      ))}
      <button className="ml-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm">Sign in</button>
    </nav>

    <div className="md:hidden">
      <button className="px-3 py-2 border rounded-lg">Menu</button>
    </div>
  </header>
);

const Home: React.FC = () => {
  const config = SITE_CONFIG;
  return (
    <Container>
      <Header config={config} />

      <main className="mt-12">
        <section className="rounded-2xl bg-white dark:bg-[#071026] p-8 shadow-lg">
          <h1 className="text-4xl font-extrabold mb-4">{config.heroTitle}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">{config.heroSubtitle}</p>

          <div className="mt-6 flex gap-3">
            <button className="px-6 py-3 rounded-lg bg-indigo-600 text-white">Primary</button>
            <button className="px-6 py-3 rounded-lg border">Secondary</button>
          </div>

          <div className="mt-8 text-sm text-slate-500">Built for demonstration by Hassan.</div>
        </section>
      </main>
    </Container>
  );
};

export default Home;
