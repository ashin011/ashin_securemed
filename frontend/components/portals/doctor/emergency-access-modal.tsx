'use client';

import React, { useState, useEffect } from "react";
import { AlertTriangle, AlertCircle, ShieldAlert, Lock, Info, CheckCircle2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface EmergencyAccessModalProps {
  patientName: string;
  onClose: () => void;
  onSubmit: (justification: string) => void;
}

export default function EmergencyAccessModal({
  patientName,
  onClose,
  onSubmit,
}: EmergencyAccessModalProps) {
  const [justification, setJustification] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Focus effect for typing
  useEffect(() => {
    if (justification.length > 0) {
      setIsTyping(true);
      const timeout = setTimeout(() => setIsTyping(false), 1000);
      return () => clearTimeout(timeout);
    }
  }, [justification]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (justification.trim() && confirmed) {
      onSubmit(justification);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 z-50 animate-in fade-in duration-300">
      <div className="w-full max-w-lg rounded-[32px] bg-card border-[3px] border-destructive p-0 shadow-[0_0_50px_-10px_rgba(239,68,68,0.5)] relative overflow-hidden animate-in zoom-in-95 duration-300">

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Header - Stamped "RESTRICTED" look */}
        <div className="bg-destructive text-destructive-foreground p-6 relative overflow-hidden">
          <div className="absolute -right-6 -top-6 rotate-12 opacity-10">
            <ShieldAlert className="h-32 w-32" />
          </div>

          <div className="flex items-start gap-4 relative z-10">
            <div className="h-14 w-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/20 shadow-inner backdrop-blur-sm animate-[pulse_3s_infinite]">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight leading-none mb-1">Emergency Access</h2>
              <p className="text-destructive-foreground/80 font-medium text-sm">Target: <span className="font-bold underline decoration-white/30 underline-offset-4">{patientName}</span></p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8 bg-gradient-to-b from-card to-muted/20">

          {/* Warning Banner */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex gap-3 items-start">
            <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700/90 font-medium leading-relaxed">
              You are initiating a <b>Break Glass</b> protocol. This bypasses standard access controls.
              This action is logged in the permanent audit trail (HIPAA/GDPR Compliance).
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="justification" className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Lock className="h-3 w-3" />
                Medical Justification
              </label>
              <span className={`text-[10px] font-bold transition-colors ${justification.length < 10 ? 'text-destructive' : 'text-green-600'}`}>
                {justification.length < 10 ? 'Detailed reason required' : 'Input valid'}
              </span>
            </div>

            <div className={`relative transition-all duration-300 ${isTyping ? 'scale-[1.01]' : ''}`}>
              <textarea
                id="justification"
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                placeholder="Describe the clinical emergency requiring immediate access..."
                className="w-full h-32 rounded-2xl border-2 border-border bg-card px-5 py-4 text-sm font-medium focus:border-destructive focus:ring-4 focus:ring-destructive/10 outline-none resize-none shadow-inner placeholder:text-muted-foreground/50 transition-all"
                required
              />
              <div className="absolute right-4 bottom-4 pointer-events-none">
                {justification.length >= 10 && <CheckCircle2 className="h-5 w-5 text-green-500 animate-in zoom-in" />}
              </div>
            </div>
          </div>

          {/* Verification Checkbox */}
          <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 group ${confirmed ? 'border-destructive bg-destructive/5' : 'border-border hover:border-destructive/30'}`}>
            <div className="relative flex items-center justify-center shrink-0 mt-0.5">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="peer sr-only"
              />
              <div className={`h-6 w-6 rounded-md border-2 transition-all flex items-center justify-center ${confirmed ? 'bg-destructive border-destructive' : 'border-muted-foreground/30 bg-card group-hover:border-destructive'}`}>
                <CheckCircle2 className={`h-4 w-4 text-white transition-transform ${confirmed ? 'scale-100' : 'scale-0'}`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className={`font-bold text-sm transition-colors ${confirmed ? 'text-destructive' : 'text-foreground'}`}>I acknowledge legal responsibility.</p>
              <p className="text-xs text-muted-foreground/80 leading-relaxed">
                By proceeding, I certify that this access is for a critical medical emergency.
                I understand that misuse is a serious security violation.
              </p>
            </div>
          </label>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-2">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 h-14 rounded-xl border-2 font-bold hover:bg-muted/50 transition-all"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!justification.trim() || !confirmed || justification.length < 10}
              className="flex-[2] h-14 rounded-xl bg-destructive text-destructive-foreground font-bold text-lg shadow-lg shadow-destructive/20 hover:bg-destructive/90 hover:shadow-destructive/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              <ShieldAlert className="mr-2 h-5 w-5" />
              CONFIRM BREAK-GLASS
            </Button>
          </div>

        </form>

        {/* Footer Audit ID */}
        <div className="bg-muted p-3 text-center border-t border-border/50">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            SESSION ID: {Math.random().toString(36).substr(2, 9).toUpperCase()} • SECURE LOGGING ENABLED
          </p>
        </div>
      </div>
    </div>
  );
}
