

import Spline from '@splinetool/react-spline/next';
import React from 'react';

export default function SplineView() {
  return (
    <div className="flex flex-col border rounded-xl min-w-[468px] min-h-[451px]">
      <h1 className="font-bold pl-8 pt-5">Direction</h1>
      <Spline
        scene="https://prod.spline.design/7cuqrbeATMRsCHOD/scene.splinecode" 
      />
    </div>
  );
}
