/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { IntroScene } from './components/IntroScene';
import { GrillScene } from './components/GrillScene';
import { MenuScene } from './components/MenuScene';
import { FreshnessScene } from './components/FreshnessScene';
import { GalleryScene } from './components/GalleryScene';
import { RestaurantScene } from './components/RestaurantScene';
import { LocationFooter } from './components/LocationFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171615] text-[#F5F0E6]">
        <Navbar />
        <main>
          <HeroScene />
          <IntroScene />
          <GrillScene />
          <MenuScene />
          <FreshnessScene />
          <GalleryScene />
          <RestaurantScene />
        </main>
        <LocationFooter />
      </div>
    </MotionConfig>
  );
}
