import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Target, Clock, Zap, Trophy, BarChart3, ChevronRight, X, Award, Crosshair, Users, ArrowLeft, Crown, Undo2, RefreshCw, Delete, Settings, Coins, Flame, Star, ChevronDown, ChevronUp, HelpCircle, Info } from 'lucide-react';

// MULTIPLE CHECKOUT OPTIONS - PDC, Safe, and Alternative routes
const CHECKOUTS = {
  170: { pdc: ['T20', 'T20', 'D25'], routes: [['T20', 'T20', 'D25']] },
  167: { pdc: ['T20', 'T19', 'D25'], routes: [['T20', 'T19', 'D25'], ['T19', 'T20', 'D25']] },
  164: { pdc: ['T20', 'T18', 'D25'], routes: [['T20', 'T18', 'D25'], ['T19', 'T19', 'D25']] },
  161: { pdc: ['T20', 'T17', 'D25'], routes: [['T20', 'T17', 'D25'], ['T17', 'T20', 'D25']] },
  160: { pdc: ['T20', 'T20', 'D20'], routes: [['T20', 'T20', 'D20']] },
  158: { pdc: ['T20', 'T20', 'D19'], routes: [['T20', 'T20', 'D19']] },
  157: { pdc: ['T20', 'T19', 'D20'], routes: [['T20', 'T19', 'D20'], ['T19', 'T20', 'D20']] },
  156: { pdc: ['T20', 'T20', 'D18'], routes: [['T20', 'T20', 'D18']] },
  155: { pdc: ['T20', 'T19', 'D19'], routes: [['T20', 'T19', 'D19'], ['T19', 'T20', 'D19']] },
  154: { pdc: ['T20', 'T18', 'D20'], routes: [['T20', 'T18', 'D20'], ['T19', 'T19', 'D20']] },
  153: { pdc: ['T20', 'T19', 'D18'], routes: [['T20', 'T19', 'D18'], ['T19', 'T20', 'D18']] },
  152: { pdc: ['T20', 'T20', 'D16'], routes: [['T20', 'T20', 'D16']] },
  151: { pdc: ['T20', 'T17', 'D20'], routes: [['T20', 'T17', 'D20'], ['T17', 'T20', 'D20'], ['T19', 'T18', 'D20']] },
  150: { pdc: ['T20', 'T18', 'D18'], routes: [['T20', 'T18', 'D18'], ['T19', 'T19', 'D18'], ['T20', 'T20', 'D15']] },
  149: { pdc: ['T20', 'T19', 'D16'], routes: [['T20', 'T19', 'D16'], ['T19', 'T20', 'D16']] },
  148: { pdc: ['T20', 'T20', 'D14'], routes: [['T20', 'T20', 'D14'], ['T20', 'T16', 'D20']] },
  147: { pdc: ['T20', 'T17', 'D18'], routes: [['T20', 'T17', 'D18'], ['T19', 'T18', 'D18'], ['T20', 'T19', 'D15']] },
  146: { pdc: ['T20', 'T18', 'D16'], routes: [['T20', 'T18', 'D16'], ['T19', 'T19', 'D16'], ['T20', 'T14', 'D20']] },
  145: { pdc: ['T20', 'T19', 'D14'], routes: [['T20', 'T19', 'D14'], ['T20', 'T15', 'D20'], ['T19', 'T20', 'D14']] },
  144: { pdc: ['T20', 'T20', 'D12'], routes: [['T20', 'T20', 'D12'], ['T20', 'T18', 'D15']] },
  143: { pdc: ['T20', 'T17', 'D16'], routes: [['T20', 'T17', 'D16'], ['T19', 'T18', 'D16'], ['T20', 'T19', 'D13']] },
  142: { pdc: ['T20', 'T14', 'D20'], routes: [['T20', 'T14', 'D20'], ['T19', 'T19', 'D14'], ['T20', 'T18', 'D14']] },
  141: { pdc: ['T20', 'T19', 'D12'], routes: [['T20', 'T19', 'D12'], ['T20', 'T15', 'D18'], ['T19', 'T20', 'D12']] },
  140: { pdc: ['T20', 'T16', 'D16'], safe: ['T20', 'T20', 'D10'], routes: [['T20', 'T16', 'D16'], ['T20', 'T20', 'D10'], ['T20', 'T18', 'D13']] },
  139: { pdc: ['T20', 'T13', 'D20'], routes: [['T20', 'T13', 'D20'], ['T19', 'T14', 'D20'], ['T20', 'T19', 'D11']] },
  138: { pdc: ['T20', 'T14', 'D18'], safe: ['T20', 'T18', 'D12'], routes: [['T20', 'T14', 'D18'], ['T20', 'T18', 'D12'], ['T19', 'T19', 'D12']] },
  137: { pdc: ['T20', 'T19', 'D10'], routes: [['T20', 'T19', 'D10'], ['T20', 'T15', 'D16'], ['T19', 'T20', 'D10']] },
  136: { pdc: ['T20', 'T20', 'D8'], routes: [['T20', 'T20', 'D8'], ['T20', 'T16', 'D14']] },
  135: { pdc: ['T20', 'T17', 'D12'], safe: ['T20', 'T15', 'D15'], routes: [['T20', 'T17', 'D12'], ['T20', 'T15', 'D15'], ['T19', 'T18', 'D12']] },
  134: { pdc: ['T20', 'T14', 'D16'], routes: [['T20', 'T14', 'D16'], ['T20', 'T18', 'D10'], ['T19', 'T19', 'D10']] },
  133: { pdc: ['T20', 'T19', 'D8'], routes: [['T20', 'T19', 'D8'], ['T20', 'T11', 'D20'], ['T19', 'T20', 'D8']] },
  132: { pdc: ['T20', 'T16', 'D12'], safe: ['T20', 'T20', 'D6'], routes: [['T20', 'T16', 'D12'], ['T20', 'T20', 'D6'], ['T20', 'T12', 'D18']] },
  131: { pdc: ['T20', 'T13', 'D16'], routes: [['T20', 'T13', 'D16'], ['T19', 'T14', 'D16'], ['T20', 'T19', 'D7']] },
  130: { pdc: ['T20', 'T18', 'D8'], safe: ['T20', 'T10', 'D20'], routes: [['T20', 'T18', 'D8'], ['T20', 'T10', 'D20'], ['T19', 'T19', 'D8']] },
  129: { pdc: ['T19', 'T16', 'D12'], routes: [['T19', 'T16', 'D12'], ['T20', 'T19', 'D6'], ['T19', 'T20', 'D6']] },
  128: { pdc: ['T18', 'T14', 'D16'], routes: [['T18', 'T14', 'D16'], ['T20', 'T20', 'D4'], ['T20', 'T16', 'D10']] },
  127: { pdc: ['T20', 'T17', 'D8'], routes: [['T20', 'T17', 'D8'], ['T20', 'T9', 'D20'], ['T19', 'T18', 'D8']] },
  126: { pdc: ['T19', 'T19', 'D6'], routes: [['T19', 'T19', 'D6'], ['T20', 'T14', 'D12'], ['T20', 'T18', 'D6']] },
  125: { pdc: ['T20', 'T15', 'D10'], safe: ['T20', 'T19', 'D4'], routes: [['T20', 'T15', 'D10'], ['T20', 'T19', 'D4'], ['T18', 'T19', 'D7']] },
  124: { pdc: ['T20', 'T14', 'D11'], safe: ['T20', 'T16', 'D8'], routes: [['T20', 'T14', 'D11'], ['T20', 'T16', 'D8'], ['T20', 'T18', 'D5']] },
  123: { pdc: ['T19', 'T16', 'D9'], routes: [['T19', 'T16', 'D9'], ['T20', 'T17', 'D6'], ['T20', 'T13', 'D12']] },
  122: { pdc: ['T18', 'T20', 'D4'], routes: [['T18', 'T20', 'D4'], ['T20', 'T14', 'D10'], ['T20', 'T18', 'D4']] },
  121: { pdc: ['T20', 'T11', 'D14'], safe: ['T17', 'T18', 'D8'], routes: [['T20', 'T11', 'D14'], ['T17', 'T18', 'D8'], ['T19', 'T16', 'D8']] },
  120: { pdc: ['T20', 'S20', 'D20'], routes: [['T20', 'S20', 'D20'], ['T20', 'D20', 'D10']] },
  119: { pdc: ['T19', 'T12', 'D13'], routes: [['T19', 'T12', 'D13'], ['T20', 'S19', 'D20'], ['T19', 'S22', 'D20']] },
  118: { pdc: ['T20', 'S18', 'D20'], routes: [['T20', 'S18', 'D20'], ['T18', 'T20', 'D2'], ['T20', 'S10', 'D24']] },
  117: { pdc: ['T20', 'S17', 'D20'], safe: ['T19', 'S20', 'D20'], routes: [['T20', 'S17', 'D20'], ['T19', 'S20', 'D20'], ['T20', 'S9', 'D24']] },
  116: { pdc: ['T20', 'S16', 'D20'], safe: ['T19', 'S19', 'D20'], routes: [['T20', 'S16', 'D20'], ['T19', 'S19', 'D20'], ['T20', 'D18', 'D20']] },
  115: { pdc: ['T20', 'S15', 'D20'], safe: ['T19', 'S18', 'D20'], routes: [['T20', 'S15', 'D20'], ['T19', 'S18', 'D20'], ['T20', 'S7', 'D24']] },
  114: { pdc: ['T20', 'S14', 'D20'], safe: ['T19', 'S17', 'D20'], routes: [['T20', 'S14', 'D20'], ['T19', 'S17', 'D20'], ['T20', 'D17', 'D20']] },
  113: { pdc: ['T20', 'S13', 'D20'], safe: ['T19', 'S16', 'D20'], routes: [['T20', 'S13', 'D20'], ['T19', 'S16', 'D20'], ['T20', 'S5', 'D24']] },
  112: { pdc: ['T20', 'T12', 'D8'], safe: ['T20', 'S12', 'D20'], routes: [['T20', 'T12', 'D8'], ['T20', 'S12', 'D20'], ['T19', 'S15', 'D20']] },
  111: { pdc: ['T20', 'S19', 'D16'], safe: ['T19', 'S14', 'D20'], routes: [['T20', 'S19', 'D16'], ['T19', 'S14', 'D20'], ['T20', 'S11', 'D20']] },
  110: { pdc: ['T20', 'S18', 'D16'], safe: ['T19', 'S13', 'D20'], routes: [['T20', 'S18', 'D16'], ['T19', 'S13', 'D20'], ['T20', 'S10', 'D20']] },
  109: { pdc: ['T20', 'S17', 'D16'], safe: ['T19', 'S12', 'D20'], routes: [['T20', 'S17', 'D16'], ['T19', 'S12', 'D20'], ['T20', 'S9', 'D20']] },
  108: { pdc: ['T20', 'S16', 'D16'], safe: ['T19', 'S11', 'D20'], routes: [['T20', 'S16', 'D16'], ['T19', 'S11', 'D20'], ['T20', 'S8', 'D20']] },
  107: { pdc: ['T19', 'S18', 'D16'], safe: ['T19', 'S10', 'D20'], routes: [['T19', 'S18', 'D16'], ['T19', 'S10', 'D20'], ['T20', 'S7', 'D20']] },
  106: { pdc: ['T20', 'S14', 'D16'], safe: ['T20', 'S6', 'D20'], routes: [['T20', 'S14', 'D16'], ['T20', 'S6', 'D20'], ['T19', 'S9', 'D20']] },
  105: { pdc: ['T20', 'S13', 'D16'], safe: ['T20', 'S5', 'D20'], routes: [['T20', 'S13', 'D16'], ['T20', 'S5', 'D20'], ['T19', 'S8', 'D20']] },
  104: { pdc: ['T18', 'S18', 'D16'], safe: ['T20', 'S4', 'D20'], routes: [['T18', 'S18', 'D16'], ['T20', 'S4', 'D20'], ['T19', 'S7', 'D20']] },
  103: { pdc: ['T19', 'S14', 'D16'], safe: ['T19', 'S6', 'D20'], routes: [['T19', 'S14', 'D16'], ['T19', 'S6', 'D20'], ['T20', 'S3', 'D20']] },
  102: { pdc: ['T20', 'S10', 'D16'], safe: ['T20', 'S2', 'D20'], routes: [['T20', 'S10', 'D16'], ['T20', 'S2', 'D20'], ['T19', 'S5', 'D20']] },
  101: { pdc: ['T17', 'S18', 'D16'], safe: ['T20', 'S1', 'D20'], routes: [['T17', 'S18', 'D16'], ['T20', 'S1', 'D20'], ['T19', 'S4', 'D20']] },
  100: { pdc: ['T20', 'D20'], routes: [['T20', 'D20'], ['T20', 'S8', 'D16'], ['S20', 'T16', 'D16']] },
  99: { pdc: ['T19', 'S10', 'D16'], routes: [['T19', 'S10', 'D16'], ['T19', 'D21', ''], ['T20', 'S7', 'D16']] },
  98: { pdc: ['T20', 'D19'], routes: [['T20', 'D19'], ['T20', 'S6', 'D16'], ['T19', 'S9', 'D16']] },
  97: { pdc: ['T19', 'D20'], routes: [['T19', 'D20'], ['T19', 'S8', 'D16'], ['T20', 'S5', 'D16']] },
  96: { pdc: ['T20', 'D18'], routes: [['T20', 'D18'], ['T20', 'S4', 'D16'], ['T19', 'S7', 'D16']] },
  95: { pdc: ['T19', 'D19'], safe: ['T15', 'D25'], routes: [['T19', 'D19'], ['T15', 'D25'], ['T20', 'S3', 'D16']] },
  94: { pdc: ['T18', 'D20'], routes: [['T18', 'D20'], ['T18', 'S8', 'D16'], ['T20', 'S2', 'D16']] },
  93: { pdc: ['T19', 'D18'], routes: [['T19', 'D18'], ['T19', 'S4', 'D16'], ['T20', 'S1', 'D16']] },
  92: { pdc: ['T20', 'D16'], routes: [['T20', 'D16'], ['T20', 'S16', 'D8'], ['T18', 'S6', 'D16']] },
  91: { pdc: ['T17', 'D20'], routes: [['T17', 'D20'], ['T17', 'S8', 'D16'], ['T19', 'S2', 'D16']] },
  90: { pdc: ['T18', 'D18'], safe: ['T20', 'D15'], routes: [['T18', 'D18'], ['T20', 'D15'], ['T20', 'S6', 'D12']] },
  89: { pdc: ['T19', 'D16'], routes: [['T19', 'D16'], ['T19', 'S16', 'D8'], ['T17', 'S6', 'D16']] },
  88: { pdc: ['T16', 'D20'], safe: ['T20', 'D14'], routes: [['T16', 'D20'], ['T20', 'D14'], ['T20', 'S4', 'D12']] },
  87: { pdc: ['T17', 'D18'], routes: [['T17', 'D18'], ['T17', 'S4', 'D16'], ['T19', 'D15']] },
  86: { pdc: ['T18', 'D16'], routes: [['T18', 'D16'], ['T18', 'S16', 'D8'], ['T16', 'S6', 'D16']] },
  85: { pdc: ['T15', 'D20'], safe: ['T19', 'D14'], routes: [['T15', 'D20'], ['T19', 'D14'], ['T15', 'S8', 'D16']] },
  84: { pdc: ['T20', 'D12'], routes: [['T20', 'D12'], ['T20', 'S8', 'D8'], ['T16', 'S4', 'D16']] },
  83: { pdc: ['T17', 'D16'], routes: [['T17', 'D16'], ['T17', 'S16', 'D8'], ['T19', 'D13']] },
  82: { pdc: ['T14', 'D20'], safe: ['D25', 'D16'], routes: [['T14', 'D20'], ['D25', 'D16'], ['T18', 'D14']] },
  81: { pdc: ['T19', 'D12'], safe: ['T15', 'D18'], routes: [['T19', 'D12'], ['T15', 'D18'], ['T17', 'D15']] },
  80: { pdc: ['T20', 'D10'], routes: [['T20', 'D10'], ['T16', 'D16'], ['D20', 'D20']] },
  79: { pdc: ['T19', 'D11'], safe: ['T13', 'D20'], routes: [['T19', 'D11'], ['T13', 'D20'], ['T17', 'D14']] },
  78: { pdc: ['T18', 'D12'], routes: [['T18', 'D12'], ['T14', 'D18'], ['T20', 'D9']] },
  77: { pdc: ['T19', 'D10'], routes: [['T19', 'D10'], ['T15', 'D16'], ['T17', 'D13']] },
  76: { pdc: ['T20', 'D8'], routes: [['T20', 'D8'], ['T16', 'D14'], ['T20', 'S8', 'D4']] },
  75: { pdc: ['T17', 'D12'], safe: ['T15', 'D15'], routes: [['T17', 'D12'], ['T15', 'D15'], ['T13', 'D18']] },
  74: { pdc: ['T14', 'D16'], routes: [['T14', 'D16'], ['T18', 'D10'], ['T14', 'S16', 'D8']] },
  73: { pdc: ['T19', 'D8'], routes: [['T19', 'D8'], ['T17', 'D11'], ['T13', 'D17']] },
  72: { pdc: ['T16', 'D12'], safe: ['T20', 'D6'], routes: [['T16', 'D12'], ['T20', 'D6'], ['T12', 'D18']] },
  71: { pdc: ['T13', 'D16'], safe: ['T17', 'D10'], routes: [['T13', 'D16'], ['T17', 'D10'], ['T19', 'D7']] },
  70: { pdc: ['T18', 'D8'], safe: ['T10', 'D20'], routes: [['T18', 'D8'], ['T10', 'D20'], ['T20', 'D5']] },
  69: { pdc: ['T19', 'D6'], safe: ['T15', 'D12'], routes: [['T19', 'D6'], ['T15', 'D12'], ['T11', 'D18']] },
  68: { pdc: ['T20', 'D4'], safe: ['T16', 'D10'], routes: [['T20', 'D4'], ['T16', 'D10'], ['T18', 'D7']] },
  67: { pdc: ['T17', 'D8'], safe: ['T9', 'D20'], routes: [['T17', 'D8'], ['T9', 'D20'], ['T19', 'D5']] },
  66: { pdc: ['T10', 'D18'], safe: ['T14', 'D12'], routes: [['T10', 'D18'], ['T14', 'D12'], ['T18', 'D6']] },
  65: { pdc: ['T19', 'D4'], safe: ['T11', 'D16'], routes: [['T19', 'D4'], ['T11', 'D16'], ['T15', 'D10']] },
  64: { pdc: ['T16', 'D8'], safe: ['T14', 'D11'], routes: [['T16', 'D8'], ['T14', 'D11'], ['D16', 'D16']] },
  63: { pdc: ['T13', 'D12'], safe: ['T17', 'D6'], routes: [['T13', 'D12'], ['T17', 'D6'], ['T7', 'D21']] },
  62: { pdc: ['T10', 'D16'], routes: [['T10', 'D16'], ['T12', 'D13'], ['T14', 'D10']] },
  61: { pdc: ['T15', 'D8'], safe: ['T11', 'D14'], routes: [['T15', 'D8'], ['T11', 'D14'], ['T7', 'D20']] },
  60: { pdc: ['S20', 'D20'], routes: [['S20', 'D20'], ['T20', 'D0'], ['S12', 'D24']] },
  59: { pdc: ['S19', 'D20'], routes: [['S19', 'D20'], ['S11', 'D24'], ['S7', 'D26']] },
  58: { pdc: ['S18', 'D20'], routes: [['S18', 'D20'], ['S10', 'D24'], ['S6', 'D26']] },
  57: { pdc: ['S17', 'D20'], routes: [['S17', 'D20'], ['S9', 'D24'], ['S25', 'D16']] },
  56: { pdc: ['T16', 'D4'], safe: ['S16', 'D20'], routes: [['T16', 'D4'], ['S16', 'D20'], ['S8', 'D24']] },
  55: { pdc: ['S15', 'D20'], routes: [['S15', 'D20'], ['S7', 'D24'], ['S23', 'D16']] },
  54: { pdc: ['S14', 'D20'], routes: [['S14', 'D20'], ['S6', 'D24'], ['S22', 'D16']] },
  53: { pdc: ['S13', 'D20'], routes: [['S13', 'D20'], ['S5', 'D24'], ['S21', 'D16']] },
  52: { pdc: ['T12', 'D8'], safe: ['S12', 'D20'], routes: [['T12', 'D8'], ['S12', 'D20'], ['S20', 'D16']] },
  51: { pdc: ['S11', 'D20'], safe: ['S19', 'D16'], routes: [['S11', 'D20'], ['S19', 'D16'], ['S3', 'D24']] },
  50: { pdc: ['S18', 'D16'], safe: ['S10', 'D20'], routes: [['S18', 'D16'], ['S10', 'D20'], ['D25']] },
  49: { pdc: ['S17', 'D16'], safe: ['S9', 'D20'], routes: [['S17', 'D16'], ['S9', 'D20'], ['S1', 'D24']] },
  48: { pdc: ['S16', 'D16'], safe: ['S8', 'D20'], routes: [['S16', 'D16'], ['S8', 'D20'], ['D24']] },
  47: { pdc: ['S15', 'D16'], safe: ['S7', 'D20'], routes: [['S15', 'D16'], ['S7', 'D20']] },
  46: { pdc: ['S14', 'D16'], safe: ['S6', 'D20'], routes: [['S14', 'D16'], ['S6', 'D20'], ['D23']] },
  45: { pdc: ['S13', 'D16'], safe: ['S5', 'D20'], routes: [['S13', 'D16'], ['S5', 'D20']] },
  44: { pdc: ['S12', 'D16'], safe: ['S4', 'D20'], routes: [['S12', 'D16'], ['S4', 'D20'], ['D22']] },
  43: { pdc: ['S11', 'D16'], safe: ['S3', 'D20'], routes: [['S11', 'D16'], ['S3', 'D20']] },
  42: { pdc: ['S10', 'D16'], safe: ['S2', 'D20'], routes: [['S10', 'D16'], ['S2', 'D20'], ['D21']] },
  41: { pdc: ['S9', 'D16'], safe: ['S1', 'D20'], routes: [['S9', 'D16'], ['S1', 'D20']] },
  40: { pdc: ['D20'], routes: [['D20'], ['S8', 'D16'], ['D10', 'D10']] },
  39: { pdc: ['S7', 'D16'], safe: ['S19', 'D10'], routes: [['S7', 'D16'], ['S19', 'D10'], ['S3', 'D18']] },
  38: { pdc: ['D19'], safe: ['S6', 'D16'], routes: [['D19'], ['S6', 'D16'], ['S18', 'D10']] },
  37: { pdc: ['S5', 'D16'], safe: ['S17', 'D10'], routes: [['S5', 'D16'], ['S17', 'D10'], ['S1', 'D18']] },
  36: { pdc: ['D18'], safe: ['S4', 'D16'], routes: [['D18'], ['S4', 'D16'], ['S16', 'D10']] },
  35: { pdc: ['S3', 'D16'], safe: ['S15', 'D10'], routes: [['S3', 'D16'], ['S15', 'D10'], ['S7', 'D14']] },
  34: { pdc: ['D17'], safe: ['S2', 'D16'], routes: [['D17'], ['S2', 'D16'], ['S14', 'D10']] },
  33: { pdc: ['S1', 'D16'], safe: ['S13', 'D10'], routes: [['S1', 'D16'], ['S13', 'D10'], ['S17', 'D8']] },
  32: { pdc: ['D16'], routes: [['D16'], ['S16', 'D8'], ['S12', 'D10']] },
  31: { pdc: ['S15', 'D8'], safe: ['S11', 'D10'], routes: [['S15', 'D8'], ['S11', 'D10'], ['S7', 'D12']] },
  30: { pdc: ['D15'], safe: ['S14', 'D8'], routes: [['D15'], ['S14', 'D8'], ['S10', 'D10']] },
  29: { pdc: ['S13', 'D8'], safe: ['S9', 'D10'], routes: [['S13', 'D8'], ['S9', 'D10'], ['S5', 'D12']] },
  28: { pdc: ['D14'], safe: ['S12', 'D8'], routes: [['D14'], ['S12', 'D8'], ['S8', 'D10']] },
  27: { pdc: ['S11', 'D8'], safe: ['S7', 'D10'], routes: [['S11', 'D8'], ['S7', 'D10'], ['S19', 'D4']] },
  26: { pdc: ['D13'], safe: ['S10', 'D8'], routes: [['D13'], ['S10', 'D8'], ['S6', 'D10']] },
  25: { pdc: ['S9', 'D8'], safe: ['S5', 'D10'], routes: [['S9', 'D8'], ['S5', 'D10'], ['S17', 'D4']] },
  24: { pdc: ['D12'], safe: ['S8', 'D8'], routes: [['D12'], ['S8', 'D8'], ['S4', 'D10']] },
  23: { pdc: ['S7', 'D8'], safe: ['S3', 'D10'], routes: [['S7', 'D8'], ['S3', 'D10'], ['S15', 'D4']] },
  22: { pdc: ['D11'], safe: ['S6', 'D8'], routes: [['D11'], ['S6', 'D8'], ['S2', 'D10']] },
  21: { pdc: ['S5', 'D8'], safe: ['S1', 'D10'], routes: [['S5', 'D8'], ['S1', 'D10'], ['S13', 'D4']] },
  20: { pdc: ['D10'], safe: ['S4', 'D8'], routes: [['D10'], ['S4', 'D8'], ['D5', 'D5']] },
  19: { pdc: ['S3', 'D8'], safe: ['S11', 'D4'], routes: [['S3', 'D8'], ['S11', 'D4'], ['S7', 'D6']] },
  18: { pdc: ['D9'], safe: ['S2', 'D8'], routes: [['D9'], ['S2', 'D8'], ['S10', 'D4']] },
  17: { pdc: ['S1', 'D8'], safe: ['S9', 'D4'], routes: [['S1', 'D8'], ['S9', 'D4'], ['S5', 'D6']] },
  16: { pdc: ['D8'], safe: ['S8', 'D4'], routes: [['D8'], ['S8', 'D4'], ['D4', 'D4']] },
  15: { pdc: ['S7', 'D4'], safe: ['S3', 'D6'], routes: [['S7', 'D4'], ['S3', 'D6'], ['S11', 'D2']] },
  14: { pdc: ['D7'], safe: ['S6', 'D4'], routes: [['D7'], ['S6', 'D4'], ['S2', 'D6']] },
  13: { pdc: ['S5', 'D4'], safe: ['S1', 'D6'], routes: [['S5', 'D4'], ['S1', 'D6'], ['S9', 'D2']] },
  12: { pdc: ['D6'], safe: ['S4', 'D4'], routes: [['D6'], ['S4', 'D4'], ['D3', 'D3']] },
  11: { pdc: ['S3', 'D4'], safe: ['S7', 'D2'], routes: [['S3', 'D4'], ['S7', 'D2'], ['S1', 'D5']] },
  10: { pdc: ['D5'], safe: ['S2', 'D4'], routes: [['D5'], ['S2', 'D4'], ['S6', 'D2']] },
  9: { pdc: ['S1', 'D4'], safe: ['S5', 'D2'], routes: [['S1', 'D4'], ['S5', 'D2'], ['S3', 'D3']] },
  8: { pdc: ['D4'], safe: ['S4', 'D2'], routes: [['D4'], ['S4', 'D2'], ['D2', 'D2']] },
  7: { pdc: ['S3', 'D2'], safe: ['S1', 'D3'], routes: [['S3', 'D2'], ['S1', 'D3']] },
  6: { pdc: ['D3'], safe: ['S2', 'D2'], routes: [['D3'], ['S2', 'D2']] },
  5: { pdc: ['S1', 'D2'], safe: ['S3', 'D1'], routes: [['S1', 'D2'], ['S3', 'D1']] },
  4: { pdc: ['D2'], safe: ['S2', 'D1'], routes: [['D2'], ['S2', 'D1']] },
  3: { pdc: ['S1', 'D1'], routes: [['S1', 'D1']] },
  2: { pdc: ['D1'], routes: [['D1']] },
};

