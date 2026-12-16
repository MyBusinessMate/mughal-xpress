"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Play, Check, Copy, Sparkles } from "lucide-react";
import { DISH_IMAGES } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

const SOLVED_BOARD = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // 8 is empty tile

function isSolved(board: number[]) {
  return board.every((val, idx) => val === idx);
}

function getNeighbors(idx: number) {
  const row = Math.floor(idx / 3);
  const col = idx % 3;
  const neighbors: number[] = [];
  if (row > 0) neighbors.push(idx - 3);
  if (row < 2) neighbors.push(idx + 3);
  if (col > 0) neighbors.push(idx - 1);
  if (col < 2) neighbors.push(idx + 1);
  return neighbors;
}

function shuffleBoard(): number[] {
  const board = [...SOLVED_BOARD];
  let emptyIdx = 8;
  // Perform 25 valid random moves so the puzzle is always solvable
  for (let i = 0; i < 25; i++) {
    const neighbors = getNeighbors(emptyIdx);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    emptyIdx = pick;
  }
  if (isSolved(board)) {
    [board[7], board[8]] = [board[8], board[7]];
  }
  return board;
}

export function ArrangeTheGrid() {
  const [board, setBoard] = useState<number[]>(SOLVED_BOARD);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [solved, setSolved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBoard(shuffleBoard());
  }, []);

  const offer = SITE_CONFIG.offers.find((o) => o.id === "grid-challenge" && o.active);

  useEffect(() => {
    if (!running || solved) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [running, solved]);

  const handleStart = useCallback(() => {
    setBoard(shuffleBoard());
    setSeconds(0);
    setSolved(false);
    setRunning(true);
  }, []);

  const handleTileClick = (idx: number) => {
    if (solved) return;
    if (!running) setRunning(true);
    const emptyIdx = board.indexOf(8);
    if (!getNeighbors(emptyIdx).includes(idx)) return;

    const next = [...board];
    [next[emptyIdx], next[idx]] = [next[idx], next[emptyIdx]];
    setBoard(next);

    if (isSolved(next)) {
      setSolved(true);
      setRunning(false);
    }
  };

  const correctCount = board.filter((val, idx) => val !== 8 && val === idx).length;
  const progressPct = Math.round((correctCount / 8) * 100);

  const copyCode = () => {
    if (!offer) return;
    navigator.clipboard?.writeText(offer.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid items-center gap-8 rounded-[28px] bg-[#641B2B] p-6 text-[#FFF9F0] shadow-lg sm:p-10 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3D101C] px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#F2E7D5] uppercase">
          <Sparkles className="h-3.5 w-3.5" /> Interactive Challenge
        </span>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Got 10 Seconds? Earn Your Discount.
        </h2>
        <p className="max-w-md text-sm text-[#F2E7D5]/90 sm:text-base">
          Arrange the dishes. Complete the grid. Unlock your reward. Tap any tile next to the empty
          space to slide it into place.
        </p>

        {/* Stats & Controls */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="rounded-[12px] bg-[#3D101C] px-4 py-2">
            <span className="block text-[10px] font-bold tracking-wider text-[#DCC9B8] uppercase">
              Timer
            </span>
            <span className="font-display text-lg font-extrabold">{seconds}s</span>
          </div>
          <div className="rounded-[12px] bg-[#3D101C] px-4 py-2">
            <span className="block text-[10px] font-bold tracking-wider text-[#DCC9B8] uppercase">
              Progress
            </span>
            <span className="font-display text-lg font-extrabold">{progressPct}%</span>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F0] px-5 py-2.5 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
          >
            {running ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? "Reset" : "Start"}
          </button>
        </div>

        {solved && offer && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-[16px] border border-[#DCC9B8]/40 bg-[#3D101C] p-4"
          >
            <p className="font-display text-sm font-extrabold text-[#FFF9F0]">
              Grid Completed in {seconds}s!
            </p>
            <p className="mt-1 text-xs text-[#F2E7D5]/80">{offer.conditions}</p>
            <div className="mt-3 flex items-center gap-3">
              <code className="rounded-[8px] bg-[#641B2B] px-3 py-1.5 font-display text-sm font-extrabold tracking-widest text-[#FFF9F0]">
                {offer.code}
              </code>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F0] px-3.5 py-1.5 text-xs font-bold text-[#641B2B]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* 3x3 Sliding Grid */}
      <div className="flex justify-center lg:col-span-6">
        <div className="grid w-full max-w-[320px] grid-cols-3 gap-2 rounded-[22px] bg-[#3D101C] p-3 shadow-inner">
          {board.map((tile, idx) => {
            if (tile === 8) {
              return (
                <div
                  key="empty"
                  className="aspect-square rounded-[10px] border border-dashed border-[#8E3347]/60 bg-[#641B2B]/30"
                />
              );
            }
            const row = Math.floor(tile / 3);
            const col = tile % 3;
            return (
              <button
                key={tile}
                type="button"
                onClick={() => handleTileClick(idx)}
                aria-label={`Puzzle tile ${tile + 1}`}
                className="relative aspect-square overflow-hidden rounded-[10px] border border-[#FFF9F0]/20 transition-transform active:scale-95"
                style={{
                  backgroundImage: `url(${DISH_IMAGES.chicken65Biryani})`,
                  backgroundSize: "300% 300%",
                  backgroundPosition: `${col * 50}% ${row * 50}%`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
