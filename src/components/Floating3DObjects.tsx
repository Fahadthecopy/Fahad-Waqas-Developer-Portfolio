/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Floating3DObjects() {
  const { theme } = useTheme();

  if (theme === 'light') {
    return (
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        <div className="absolute -top-[15%] left-[12%] w-[560px] h-[560px] rounded-full bg-gradient-to-br from-sky-200/40 via-indigo-100/25 to-transparent blur-[140px]" />
        <div className="absolute top-[40%] -right-[8%] w-[540px] h-[540px] rounded-full bg-gradient-to-bl from-indigo-200/35 via-sky-100/20 to-transparent blur-[150px]" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* Subtle Studio Ambient Radial Lighting Blooms */}
      <div className="absolute -top-[15%] left-[10%] w-[620px] h-[620px] rounded-full bg-gradient-to-br from-sky-500/8 via-blue-600/4 to-transparent blur-[160px]" />
      <div className="absolute top-[38%] -right-[8%] w-[640px] h-[640px] rounded-full bg-gradient-to-bl from-indigo-600/8 via-violet-700/4 to-transparent blur-[170px]" />
      <div className="absolute -bottom-[10%] left-[15%] w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-cyan-600/6 via-sky-500/3 to-transparent blur-[160px]" />
    </div>
  );
}
