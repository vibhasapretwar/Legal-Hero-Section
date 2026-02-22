'use client';
import { Gavel, FileText, CheckSquare, ReceiptText } from 'lucide-react';
import { motion } from 'framer-motion';

// This is our helper component for the floating pills
const Card = ({ children, color, rotate, className }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05, rotate: 0 }}
    className={`absolute p-6 rounded-[2rem] shadow-2xl flex items-center gap-4 cursor-pointer transition-all ${color} ${rotate} ${className}`}
  >
    {children}
  </motion.div>
);

export default function Hero() {
  return (
    <main className="relative min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row items-center px-10 lg:px-24 overflow-hidden font-sans text-slate-900">
      
      {/* Background Blur Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] -z-10" />

      {/* LEFT CONTENT */}
      <div className="flex-1 z-10 py-20">
        <h1 className="text-6xl lg:text-[80px] leading-[1.1] font-normal text-slate-400">
          A single platform to <br />
          <span className="text-slate-900 font-bold underline decoration-indigo-200 underline-offset-8">manage</span> every part of <br />
          your <span className="text-indigo-600 font-bold">legal work</span>
        </h1>
        <p className="mt-8 text-xl text-indigo-500 font-medium max-w-md">
          Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.
        </p>
      </div>

      {/* RIGHT VISUALS */}
      <div className="flex-1 relative w-full h-[600px]">
        
        {/* Billing */}
        <Card color="bg-blue-600 text-white" rotate="-rotate-12" className="top-10 right-10">
          <ReceiptText size={32} />
          <span className="text-2xl font-bold">Billing</span>
        </Card>

        {/* Matters */}
        <Card color="bg-[#E87D3E] text-white" rotate="-rotate-6" className="top-40 left-0">
          <Gavel size={32} />
          <span className="text-2xl font-bold">Matters</span>
        </Card>

        {/* John Doe User Card */}
        <Card color="bg-[#B4B7E8] text-slate-800" rotate="-rotate-2" className="top-1/2 right-10 w-[340px]">
          <div className="w-12 h-12 bg-slate-800 rounded-full flex-shrink-0" />
          <div className="text-left">
            <p className="font-bold">John Doe - Portal</p>
            <p className="text-sm opacity-80">Hey! Could you please review a document for me?</p>
            <p className="text-[10px] font-bold mt-1 opacity-60">MAT-2233 • 2h ago</p>
          </div>
        </Card>

        {/* Tasks */}
        <Card color="bg-[#1E1B31] text-[#E87D3E]" rotate="rotate-6" className="bottom-24 left-20">
          <CheckSquare size={32} />
          <span className="text-2xl font-bold">Tasks</span>
        </Card>

        {/* Documents */}
        <Card color="bg-[#2D2639] text-[#E87D3E]" rotate="-rotate-12" className="bottom-10 right-0">
          <FileText size={32} />
          <span className="text-2xl font-bold">Documents</span>
        </Card>

      </div>
    </main>
  );
}