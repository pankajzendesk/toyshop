'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface OrderSlicingOverlayProps {
  isVisible: boolean;
  totalItems: number;
  onComplete: () => void;
}

export default function OrderSlicingOverlay({ isVisible, totalItems, onComplete }: Readonly<OrderSlicingOverlayProps>) {
  const [stage, setStage] = useState(0); // 0: Get, 1: Set, 2: Go, 3: complete

  useEffect(() => {
    if (isVisible) {
      let timer1 = setTimeout(() => setStage(1), 800); // Get
      let timer2 = setTimeout(() => setStage(2), 1600); // Set
      let timer3 = setTimeout(() => setStage(3), 2400); // Go
      let timer4 = setTimeout(() => {
        setStage(4);
        onComplete();
      }, 3200); // Complete
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  const stages = ['Get', 'Set', 'Go'];
  const colors = ['text-blue-500', 'text-orange-500', 'text-green-500'];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-background/90 backdrop-blur-xl">
      <div className="w-full max-w-2xl px-6">
        {stage < 4 ? (
          <>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
                Order Processing...
              </h2>
              <p className="text-muted-foreground">
                Preparing your {totalItems} items for delivery
              </p>
            </div>

            {/* Get Set Go Animation */}
            <div className="relative h-64 flex items-center justify-center gap-8">
              {stages.map((text, index) => (
                <div
                  key={text}
                  className={`text-center transition-all duration-500 ${
                    index === stage
                      ? `scale-100 opacity-100 ${colors[index]}`
                      : index < stage
                      ? 'scale-75 opacity-50 text-muted-foreground'
                      : 'scale-50 opacity-0'
                  }`}
                >
                  <div className={`text-7xl font-heading font-bold mb-4 ${index === stage ? colors[index] : ''}`}>
                    {text}
                  </div>
                  {index === stage && (
                    <Icon name="CheckCircleIcon" size={48} className={`${colors[index]} animate-bounce`} />
                  )}
                </div>
              ))}
            </div>

            {/* Progress Indicator */}
            <div className="mt-12 flex justify-center gap-2">
              {stages.map((_, index) => (
                <div
                  key={`progress-${index}`}
                  className={`h-3 rounded-full transition-all duration-500 ${
                    index <= stage ? 'w-8 bg-primary' : 'w-3 bg-muted'
                  }`}
                />
              ))}
            </div>

            <div className="mt-6 text-center">
              <span className="text-sm font-medium text-muted-foreground">
                {stages[stage]} • Processing your order
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
                ✓ Order Confirmed!
              </h2>
              <p className="text-muted-foreground">
                Your order is ready for dispatch
              </p>
            </div>

            {/* Success Animation */}
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-success/10 border-4 border-success flex items-center justify-center animate-bounce">
                <Icon name="CheckCircleIcon" size={64} className="text-success" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
    </div>
  );
}