const SEGMENTS_SORTED = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

// Theme configurations with color theory
// Includes: Complementary, Analogous, Triadic, and Split-Complementary color schemes
const THEMES = {
  // === COOL TONES ===
  purple: { name: 'Midnight Purple', primary: 'purple', gradient: 'from-purple-500 to-blue-500', bg: 'from-slate-900 via-purple-900/20 to-slate-900', accent: 'purple-400', accentBg: 'purple-500', category: 'cool' },
  blue: { name: 'Ocean Blue', primary: 'blue', gradient: 'from-blue-500 to-cyan-500', bg: 'from-slate-900 via-blue-900/20 to-slate-900', accent: 'blue-400', accentBg: 'blue-500', category: 'cool' },
  indigo: { name: 'Deep Indigo', primary: 'indigo', gradient: 'from-indigo-500 to-purple-500', bg: 'from-slate-900 via-indigo-900/20 to-slate-900', accent: 'indigo-400', accentBg: 'indigo-500', category: 'cool' },
  teal: { name: 'Teal Wave', primary: 'teal', gradient: 'from-teal-500 to-cyan-400', bg: 'from-slate-900 via-teal-900/20 to-slate-900', accent: 'teal-400', accentBg: 'teal-500', category: 'cool' },
  slate: { name: 'Steel Gray', primary: 'slate', gradient: 'from-slate-500 to-zinc-400', bg: 'from-slate-900 via-slate-800/30 to-slate-900', accent: 'slate-400', accentBg: 'slate-500', category: 'cool' },

  // === WARM TONES ===
  red: { name: 'PDC Red', primary: 'red', gradient: 'from-red-500 to-orange-500', bg: 'from-slate-900 via-red-900/20 to-slate-900', accent: 'red-400', accentBg: 'red-500', category: 'warm' },
  orange: { name: 'Sunset Orange', primary: 'orange', gradient: 'from-orange-500 to-yellow-500', bg: 'from-slate-900 via-orange-900/20 to-slate-900', accent: 'orange-400', accentBg: 'orange-500', category: 'warm' },
  gold: { name: 'Championship Gold', primary: 'yellow', gradient: 'from-yellow-500 to-amber-500', bg: 'from-slate-900 via-yellow-900/20 to-slate-900', accent: 'yellow-400', accentBg: 'yellow-500', category: 'warm' },
  rose: { name: 'Rose Pink', primary: 'rose', gradient: 'from-rose-500 to-pink-500', bg: 'from-slate-900 via-rose-900/20 to-slate-900', accent: 'rose-400', accentBg: 'rose-500', category: 'warm' },
  amber: { name: 'Amber Glow', primary: 'amber', gradient: 'from-amber-500 to-orange-400', bg: 'from-slate-900 via-amber-900/20 to-slate-900', accent: 'amber-400', accentBg: 'amber-500', category: 'warm' },

  // === NATURAL TONES ===
  green: { name: 'Classic Green', primary: 'green', gradient: 'from-green-500 to-emerald-500', bg: 'from-slate-900 via-green-900/20 to-slate-900', accent: 'green-400', accentBg: 'green-500', category: 'natural' },
  emerald: { name: 'Emerald Forest', primary: 'emerald', gradient: 'from-emerald-500 to-teal-500', bg: 'from-slate-900 via-emerald-900/20 to-slate-900', accent: 'emerald-400', accentBg: 'emerald-500', category: 'natural' },
  lime: { name: 'Electric Lime', primary: 'lime', gradient: 'from-lime-500 to-green-500', bg: 'from-slate-900 via-lime-900/20 to-slate-900', accent: 'lime-400', accentBg: 'lime-500', category: 'natural' },

  // === VIBRANT/NEON ===
  fuchsia: { name: 'Neon Fuchsia', primary: 'fuchsia', gradient: 'from-fuchsia-500 to-pink-500', bg: 'from-slate-900 via-fuchsia-900/20 to-slate-900', accent: 'fuchsia-400', accentBg: 'fuchsia-500', category: 'vibrant' },
  violet: { name: 'Electric Violet', primary: 'violet', gradient: 'from-violet-500 to-purple-500', bg: 'from-slate-900 via-violet-900/20 to-slate-900', accent: 'violet-400', accentBg: 'violet-500', category: 'vibrant' },
  cyan: { name: 'Cyber Cyan', primary: 'cyan', gradient: 'from-cyan-400 to-blue-500', bg: 'from-slate-900 via-cyan-900/20 to-slate-900', accent: 'cyan-400', accentBg: 'cyan-500', category: 'vibrant' },

  // === COMPLEMENTARY PAIRS (opposite on color wheel) ===
  sunset: { name: 'Sunset Blaze', primary: 'orange', gradient: 'from-orange-500 via-red-500 to-pink-500', bg: 'from-slate-900 via-orange-900/20 to-slate-900', accent: 'orange-400', accentBg: 'orange-500', category: 'complementary' },
  aurora: { name: 'Aurora Borealis', primary: 'green', gradient: 'from-green-400 via-cyan-500 to-purple-500', bg: 'from-slate-900 via-cyan-900/20 to-slate-900', accent: 'cyan-400', accentBg: 'cyan-500', category: 'complementary' },
  fire: { name: 'Fire & Ice', primary: 'red', gradient: 'from-red-500 via-orange-500 to-cyan-500', bg: 'from-slate-900 via-red-900/20 to-slate-900', accent: 'red-400', accentBg: 'red-500', category: 'complementary' },

  // === TRIADIC (three colors equally spaced) ===
  rainbow: { name: 'Rainbow Pride', primary: 'red', gradient: 'from-red-500 via-yellow-500 to-blue-500', bg: 'from-slate-900 via-purple-900/20 to-slate-900', accent: 'yellow-400', accentBg: 'yellow-500', category: 'triadic' },
  tropical: { name: 'Tropical Paradise', primary: 'pink', gradient: 'from-pink-500 via-yellow-400 to-cyan-500', bg: 'from-slate-900 via-pink-900/20 to-slate-900', accent: 'pink-400', accentBg: 'pink-500', category: 'triadic' },
};

