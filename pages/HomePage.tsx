import React from 'react';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Pricing } from '../components/Pricing';
import { SEODiagnostic } from '../components/SEODiagnostic';
import { Blog } from '../components/Blog';
import { Contact } from '../components/Contact';
export const HomePage = () => <div className="bg-white"><Hero /><Services /><Pricing /><Blog /><SEODiagnostic /><Contact /></div>;