// Game Instructions
const GAME_INSTRUCTIONS = {
  'x01': {
    title: 'X01 Games (121/301/501)',
    rules: [
      'Start with the chosen score (121, 301, or 501)',
      'Each player throws 3 darts per turn',
      'Subtract your score from the remaining total',
      'You must finish on exactly zero with a DOUBLE',
      'If you go below zero or leave 1, it\'s a BUST (score resets to start of turn)',
      'First player to win the required legs wins the match'
    ],
    tips: [
      'Always leave yourself a double to finish on',
      'Common finishes: 32 (D16), 40 (D20), 36 (D18)',
      'Use the checkout calculator for optimal finish routes'
    ]
  },
  'x01-solo': {
    title: '501 Practice',
    rules: [
      'Practice completing legs of 501 on your own',
      'Same rules as multiplayer - must finish on a double',
      'Track your dart count to measure improvement',
      'Your sessions are saved for progress tracking'
    ],
    tips: [
      'Aim for an average of 60+ per 3 darts',
      'Practice common checkouts like 32, 40, and 36',
      'A 9-dart finish is the perfect game (3 x T20, 3 x T20, T20 T19 D12)'
    ]
  },
  'bobs-27': {
    title: "Bob's 27",
    rules: [
      'Start with 27 points',
      'You have 3 darts at each double (D1 through D20)',
      'Hit the double: ADD the double\'s value per dart hit',
      'Miss all 3 darts: SUBTRACT the double\'s value',
      'If your score goes negative, the game ends',
      'Goal: Finish all 20 doubles with the highest score possible'
    ],
    tips: [
      'Any score over 27 is decent, over 100 is good',
      'The world record is over 1,000 points',
      'Focus on accuracy, not speed',
      'Early doubles (D1-D5) are crucial - don\'t go negative early!'
    ]
  },
  'around-clock': {
    title: 'Around the Clock',
    rules: [
      'Hit each number from 1 to 20 in sequence',
      'Any part of the segment counts (single, double, or treble)',
      'Move to the next number only after hitting the current one',
      'Complete all 20 numbers to finish'
    ],
    tips: [
      'Great for learning the board layout',
      'Focus on consistent accuracy',
      'Try to beat your previous dart count'
    ]
  },
  'doubles': {
    title: 'Doubles Drill',
    rules: [
      'Hit each double from D1 to D20 in sequence',
      'Only doubles count - singles and trebles don\'t advance you',
      'Track your accuracy and total darts thrown',
      'Complete all 20 doubles to finish'
    ],
    tips: [
      'Essential practice for game finishes',
      'Focus on your throwing action, not speed',
      'D16 and D20 are the most important game doubles'
    ]
  },
  'trebles': {
    title: 'Treble 20 Grind',
    rules: [
      'Aim for treble 20 (T20 = 60 points) repeatedly',
      'Track your hit rate and accuracy',
      'Build muscle memory for the scoring treble',
      'Session ends when you choose to stop'
    ],
    tips: [
      'T20 is the most important scoring bed',
      'Pros hit T20 at 40-50% accuracy',
      'Focus on a consistent, repeatable throw'
    ]
  },
  'random': {
    title: 'Random Targets',
    rules: [
      'A random segment and multiplier is shown',
      'Hit the exact target to score a hit',
      'New random target appears after each hit',
      'Great for overall board accuracy training'
    ],
    tips: [
      'Tests your knowledge of the whole board',
      'Good for adapting to different game situations',
      'Don\'t rush - accuracy over speed'
    ]
  },
  'ton-plus': {
    title: '100+ Challenge',
    rules: [
      'Score 100 or more in each 3-dart visit',
      'Track consecutive tons (100+) scored',
      'A "ton" is 100+, "ton-40" is 140+, "ton-80" is 180',
      'Session tracks your scoring consistency'
    ],
    tips: [
      'Aim for T20 area consistently',
      'T20 + T20 + S20 = 140 (ton-40)',
      '180 = T20 + T20 + T20 (maximum score)'
    ]
  }
};

// Storage helper using localStorage
const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? { value: item } : null;
    } catch (e) {
      console.error('Storage get error:', e);
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.error('Storage set error:', e);
    }
  },
  delete: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Storage delete error:', e);
    }
  }
};

// Text Input Component that doesn't close keyboard
const TextInput = ({ value, onChange, placeholder, className, type = 'text', min, max, inputMode }) => {
  const [localValue, setLocalValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <input
      ref={inputRef}
      type={type}
      inputMode={inputMode}
      min={min}
      max={max}
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={() => onChange(localValue)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onChange(localValue);
          inputRef.current?.blur();
        }
      }}
      placeholder={placeholder}
      className={className}
    />
  );
};

// Instructions Modal Component
const InstructionsModal = ({ game, onClose, currentTheme }) => {
  const instructions = GAME_INSTRUCTIONS[game];
  if (!instructions) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl p-5 w-full max-w-md max-h-[85vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Info size={20} className={`text-${currentTheme.accent}`} />
            {instructions.title}
          </h3>
          <button onClick={onClose} className="text-white/60 p-1"><X size={24} /></button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-white/80 font-semibold mb-2 flex items-center gap-2">
              <Target size={16} /> How to Play
            </h4>
            <ul className="space-y-2">
              {instructions.rules.map((rule, i) => (
                <li key={i} className="flex gap-2 text-white/70 text-sm">
                  <span className={`text-${currentTheme.accent} font-bold`}>{i + 1}.</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`p-4 rounded-xl bg-gradient-to-br ${currentTheme.gradient}/10 border border-white/10`}>
            <h4 className="text-white/80 font-semibold mb-2 flex items-center gap-2">
              <Star size={16} className="text-yellow-400" /> Pro Tips
            </h4>
            <ul className="space-y-2">
              {instructions.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-white/60 text-sm">
                  <span className="text-yellow-400">*</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          onClick={onClose}
          className={`w-full mt-4 py-3 rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white font-bold`}
        >
          Got it!
        </button>
      </div>
    </div>
  );
};

export default function DartsCompanion() {
  const [activeTab, setActiveTab] = useState('play');
  const [theme, setTheme] = useState('purple');
  const [showSettings, setShowSettings] = useState(false);
  const [showInstructions, setShowInstructions] = useState(null);
  const [checkoutScore, setCheckoutScore] = useState('');
  const [showAllRoutes, setShowAllRoutes] = useState(false);

  // All game/session data
  const [sessions, setSessions] = useState([]);
  const [gameHistory, setGameHistory] = useState([]);
  const [playerStats, setPlayerStats] = useState({});

  // Current game state
  const [gameSetup, setGameSetup] = useState(null);
  const [game, setGame] = useState(null);
  const [showCoinToss, setShowCoinToss] = useState(false);
  const [coinResult, setCoinResult] = useState(null);
  const [coinFlipping, setCoinFlipping] = useState(false);

  // Dart input state
  const [currentDarts, setCurrentDarts] = useState([]);
  const [selectedMultiplier, setSelectedMultiplier] = useState('S');
  const [inputMode, setInputMode] = useState('darts');
  const [keypadValue, setKeypadValue] = useState('');

  // Practice state
  const [practiceMode, setPracticeMode] = useState(null);
  const [practiceSession, setPracticeSession] = useState(null);
  const [practiceThrows, setPracticeThrows] = useState([]);
  const [practiceScore, setPracticeScore] = useState(null);
  const [practiceTarget, setPracticeTarget] = useState(null);
  const [bobScore, setBobScore] = useState(27);
  const [currentDouble, setCurrentDouble] = useState(1);

  const currentTheme = THEMES[theme];

  // Load/Save
  useEffect(() => {
    const load = () => {
      try {
        const r1 = storage.get('darts-data-v3');
        if (r1?.value) {
          const data = JSON.parse(r1.value);
          setSessions(data.sessions || []);
          setGameHistory(data.gameHistory || []);
          setPlayerStats(data.playerStats || {});
          setTheme(data.theme || 'purple');
        }
        const r2 = storage.get('darts-current-game');
        if (r2?.value) setGame(JSON.parse(r2.value));
      } catch (e) { console.log('Load error:', e); }
    };
    load();
  }, []);

  const saveData = (newSessions = sessions, newHistory = gameHistory, newStats = playerStats, newTheme = theme) => {
    setSessions(newSessions);
    setGameHistory(newHistory);
    setPlayerStats(newStats);
    try {
      storage.set('darts-data-v3', JSON.stringify({
        sessions: newSessions,
        gameHistory: newHistory,
        playerStats: newStats,
        theme: newTheme,
      }));
    } catch (e) {}
  };

  const saveGame = (g) => {
    setGame(g);
    try {
      if (g) storage.set('darts-current-game', JSON.stringify(g));
      else storage.delete('darts-current-game');
    } catch (e) {}
  };

  const getCheckout = (score) => CHECKOUTS[score] || null;

  // Calculate dart value
  const getDartValue = (segment, multiplier) => {
    if (multiplier === 'miss') return 0;
    if (multiplier === 'Bull') return 25;
    if (multiplier === 'D25') return 50;
    return segment * (multiplier === 'S' ? 1 : multiplier === 'D' ? 2 : 3);
  };

  // Format dart for display
  const formatDart = (dart) => {
    if (!dart) return '';
    if (dart.multiplier === 'miss') return 'MISS';
    if (dart.multiplier === 'Bull') return '25';
    if (dart.multiplier === 'D25') return 'D25';
    return `${dart.multiplier === 'S' ? '' : dart.multiplier}${dart.segment}`;
  };

  // ==================== COIN TOSS ====================

  const flipCoin = () => {
    setCoinFlipping(true);
    setCoinResult(null);
    setTimeout(() => {
      // Use crypto for better randomness
      const array = new Uint32Array(1);
      crypto.getRandomValues(array);
      const result = array[0] % 2; // 0 or 1
      setCoinResult(result);
      setCoinFlipping(false);
    }, 1500);
  };

  const CoinTossModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm text-center">
        <h3 className="text-xl font-bold text-white mb-4">Coin Toss</h3>
        <p className="text-white/60 mb-4">Who throws first?</p>

        <div className="mb-6">
          <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${currentTheme.gradient} flex items-center justify-center ${coinFlipping ? 'animate-spin' : ''}`}>
            <Coins size={40} className="text-white" />
          </div>
        </div>

        {coinResult === null ? (
          <button onClick={flipCoin} disabled={coinFlipping} className={`w-full py-3 rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white font-bold disabled:opacity-50`}>
            {coinFlipping ? 'Flipping...' : 'Flip Coin'}
          </button>
        ) : (
          <div className="space-y-3">
            <div className={`p-4 rounded-xl bg-${currentTheme.accentBg}/20 border border-${currentTheme.accentBg}/50`}>
              <div className="text-2xl font-bold text-white">{gameSetup?.player1Name && gameSetup?.player2Name ? (coinResult === 0 ? gameSetup.player1Name : gameSetup.player2Name) : `Player ${coinResult + 1}`}</div>
              <div className="text-white/60">throws first!</div>
            </div>
            <button onClick={() => { setShowCoinToss(false); startGameWithPlayer(coinResult); }} className={`w-full py-3 rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white font-bold`}>
              Start Game
            </button>
          </div>
        )}

        <button onClick={() => setShowCoinToss(false)} className="mt-3 text-white/50 text-sm">Cancel</button>
      </div>
    </div>
  );

  // ==================== GAME FUNCTIONS ====================

  const startGameWithPlayer = (firstPlayer) => {
    const g = {
      id: Date.now(),
      type: gameSetup.type,
      startingScore: gameSetup.startingScore,
      players: [
        { name: gameSetup.player1Name || 'Player 1', score: gameSetup.startingScore, history: [], legsWon: 0, setsWon: 0, stats: { darts: 0, scores: [], checkoutAttempts: 0, checkoutHits: 0, tons: 0, ton40s: 0, ton80s: 0 } },
        { name: gameSetup.player2Name || 'Player 2', score: gameSetup.startingScore, history: [], legsWon: 0, setsWon: 0, stats: { darts: 0, scores: [], checkoutAttempts: 0, checkoutHits: 0, tons: 0, ton40s: 0, ton80s: 0 } },
      ],
      currentPlayer: firstPlayer,
      legsToWin: gameSetup.legs,
      setsToWin: gameSetup.sets || 1,
      currentLeg: 1,
      currentSet: 1,
      winner: null,
      startTime: new Date().toISOString(),
    };
    saveGame(g);
    setGameSetup(null);
    setCurrentDarts([]);
    setKeypadValue('');
  };

  // Calculate live remaining score
  const getLiveScore = () => {
    if (!game) return 0;
    const p = game.players[game.currentPlayer];
    const thrown = currentDarts.reduce((sum, d) => sum + d.value, 0);
    return p.score - thrown;
  };

  // Add a dart
  const addDart = (segment, multiplier) => {
    if (currentDarts.length >= 3) return;

    const value = getDartValue(segment, multiplier);
    const dart = { segment, multiplier, value };

    // Check for bust
    const newLive = getLiveScore() - value;
    if (newLive < 0 || newLive === 1) {
      setCurrentDarts([...currentDarts, { ...dart, bust: true }]);
      return;
    }

    setCurrentDarts([...currentDarts, dart]);
  };

  // Remove last dart
  const removeDart = () => {
    setCurrentDarts(prev => prev.slice(0, -1));
  };

  // Submit the current turn
  const submitTurn = (forceBust = false) => {
    if (!game || game.winner !== null) return;
    if (currentDarts.length === 0 && !forceBust) return;

    const g = JSON.parse(JSON.stringify(game));
    const p = g.players[g.currentPlayer];

    const totalScore = currentDarts.reduce((sum, d) => sum + d.value, 0);
    const hasBust = forceBust || currentDarts.some(d => d.bust);
    const lastDart = currentDarts[currentDarts.length - 1];
    const isCheckout = !hasBust && (p.score - totalScore === 0) && lastDart && (lastDart.multiplier === 'D' || lastDart.multiplier === 'D25');

    p.stats.darts += currentDarts.length || 3;
    if (!hasBust) {
      p.stats.scores.push(totalScore);
      if (totalScore >= 100) p.stats.tons++;
      if (totalScore >= 140) p.stats.ton40s++;
      if (totalScore === 180) p.stats.ton80s++;
    }

    if (hasBust) {
      p.history.push({ darts: currentDarts, score: 0, bust: true, actual: totalScore });
    } else if (isCheckout) {
      p.score = 0;
      p.history.push({ darts: currentDarts, score: totalScore, checkout: true });
      p.stats.checkoutAttempts++;
      p.stats.checkoutHits++;
      p.legsWon++;

      if (p.legsWon >= g.legsToWin) {
        g.winner = g.currentPlayer;
      } else {
        resetLeg(g);
      }
    } else {
      p.score -= totalScore;
      p.history.push({ darts: currentDarts, score: totalScore });
      if (p.score + totalScore <= 170) p.stats.checkoutAttempts++;
    }

    if (!isCheckout && g.winner === null) {
      g.currentPlayer = g.currentPlayer === 0 ? 1 : 0;
    }

    saveGame(g);
    setCurrentDarts([]);
    setKeypadValue('');
  };

  const resetLeg = (g) => {
    g.currentLeg++;
    g.players.forEach(pl => {
      pl.score = g.startingScore;
      pl.history = [];
    });
    g.currentPlayer = g.currentLeg % 2 === 0 ? 1 : 0;
  };

  // Quick score submit
  const submitQuickScore = (score) => {
    if (!game || game.winner !== null) return;

    const g = JSON.parse(JSON.stringify(game));
    const p = g.players[g.currentPlayer];
    const newScore = p.score - score;
    const canCheckout = p.score <= 170 && getCheckout(p.score);

    p.stats.darts += 3;

    if (newScore < 0 || newScore === 1) {
      p.history.push({ score: 0, bust: true, actual: score });
    } else if (newScore === 0 && canCheckout) {
      p.score = 0;
      p.history.push({ score, checkout: true });
      p.stats.scores.push(score);
      p.stats.checkoutAttempts++;
      p.stats.checkoutHits++;
      p.legsWon++;

      if (p.legsWon >= g.legsToWin) {
        g.winner = g.currentPlayer;
      } else {
        resetLeg(g);
      }
    } else {
      p.score = newScore;
      p.history.push({ score });
      p.stats.scores.push(score);
      if (score >= 100) p.stats.tons++;
      if (score >= 140) p.stats.ton40s++;
      if (score === 180) p.stats.ton80s++;
    }

    if (newScore !== 0 && g.winner === null) {
      g.currentPlayer = g.currentPlayer === 0 ? 1 : 0;
    }

    saveGame(g);
  };

  // Undo
  const undoTurn = () => {
    if (!game) return;
    const g = JSON.parse(JSON.stringify(game));
    const prev = g.currentPlayer === 0 ? 1 : 0;
    const p = g.players[prev];

    if (p.history.length > 0) {
      const last = p.history.pop();
      if (!last.bust && !last.checkout) p.score += last.score;
      g.currentPlayer = prev;
      saveGame(g);
    }
  };

  // Calculate player average
  const getAverage = (player) => {
    if (!player.stats.scores.length) return '0.00';
    return (player.stats.scores.reduce((a, b) => a + b, 0) / player.stats.scores.length).toFixed(2);
  };

  // Get checkout percentage
  const getCheckoutPct = (player) => {
    if (!player.stats.checkoutAttempts) return '0';
    return ((player.stats.checkoutHits / player.stats.checkoutAttempts) * 100).toFixed(0);
  };

  // ==================== PRACTICE MODES ====================

  const practiceModes = [
    { id: 'x01-solo', name: '501 Practice', icon: Trophy, desc: 'Track your best legs', color: 'from-yellow-500 to-amber-500' },
    { id: 'bobs-27', name: "Bob's 27", icon: Flame, desc: 'Classic doubles practice', color: 'from-red-500 to-orange-500' },
    { id: 'around-clock', name: 'Around the Clock', icon: Clock, desc: 'Hit 1-20 in sequence', color: 'from-blue-500 to-cyan-500' },
    { id: 'doubles', name: 'Doubles Drill', icon: Target, desc: 'Master your finishes', color: 'from-green-500 to-emerald-500' },
    { id: 'trebles', name: 'Treble 20 Grind', icon: Zap, desc: 'Build scoring power', color: 'from-purple-500 to-pink-500' },
    { id: 'random', name: 'Random Targets', icon: Crosshair, desc: 'Test accuracy', color: 'from-indigo-500 to-violet-500' },
    { id: 'ton-plus', name: '100+ Challenge', icon: Star, desc: 'Score tons consistently', color: 'from-amber-500 to-yellow-500' },
  ];

  const startPractice = (mode) => {
    setPracticeMode(mode);
    setPracticeThrows([]);
    setPracticeSession({ id: Date.now(), mode: mode.id, startTime: new Date().toISOString() });
    setCurrentDarts([]);

    switch (mode.id) {
      case 'x01-solo': setPracticeScore(501); break;
      case 'bobs-27': setBobScore(27); setCurrentDouble(1); break;
      case 'around-clock': setPracticeTarget({ number: 1, type: 'any' }); break;
      case 'doubles': setPracticeTarget({ number: 1, type: 'D' }); break;
      case 'trebles': setPracticeTarget({ number: 20, type: 'T' }); break;
      case 'random': setPracticeTarget({ number: Math.floor(Math.random() * 20) + 1, type: ['S', 'D', 'T'][Math.floor(Math.random() * 3)] }); break;
      case 'ton-plus': setPracticeScore(0); break;
    }
  };

  const recordPracticeThrow = (segment, multiplier) => {
    const value = getDartValue(segment, multiplier);
    const dart = { segment, multiplier, value, timestamp: Date.now() };
    const mode = practiceMode.id;
    let hit = false;

    if (mode === 'around-clock') {
      hit = segment === practiceTarget.number && multiplier !== 'miss';
      if (hit && practiceTarget.number < 20) {
        setPracticeTarget({ number: practiceTarget.number + 1, type: 'any' });
      } else if (hit) {
        endPractice([...practiceThrows, { ...dart, hit }]);
        return;
      }
    } else if (mode === 'doubles') {
      hit = segment === practiceTarget.number && multiplier === 'D';
      if (hit && practiceTarget.number < 20) {
        setPracticeTarget({ number: practiceTarget.number + 1, type: 'D' });
      } else if (hit) {
        endPractice([...practiceThrows, { ...dart, hit }]);
        return;
      }
    } else if (mode === 'trebles') {
      hit = segment === 20 && multiplier === 'T';
    } else if (mode === 'random') {
      hit = segment === practiceTarget.number && multiplier === practiceTarget.type;
      if (hit) setPracticeTarget({ number: Math.floor(Math.random() * 20) + 1, type: ['S', 'D', 'T'][Math.floor(Math.random() * 3)] });
    } else if (mode === 'x01-solo') {
      const newScore = practiceScore - value;
      if (newScore === 0 && (multiplier === 'D' || multiplier === 'D25')) {
        setPracticeScore(0);
        endPractice([...practiceThrows, { ...dart, hit: true }]);
        return;
      } else if (newScore > 1) {
        setPracticeScore(newScore);
        hit = true;
      }
    }

    setPracticeThrows([...practiceThrows, { ...dart, hit }]);
  };

  const submitBobsRound = () => {
    const doublesHit = currentDarts.filter(d => d.multiplier === 'D' && d.segment === currentDouble).length;
    let newScore = bobScore;

    if (doublesHit === 0) {
      newScore -= currentDouble * 2;
    } else {
      newScore += doublesHit * currentDouble * 2;
    }

    setBobScore(newScore);
    setPracticeThrows([...practiceThrows, { double: currentDouble, darts: [...currentDarts], doublesHit, scoreChange: newScore - bobScore }]);

    if (newScore < 0 || currentDouble === 20) {
      endPractice([...practiceThrows, { double: currentDouble, darts: [...currentDarts], doublesHit, finalScore: newScore }]);
    } else {
      setCurrentDouble(currentDouble + 1);
    }
    setCurrentDarts([]);
  };

  const endPractice = (finalThrows = practiceThrows) => {
    if (practiceSession && finalThrows.length > 0) {
      const completed = {
        ...practiceSession,
        endTime: new Date().toISOString(),
        throws: finalThrows,
        finalScore: practiceMode.id === 'bobs-27' ? bobScore : practiceScore,
      };
      saveData([completed, ...sessions], gameHistory, playerStats, theme);
    }
    setPracticeMode(null);
    setPracticeSession(null);
    setPracticeThrows([]);
    setPracticeTarget(null);
    setPracticeScore(null);
    setBobScore(27);
    setCurrentDouble(1);
    setCurrentDarts([]);
  };

  // ==================== STATS ====================

  const overallStats = useMemo(() => {
    const allThrows = sessions.flatMap(s => s.throws || []);
    const hits = allThrows.filter(t => t.hit).length;
    const doubles = allThrows.filter(t => t.multiplier === 'D');
    const trebles = allThrows.filter(t => t.multiplier === 'T');

    return {
      totalSessions: sessions.length,
      totalThrows: allThrows.length,
      accuracy: allThrows.length > 0 ? ((hits / allThrows.length) * 100).toFixed(1) : 0,
      doublesHit: doubles.filter(t => t.hit).length,
      doublesAttempted: doubles.length,
      treblesHit: trebles.filter(t => t.hit).length,
      treblesAttempted: trebles.length,
      bestBobs27: Math.max(...sessions.filter(s => s.mode === 'bobs-27').map(s => s.finalScore || 0), 0),
    };
  }, [sessions]);

  // ==================== COMPONENTS ====================

  const DartInput = ({ onSubmit, liveScore, showBustMiss = true }) => {
    const isBusted = currentDarts.some(d => d.bust);

    return (
      <div className="space-y-2">
        {/* Live score display */}
        {liveScore !== null && (
          <div className={`p-3 rounded-xl text-center ${isBusted ? 'bg-red-500/20' : 'bg-white/5'}`}>
            <div className="text-white/50 text-xs mb-1">
              {isBusted ? 'BUST!' : currentDarts.length === 0 ? 'Remaining' : 'After this turn'}
            </div>
            <div className={`text-3xl font-black ${isBusted ? 'text-red-400' : 'text-white'}`}>
              {isBusted ? 'BUST' : liveScore}
            </div>
            {liveScore <= 170 && liveScore >= 2 && !isBusted && getCheckout(liveScore) && (
              <div className="text-green-400 text-xs mt-1 font-medium">{getCheckout(liveScore).pdc.join(' \u2192 ')}</div>
            )}
          </div>
        )}

        {/* Current darts */}
        <div className="flex items-center gap-2 p-2 rounded-xl bg-white/5 min-h-[56px]">
          {[0, 1, 2].map(i => (
            <div key={i} className={`flex-1 py-2.5 rounded-lg text-center font-bold text-sm ${
              currentDarts[i]?.bust ? 'bg-red-500/30 text-red-400' :
              currentDarts[i] ? 'bg-white/20 text-white' :
              i === currentDarts.length ? 'border-2 border-dashed border-white/30 text-white/30' :
              'bg-white/5 text-white/20'
            }`}>
              {currentDarts[i] ? formatDart(currentDarts[i]) : `D${i + 1}`}
            </div>
          ))}
          <div className="w-16 text-right">
            <div className="text-xl font-black text-white">{currentDarts.reduce((s, d) => s + d.value, 0)}</div>
          </div>
          {currentDarts.length > 0 && (
            <button onClick={removeDart} className="p-2 rounded-lg bg-white/10 active:bg-white/20">
              <Undo2 size={16} className="text-white/60" />
            </button>
          )}
        </div>

        {/* Multiplier buttons */}
        <div className="flex gap-2">
          {[
            { id: 'S', label: 'Single', color: 'bg-blue-500' },
            { id: 'D', label: 'Double', color: 'bg-green-500' },
            { id: 'T', label: 'Treble', color: 'bg-red-500' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setSelectedMultiplier(m.id)}
              disabled={currentDarts.length >= 3 || isBusted}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all disabled:opacity-30 ${
                selectedMultiplier === m.id ? `${m.color} text-white` : 'bg-white/10 text-white/60'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Number grid */}
        <div className="grid grid-cols-5 gap-1.5">
          {SEGMENTS_SORTED.map(n => (
            <button
              key={n}
              onClick={() => addDart(n, selectedMultiplier)}
              disabled={currentDarts.length >= 3 || isBusted}
              className={`py-3 rounded-lg font-bold text-base active:scale-95 transition-transform disabled:opacity-30 ${
                practiceTarget?.number === n ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white active:bg-white/20'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Bull, Miss, Bust */}
        <div className="grid grid-cols-4 gap-2">
          <button onClick={() => addDart(25, 'Bull')} disabled={currentDarts.length >= 3 || isBusted} className="py-3 rounded-xl bg-amber-600 text-white font-bold active:bg-amber-500 disabled:opacity-30">25</button>
          <button onClick={() => addDart(25, 'D25')} disabled={currentDarts.length >= 3 || isBusted} className="py-3 rounded-xl bg-amber-500 text-white font-bold active:bg-amber-400 disabled:opacity-30">D25</button>
          <button onClick={() => addDart(0, 'miss')} disabled={currentDarts.length >= 3 || isBusted} className="py-3 rounded-xl bg-gray-600 text-white font-bold active:bg-gray-500 disabled:opacity-30">Miss</button>
          {showBustMiss && (
            <button onClick={() => { setCurrentDarts([]); submitTurn(true); }} className="py-3 rounded-xl bg-red-500/30 text-red-400 font-bold active:bg-red-500/40">Bust</button>
          )}
        </div>

        {/* Submit button */}
        <button
          onClick={() => onSubmit ? onSubmit() : submitTurn()}
          disabled={currentDarts.length === 0}
          className={`w-full py-4 rounded-xl font-bold text-lg disabled:opacity-30 ${
            isBusted ? 'bg-red-500 text-white' :
            liveScore === 0 ? 'bg-green-500 text-white' :
            `bg-gradient-to-r ${currentTheme.gradient} text-white`
          }`}
        >
          {isBusted ? 'Submit Bust' : liveScore === 0 ? 'Checkout!' : `Submit ${currentDarts.reduce((s, d) => s + d.value, 0)}`}
        </button>
      </div>
    );
  };

  const QuickScoreInput = () => {
    const p = game?.players[game.currentPlayer];
    const canCheckout = p?.score <= 170 && getCheckout(p?.score);

    return (
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-2">
          {[180, 140, 100, 60].map(s => (
            <button key={s} onClick={() => submitQuickScore(s)} className={`py-4 rounded-xl font-black text-xl active:scale-95 ${
              s === 180 ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-black' :
              s === p?.score && canCheckout ? 'bg-green-500 text-white ring-2 ring-green-300' : 'bg-white/10 text-white'
            }`}>{s}</button>
          ))}
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {[137, 134, 131, 127, 125, 121, 99, 97, 95, 85, 81, 77, 57, 54, 45, 41, 26, 22].map(s => (
            <button key={s} onClick={() => submitQuickScore(s)} className={`py-2.5 rounded-lg font-bold text-sm active:scale-95 ${
              s === p?.score && canCheckout ? 'bg-green-500 text-white' : 'bg-white/10 text-white'
            }`}>{s}</button>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {[20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 5, 3, 1].map(s => (
            <button key={s} onClick={() => submitQuickScore(s)} className={`py-2 rounded-lg font-medium text-sm ${
              s === p?.score && canCheckout ? 'bg-green-500 text-white' : 'bg-white/5 text-white/70'
            }`}>{s}</button>
          ))}
        </div>
        <button onClick={() => submitQuickScore(0)} className="w-full py-3 rounded-xl bg-red-500/20 text-red-400 font-bold">No Score / Bust</button>
      </div>
    );
  };

  const KeypadInput = () => {
    const p = game?.players[game.currentPlayer];
    const canCheckout = p?.score <= 170 && getCheckout(p?.score);
    const enteredScore = parseInt(keypadValue) || 0;
    const wouldCheckout = enteredScore === p?.score && canCheckout;
    const wouldBust = p?.score - enteredScore < 0 || p?.score - enteredScore === 1;

    const handleKeypadPress = (val) => {
      if (val === 'clear') {
        setKeypadValue('');
      } else if (val === 'back') {
        setKeypadValue(prev => prev.slice(0, -1));
      } else {
        const newVal = keypadValue + val;
        if (parseInt(newVal) <= 180) {
          setKeypadValue(newVal);
        }
      }
    };

    const handleSubmit = () => {
      if (keypadValue) {
        submitQuickScore(parseInt(keypadValue) || 0);
        setKeypadValue('');
      }
    };

    return (
      <div className="space-y-2">
        {/* Score display */}
        <div className={`p-4 rounded-xl text-center ${wouldBust && keypadValue ? 'bg-red-500/20' : wouldCheckout ? 'bg-green-500/20' : 'bg-white/10'}`}>
          <div className="text-white/50 text-xs mb-1">
            {wouldBust && keypadValue ? 'BUST!' : wouldCheckout ? 'CHECKOUT!' : 'Enter Score'}
          </div>
          <div className={`text-4xl font-black min-h-[48px] ${wouldBust && keypadValue ? 'text-red-400' : wouldCheckout ? 'text-green-400' : 'text-white'}`}>
            {keypadValue || '0'}
          </div>
          {keypadValue && !wouldBust && (
            <div className="text-white/40 text-sm mt-1">
              Leaves: {p?.score - enteredScore}
              {p?.score - enteredScore <= 170 && p?.score - enteredScore >= 2 && getCheckout(p?.score - enteredScore) && (
                <span className="text-green-400 ml-2">({getCheckout(p?.score - enteredScore).pdc.join(' ')})</span>
              )}
            </div>
          )}
        </div>

        {/* Keypad grid */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <button
              key={n}
              onClick={() => handleKeypadPress(n.toString())}
              className="py-5 rounded-xl bg-white/10 text-white font-bold text-2xl active:bg-white/20 active:scale-95 transition-all"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleKeypadPress('clear')}
            className="py-5 rounded-xl bg-red-500/20 text-red-400 font-bold active:bg-red-500/30"
          >
            C
          </button>
          <button
            onClick={() => handleKeypadPress('0')}
            className="py-5 rounded-xl bg-white/10 text-white font-bold text-2xl active:bg-white/20"
          >
            0
          </button>
          <button
            onClick={() => handleKeypadPress('back')}
            className="py-5 rounded-xl bg-white/10 text-white/60 active:bg-white/20 flex items-center justify-center"
          >
            <Delete size={24} />
          </button>
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={!keypadValue}
          className={`w-full py-4 rounded-xl font-bold text-xl disabled:opacity-30 transition-all ${
            wouldBust ? 'bg-red-500 text-white' :
            wouldCheckout ? 'bg-green-500 text-white' :
            `bg-gradient-to-r ${currentTheme.gradient} text-white`
          }`}
        >
          {wouldBust ? 'Submit Bust' : wouldCheckout ? 'Checkout!' : 'Submit Score'}
        </button>

        {/* Quick bust button */}
        <button
          onClick={() => submitQuickScore(0)}
          className="w-full py-3 rounded-xl bg-red-500/20 text-red-400 font-bold"
        >
          No Score / Bust
        </button>
      </div>
    );
  };

  const SettingsModal = () => {
    const categories = [
      { id: 'cool', name: 'Cool Tones', icon: '❄️' },
      { id: 'warm', name: 'Warm Tones', icon: '🔥' },
      { id: 'natural', name: 'Natural', icon: '🌿' },
      { id: 'vibrant', name: 'Vibrant', icon: '✨' },
      { id: 'complementary', name: 'Complementary', icon: '🎨' },
      { id: 'triadic', name: 'Triadic', icon: '🌈' },
    ];

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-slate-800 rounded-2xl p-5 w-full max-w-md max-h-[85vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Settings</h3>
            <button onClick={() => setShowSettings(false)} className="text-white/60"><X size={24} /></button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-white/60 text-sm mb-3 block">Choose Theme</label>

              {categories.map(cat => {
                const catThemes = Object.entries(THEMES).filter(([_, t]) => t.category === cat.id);
                if (catThemes.length === 0) return null;

                return (
                  <div key={cat.id} className="mb-4">
                    <div className="text-white/40 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                      <span>{cat.icon}</span> {cat.name}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {catThemes.map(([key, t]) => (
                        <button
                          key={key}
                          onClick={() => { setTheme(key); saveData(sessions, gameHistory, playerStats, key); }}
                          className={`p-2.5 rounded-xl border-2 transition-all flex items-center gap-2 ${
                            theme === key ? 'border-white/50 bg-white/10' : 'border-white/10 bg-white/5'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${t.gradient}`} />
                          <span className="text-white text-sm truncate flex-1">{t.name}</span>
                          {theme === key && <span className="text-green-400 text-xs">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => { if (confirm('Clear ALL data?')) { saveData([], [], {}, theme); saveGame(null); }}}
              className="w-full py-3 rounded-xl bg-red-500/20 text-red-400 font-medium"
            >
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ==================== MAIN VIEWS ====================

  const GameView = () => {
    if (!game) return null;

    const p1 = game.players[0];
    const p2 = game.players[1];
    const current = game.players[game.currentPlayer];
    const liveScore = getLiveScore();

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-white/50 text-sm">{game.startingScore} - Leg {game.currentLeg}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowInstructions('x01')} className="p-2 rounded-lg bg-white/10 text-white/60"><HelpCircle size={18} /></button>
            <button onClick={undoTurn} className="p-2 rounded-lg bg-white/10 text-white/60"><Undo2 size={18} /></button>
            <button onClick={() => saveGame(null)} className="p-2 rounded-lg bg-red-500/20 text-red-400"><X size={18} /></button>
          </div>
        </div>

        {game.winner !== null && (
          <div className={`p-6 rounded-2xl bg-gradient-to-br ${currentTheme.gradient}/30 border border-white/20 text-center`}>
            <Crown size={48} className="text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{game.players[game.winner].name} Wins!</div>
            <div className="text-white/60">{p1.legsWon} - {p2.legsWon}</div>
            <div className="flex gap-2 mt-4 justify-center">
              <button onClick={() => startGameWithPlayer(0)} className={`px-4 py-2 rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white font-bold`}>
                <RefreshCw size={16} className="inline mr-2" />Rematch
              </button>
              <button onClick={() => saveGame(null)} className="px-4 py-2 rounded-xl bg-white/10 text-white">New</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          {[p1, p2].map((p, i) => (
            <div key={i} className={`p-3 rounded-2xl transition-all ${
              game.currentPlayer === i && !game.winner ? `bg-gradient-to-br ${currentTheme.gradient}/40 ring-2 ring-white/30` : 'bg-white/5'
            }`}>
              <div className="flex justify-between items-start mb-1">
                <span className={`text-sm font-medium truncate ${game.currentPlayer === i ? 'text-white' : 'text-white/50'}`}>{p.name}</span>
                <span className="text-xs text-white/40">{p.legsWon}L</span>
              </div>
              <div className="text-4xl font-black text-white">{p.score}</div>
              <div className="flex gap-2 mt-1 text-xs text-white/40">
                <span>Avg: {getAverage(p)}</span>
                <span>{getCheckoutPct(p)}%CO</span>
              </div>
              {p.score <= 170 && p.score >= 2 && getCheckout(p.score) && game.currentPlayer === i && (
                <div className="text-xs text-green-400 mt-1 font-medium">{getCheckout(p.score).pdc.join(' \u2192 ')}</div>
              )}
              {p.stats.ton80s > 0 && <span className="px-1.5 py-0.5 rounded bg-yellow-500/30 text-yellow-400 text-xs font-bold">{p.stats.ton80s}x180</span>}
            </div>
          ))}
        </div>

        <div className="flex gap-1 overflow-x-auto py-1 min-h-[24px] hide-scrollbar">
          {current.history.slice(-6).map((h, i) => (
            <span key={i} className={`px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${
              h.bust ? 'bg-red-500/30 text-red-400' : h.checkout ? 'bg-green-500/30 text-green-400' : 'bg-white/10 text-white/60'
            }`}>{h.bust ? 'BUST' : h.score}</span>
          ))}
        </div>

        {game.winner === null && (
          <>
            <div className="flex gap-1 p-1 bg-white/5 rounded-xl">
              {[{ id: 'darts', label: '3 Darts' }, { id: 'keypad', label: 'Keypad' }, { id: 'quick', label: 'Quick' }].map(m => (
                <button key={m.id} onClick={() => { setInputMode(m.id); setCurrentDarts([]); setKeypadValue(''); }} className={`flex-1 py-2 rounded-lg text-sm font-medium ${inputMode === m.id ? `bg-gradient-to-r ${currentTheme.gradient} text-white` : 'text-white/50'}`}>{m.label}</button>
              ))}
            </div>
            {inputMode === 'darts' && <DartInput liveScore={liveScore} />}
            {inputMode === 'keypad' && <KeypadInput />}
            {inputMode === 'quick' && <QuickScoreInput />}
          </>
        )}
      </div>
    );
  };

  const PracticeView = () => {
    if (!practiceMode) {
      return (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-white">Practice & Challenges</h2>
          {practiceModes.map(mode => (
            <div key={mode.id} className="relative">
              <button onClick={() => startPractice(mode)} className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 active:bg-white/10 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center`}>
                  <mode.icon size={24} className="text-white" />
                </div>
                <div className="text-left flex-1">
                  <div className="text-white font-semibold">{mode.name}</div>
                  <div className="text-white/50 text-sm">{mode.desc}</div>
                </div>
                <ChevronRight size={20} className="text-white/30" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setShowInstructions(mode.id); }}
                className="absolute top-3 right-12 p-2 rounded-lg hover:bg-white/10"
              >
                <HelpCircle size={18} className="text-white/40" />
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (practiceMode.id === 'bobs-27') {
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Bob's 27</h2>
              <span className="text-white/50 text-sm">Target: D{currentDouble}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowInstructions('bobs-27')} className="p-2 rounded-lg bg-white/10 text-white/60"><HelpCircle size={18} /></button>
              <button onClick={() => endPractice()} className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 font-medium">End</button>
            </div>
          </div>

          <div className={`p-5 rounded-2xl text-center ${bobScore < 0 ? 'bg-red-500/20' : 'bg-gradient-to-br from-amber-500/20 to-yellow-500/20'} border border-white/10`}>
            <div className="text-white/50 text-sm mb-1">Score</div>
            <div className={`text-5xl font-black ${bobScore < 0 ? 'text-red-400' : 'text-white'}`}>{bobScore}</div>
            <div className="text-white/50 text-sm mt-2">Hit D{currentDouble} = +{currentDouble * 2} per hit</div>
            <div className="text-white/40 text-xs">Miss all 3 = -{currentDouble * 2}</div>
          </div>

          <DartInput onSubmit={submitBobsRound} liveScore={null} showBustMiss={false} />
        </div>
      );
    }

    if (practiceMode.id === 'x01-solo') {
      const currentLiveScore = practiceScore - currentDarts.reduce((s, d) => s + d.value, 0);

      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">501 Practice</h2>
              <span className="text-white/50 text-sm">{practiceThrows.length} darts</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowInstructions('x01-solo')} className="p-2 rounded-lg bg-white/10 text-white/60"><HelpCircle size={18} /></button>
              <button onClick={() => endPractice()} className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 font-medium">End</button>
            </div>
          </div>

          <DartInput
            liveScore={currentLiveScore}
            onSubmit={() => {
              const total = currentDarts.reduce((s, d) => s + d.value, 0);
              const newScore = practiceScore - total;
              const lastDart = currentDarts[currentDarts.length - 1];
              const isCheckout = newScore === 0 && (lastDart?.multiplier === 'D' || lastDart?.multiplier === 'D25');

              if (isCheckout) {
                endPractice([...practiceThrows, ...currentDarts]);
              } else if (newScore > 1) {
                setPracticeScore(newScore);
                setPracticeThrows([...practiceThrows, ...currentDarts]);
                setCurrentDarts([]);
              } else {
                setPracticeThrows([...practiceThrows, { bust: true, darts: currentDarts }]);
                setCurrentDarts([]);
              }
            }}
          />
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">{practiceMode.name}</h2>
            <span className="text-white/50 text-sm">{practiceThrows.length} throws</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowInstructions(practiceMode.id)} className="p-2 rounded-lg bg-white/10 text-white/60"><HelpCircle size={18} /></button>
            <button onClick={() => endPractice()} className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 font-medium">End</button>
          </div>
        </div>

        {practiceTarget && (
          <div className={`p-5 rounded-2xl bg-gradient-to-br ${practiceMode.color}/20 border border-white/10 text-center`}>
            <div className="text-white/50 text-sm mb-1">Target</div>
            <div className="text-5xl font-black text-white">
              {practiceTarget.type !== 'any' && practiceTarget.type}{practiceTarget.number}
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-xl bg-white/5 text-center">
            <div className="text-xl font-bold text-white">{practiceThrows.filter(t => t.hit).length}</div>
            <div className="text-white/50 text-xs">Hits</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 text-center">
            <div className="text-xl font-bold text-white">{practiceThrows.length > 0 ? ((practiceThrows.filter(t => t.hit).length / practiceThrows.length) * 100).toFixed(0) : 0}%</div>
            <div className="text-white/50 text-xs">Accuracy</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 text-center">
            <div className="text-xl font-bold text-white">{practiceThrows.reduce((s, t) => s + (t.value || 0), 0)}</div>
            <div className="text-white/50 text-xs">Score</div>
          </div>
        </div>

        <DartInput
          liveScore={null}
          onSubmit={() => {
            currentDarts.forEach(d => recordPracticeThrow(d.segment, d.multiplier));
            setCurrentDarts([]);
          }}
        />
      </div>
    );
  };

  const PlayView = () => {
    if (gameSetup) {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setGameSetup(null)} className="flex items-center gap-2 text-white/60"><ArrowLeft size={20} />Back</button>
            <button onClick={() => setShowInstructions('x01')} className="p-2 rounded-lg bg-white/10 text-white/60"><HelpCircle size={18} /></button>
          </div>
          <h2 className="text-2xl font-bold text-white">New Game</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-white/50 text-sm">Player 1</label>
              <TextInput
                value={gameSetup.player1Name || ''}
                onChange={(val) => setGameSetup({...gameSetup, player1Name: val})}
                placeholder="Player 1"
                className="w-full mt-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-white/50 text-sm">Player 2</label>
              <TextInput
                value={gameSetup.player2Name || ''}
                onChange={(val) => setGameSetup({...gameSetup, player2Name: val})}
                placeholder="Player 2"
                className="w-full mt-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="text-white/50 text-sm">Game Type</label>
            <div className="flex gap-2 mt-1">
              {[121, 301, 501].map(s => (
                <button key={s} onClick={() => setGameSetup({...gameSetup, startingScore: s, type: 'x01'})} className={`flex-1 py-4 rounded-xl font-bold text-2xl ${gameSetup.startingScore === s ? `bg-gradient-to-r ${currentTheme.gradient} text-white` : 'bg-white/10 text-white/70'}`}>{s}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white/50 text-sm">Legs to Win</label>
            <div className="flex gap-2 mt-1">
              {[1, 2, 3, 4, 5].map(l => (
                <button key={l} onClick={() => setGameSetup({...gameSetup, legs: l})} className={`flex-1 py-3 rounded-xl font-bold ${gameSetup.legs === l ? `bg-gradient-to-r ${currentTheme.gradient} text-white` : 'bg-white/10 text-white/70'}`}>{l}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => startGameWithPlayer(0)} className={`py-4 rounded-xl bg-gradient-to-r ${currentTheme.gradient} text-white font-bold text-lg`}>
              {gameSetup.player1Name || 'P1'} First
            </button>
            <button onClick={() => { setCoinResult(null); setShowCoinToss(true); }} className="py-4 rounded-xl bg-white/10 text-white font-bold text-lg flex items-center justify-center gap-2">
              <Coins size={20} /> Coin Toss
            </button>
          </div>
        </div>
      );
    }

    if (game) return <GameView />;
    if (practiceMode) return <PracticeView />;

    return (
      <div className="space-y-4">
        <button onClick={() => setGameSetup({ player1Name: '', player2Name: '', startingScore: 501, type: 'x01', legs: 1, sets: 1 })} className={`w-full p-5 rounded-2xl bg-gradient-to-r ${currentTheme.gradient}/20 border border-white/30 flex items-center gap-4`}>
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${currentTheme.gradient} flex items-center justify-center`}>
            <Users size={28} className="text-white" />
          </div>
          <div className="text-left flex-1">
            <div className="text-white font-bold text-lg">Play vs Friend</div>
            <div className="text-white/50 text-sm">121, 301, or 501</div>
          </div>
          <ChevronRight size={24} className="text-white/50" />
        </button>

        <PracticeView />
      </div>
    );
  };

  const StatsView = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white">Statistics</h2>

      <div className={`p-5 rounded-2xl bg-gradient-to-br ${currentTheme.gradient}/20 border border-white/10`}>
        <div className="text-white/50 text-sm mb-3">Overall Performance</div>
        <div className="grid grid-cols-2 gap-4">
          <div><div className="text-2xl font-bold text-white">{overallStats.totalSessions}</div><div className="text-white/50 text-sm">Sessions</div></div>
          <div><div className="text-2xl font-bold text-white">{overallStats.totalThrows}</div><div className="text-white/50 text-sm">Throws</div></div>
          <div><div className="text-2xl font-bold text-green-400">{overallStats.accuracy}%</div><div className="text-white/50 text-sm">Accuracy</div></div>
          <div><div className="text-2xl font-bold text-yellow-400">{overallStats.bestBobs27}</div><div className="text-white/50 text-sm">Best Bob's 27</div></div>
        </div>
      </div>

      <div className="text-white/50 text-sm">Recent Sessions</div>
      {sessions.length === 0 ? (
        <div className="p-6 rounded-2xl bg-white/5 text-center text-white/40">No sessions yet</div>
      ) : (
        sessions.slice(0, 10).map(s => {
          const mode = practiceModes.find(m => m.id === s.mode);
          return (
            <div key={s.id} className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {mode && <mode.icon size={16} className="text-white/60" />}
                  <span className="text-white font-medium">{mode?.name || s.mode}</span>
                </div>
                <span className="text-white/40 text-sm">{new Date(s.startTime).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-3 text-sm text-white/50">
                <span>{s.throws?.length || 0} throws</span>
                {s.finalScore !== undefined && <span>Score: {s.finalScore}</span>}
              </div>
            </div>
          );
        })
      )}
    </div>
  );

  const CheckoutView = () => {
    const checkoutData = checkoutScore ? getCheckout(parseInt(checkoutScore)) : null;

    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Checkout Calculator</h2>
        <TextInput
          type="text"
          inputMode="numeric"
          value={checkoutScore}
          onChange={(val) => setCheckoutScore(val)}
          placeholder="Enter score (2-170)"
          className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-3xl font-bold text-center placeholder:text-white/30 focus:outline-none focus:border-purple-500"
        />

        {checkoutData && (
          <div className="space-y-3">
            {/* PDC Route */}
            <div className={`p-4 rounded-2xl bg-gradient-to-br ${currentTheme.gradient}/20 border border-white/20`}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white/60 text-sm font-medium">PDC / Pro Route</span>
                <span className="text-xs text-white/40">Optimal</span>
              </div>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {checkoutData.pdc.map((d, i) => (
                  <React.Fragment key={i}>
                    <div className={`px-3 py-2 rounded-lg font-bold ${
                      d.startsWith('T') ? 'bg-red-500 text-white' :
                      d.startsWith('D') ? 'bg-green-500 text-white' :
                      d === 'D25' ? 'bg-green-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>{d}</div>
                    {i < checkoutData.pdc.length - 1 && <span className="text-white/30">{'\u2192'}</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Safe Route if different */}
            {checkoutData.safe && JSON.stringify(checkoutData.safe) !== JSON.stringify(checkoutData.pdc) && (
              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-green-400 text-sm font-medium">Safe Route</span>
                  <span className="text-xs text-white/40">Lower risk</span>
                </div>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {checkoutData.safe.map((d, i) => (
                    <React.Fragment key={i}>
                      <div className={`px-3 py-2 rounded-lg font-bold text-sm ${
                        d.startsWith('T') ? 'bg-red-500/80 text-white' :
                        d.startsWith('D') ? 'bg-green-500/80 text-white' :
                        'bg-blue-500/80 text-white'
                      }`}>{d}</div>
                      {i < checkoutData.safe.length - 1 && <span className="text-white/30">{'\u2192'}</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* All Routes Toggle */}
            <button
              onClick={() => setShowAllRoutes(!showAllRoutes)}
              className="w-full py-2 rounded-xl bg-white/5 text-white/60 text-sm flex items-center justify-center gap-2"
            >
              {showAllRoutes ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {showAllRoutes ? 'Hide' : 'Show'} all {checkoutData.routes.length} routes
            </button>

            {showAllRoutes && (
              <div className="space-y-2">
                {checkoutData.routes.map((route, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      {route.filter(d => d).map((d, i) => (
                        <React.Fragment key={i}>
                          <div className={`px-2 py-1 rounded font-bold text-sm ${
                            d.startsWith('T') ? 'bg-red-500/60 text-white' :
                            d.startsWith('D') ? 'bg-green-500/60 text-white' :
                            'bg-blue-500/60 text-white'
                          }`}>{d}</div>
                          {i < route.filter(x => x).length - 1 && <span className="text-white/20">{'\u2192'}</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {checkoutScore && parseInt(checkoutScore) > 170 && (
          <div className="p-4 rounded-xl bg-red-500/20 text-red-400 text-center">Maximum checkout is 170 (T20 T20 D25)</div>
        )}

        <div className="grid grid-cols-4 gap-2">
          {[170, 167, 164, 161, 160, 158, 157, 156, 140, 137, 134, 131, 121, 100, 80, 40].map(s => (
            <button key={s} onClick={() => { setCheckoutScore(s.toString()); setShowAllRoutes(false); }} className="py-3 rounded-lg bg-white/5 text-white font-medium active:bg-white/10">{s}</button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.bg}`}>
      <div className="max-w-lg mx-auto p-4 pb-24">
        <div className="flex items-center justify-between mb-4 pt-2">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${currentTheme.gradient} flex items-center justify-center`}>
              <Target size={22} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Darts Pro</h1>
          </div>
          <button onClick={() => setShowSettings(true)} className="p-2 rounded-lg bg-white/10 text-white/60">
            <Settings size={20} />
          </button>
        </div>

        {activeTab === 'play' && <PlayView />}
        {activeTab === 'stats' && <StatsView />}
        {activeTab === 'checkout' && <CheckoutView />}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-white/10 safe-area-bottom">
        <div className="max-w-lg mx-auto flex">
          {[
            { id: 'play', icon: Target, label: 'Play' },
            { id: 'stats', icon: BarChart3, label: 'Stats' },
            { id: 'checkout', icon: Award, label: 'Checkout' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 py-4 flex flex-col items-center gap-1 ${activeTab === tab.id ? 'text-white' : 'text-white/40'}`}>
              <tab.icon size={22} />
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {showSettings && <SettingsModal />}
      {showCoinToss && <CoinTossModal />}
      {showInstructions && <InstructionsModal game={showInstructions} onClose={() => setShowInstructions(null)} currentTheme={currentTheme} />}
    </div>
  );
}
