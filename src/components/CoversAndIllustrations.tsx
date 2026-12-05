import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BLUSH_ASSETS,
  CATEGORY_BLUSH_ASSET,
  TemplateCategory,
} from '../data/catalog';
import { withBasePath } from '../utils/assetPath';
import freelancerMascotCardImg from '../assets/images/freelancer_mascot_card_1794923266919.jpg';
import studentOsMascotImg from '../assets/images/student_os_mascot_hero_1794933584495.jpg';
import researcherOsMascotImg from '../assets/images/researcher_os_mascot_hero_1794933583291.jpg';
import nexusOsMascotImg from '../assets/images/nexus_os_mascot_hero_1795351179233.jpg';
import bookTrackerOsMascotImg from '../assets/images/book_tracker_os_mascot_hero_1795351180939.jpg';
import projectTrackerMascotImg from '../assets/images/project_tracker_mascot_1796309851054.jpg';
import crmTemplateMascotImg from '../assets/images/crm_template_mascot_1796309849963.jpg';
import dopamineMenuMascotImg from '../assets/images/dopamine_menu_mascot_1796309854030.jpg';
import travelPlannerMascotImg from '../assets/images/travel_planner_mascot_1796309853846.jpg';
import creatorOsMascotImg from '../assets/images/creator_os_mascot_1796373370438.jpg';
import startupOsMascotImg from '../assets/images/startup_os_mascot_1796373371634.jpg';

export const UltraHdSvgFilter: React.FC = () => (
  <svg
    width="0"
    height="0"
    aria-hidden="true"
    className="fixed top-0 left-0 pointer-events-none opacity-0"
  >
    <defs>
      <filter id="lumina-ultra-hd" colorInterpolationFilters="sRGB">
        <feConvolveMatrix
          order="3 3"
          preserveAlpha="true"
          kernelMatrix="0 -0.16 0 -0.16 1.64 -0.16 0 -0.16 0"
          result="sharpened"
        />
        <feComponentTransfer in="sharpened">
          <feFuncR type="linear" slope="1.03" intercept="-0.015" />
          <feFuncG type="linear" slope="1.03" intercept="-0.015" />
          <feFuncB type="linear" slope="1.03" intercept="-0.015" />
        </feComponentTransfer>
      </filter>
      <filter id="resonance-showcase-hd" colorInterpolationFilters="sRGB">
        <feConvolveMatrix
          order="3 3"
          preserveAlpha="true"
          kernelMatrix="0 -0.18 0 -0.18 1.72 -0.18 0 -0.18 0"
          result="crisp"
        />
        <feComponentTransfer in="crisp">
          <feFuncR type="linear" slope="1.04" intercept="-0.02" />
          <feFuncG type="linear" slope="1.04" intercept="-0.02" />
          <feFuncB type="linear" slope="1.04" intercept="-0.02" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

export const BlushAssetImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  floatDelay?: number;
  disableFloat?: boolean;
}> = ({
  src,
  alt,
  className = '',
  imgClassName = 'max-w-full max-h-full w-auto h-auto object-contain',
  disableFloat = true,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#F7F6F3] text-[#6E6D68] text-xs font-medium p-4 ${className}`}
      >
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`group/asset relative flex items-center justify-center overflow-hidden select-none ${className}`}
    >
      <img
        src={withBasePath(src)}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        onError={() => setFailed(true)}
        className={`blush-illustration transition-transform duration-200 ease-out ${
          disableFloat ? '' : 'animate-float-slow'
        } ${imgClassName}`}
      />
    </div>
  );
};

export const TemplateCover: React.FC<{
  name: string;
  slug: string;
  category: TemplateCategory;
  pro?: boolean;
  illustrationUrl?: string;
  cardTint?: string;
  className?: string;
  heightClass?: string;
}> = ({
  name,
  slug,
  category,
  illustrationUrl,
  cardTint = '#F7F6F3',
  className = '',
  heightClass = 'aspect-[16/10]',
}) => {
  const isPaddedMascot =
    slug === 'project-tracker' ||
    slug === 'crm-template' ||
    slug === 'dopamine-menu' ||
    slug === 'travel-planner';

  const isCustomMascot =
    slug === 'freelance-os' ||
    slug === 'student-os' ||
    slug === 'researcher-os' ||
    slug === 'nexus-os' ||
    slug === 'book-tracker-os' ||
    slug === 'creator-os' ||
    slug === 'startup-os' ||
    isPaddedMascot;

  const resolvedAsset =
    slug === 'freelance-os'
      ? freelancerMascotCardImg
      : slug === 'student-os'
      ? studentOsMascotImg
      : slug === 'researcher-os'
      ? researcherOsMascotImg
      : slug === 'nexus-os'
      ? nexusOsMascotImg
      : slug === 'book-tracker-os'
      ? bookTrackerOsMascotImg
      : slug === 'creator-os'
      ? creatorOsMascotImg
      : slug === 'startup-os'
      ? startupOsMascotImg
      : slug === 'project-tracker'
      ? projectTrackerMascotImg
      : slug === 'crm-template'
      ? crmTemplateMascotImg
      : slug === 'dopamine-menu'
      ? dopamineMenuMascotImg
      : slug === 'travel-planner'
      ? travelPlannerMascotImg
      : illustrationUrl || CATEGORY_BLUSH_ASSET[category];

  return (
    <div
      style={{ backgroundColor: cardTint }}
      className={`relative ${heightClass} w-full border-b border-[#E9E9E7] overflow-hidden select-none flex items-center justify-center ${
        isPaddedMascot
          ? 'p-2 sm:p-3'
          : isCustomMascot
          ? 'p-4 sm:p-5'
          : 'p-5 sm:p-7'
      } ${className}`}
    >
      <BlushAssetImage
        src={resolvedAsset}
        alt={
          slug === 'freelance-os'
            ? 'Freelance OS freelancer mascot illustration'
            : slug === 'student-os'
            ? 'Student OS academic mascot illustration'
            : slug === 'researcher-os'
            ? 'Researcher OS lab scholar mascot illustration'
            : slug === 'nexus-os'
            ? 'Nexus OS Core-5 workspace mascot illustration'
            : slug === 'book-tracker-os'
            ? 'Book Tracker OS reading library mascot illustration'
            : slug === 'creator-os'
            ? 'Creator OS media studio mascot illustration'
            : slug === 'startup-os'
            ? 'Startup OS founder workspace mascot illustration'
            : slug === 'project-tracker'
            ? 'Project Tracker Gantt and budget mascot illustration'
            : slug === 'crm-template'
            ? 'CRM Template deal pipeline mascot illustration'
            : slug === 'dopamine-menu'
            ? 'Dopamine Menu recharge mascot illustration'
            : slug === 'travel-planner'
            ? 'Travel Planner boarding pass and compass mascot illustration'
            : `${name} Notion template`
        }
        disableFloat
        className="w-full h-full"
        imgClassName={`max-w-full max-h-full object-contain transition-transform duration-300 ease-out ${
          isPaddedMascot
            ? 'scale-[1.28] group-hover:scale-[1.33]'
            : isCustomMascot
            ? 'scale-[1.04] group-hover:scale-[1.08]'
            : 'group-hover:scale-[1.05]'
        }`}
      />
    </div>
  );
};

/**
 * Clean Architectural Feature Media Showcases for the 3 Homepage Feature Splits
 */
export const FeatureMedia: React.FC<{
  kind: 'second-brain' | 'finance' | 'minimalism';
}> = ({ kind }) => {
  if (kind === 'second-brain') {
    return (
      <div className="w-full rounded-[18px] border border-[#E9E9E7] bg-white overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#E9E9E7]">
          <div className="sm:col-span-7 bg-[#FAF9F6] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[11.5px] font-medium text-[#6E6D68]">
              <span>PARA System</span>
              <span className="font-mono text-[#37352F]">Second Brain</span>
            </div>
            <BlushAssetImage
              src={BLUSH_ASSETS.strategicMazeThinker}
              alt="Second Brain PARA Notion workspace illustration"
              className="w-full h-52 sm:h-60"
            />
            <p className="pt-3 border-t border-[#E9E9E7] text-[12.5px] font-medium text-[#37352F]">
              Projects · Areas · Resources · Archives
            </p>
          </div>

          <div className="sm:col-span-5 flex flex-col divide-y divide-[#E9E9E7] bg-white">
            <div className="flex-1 p-5 flex flex-col justify-between gap-3">
              <span className="text-[11.5px] font-medium text-[#6E6D68]">
                Daily Focus
              </span>
              <BlushAssetImage
                src={BLUSH_ASSETS.developerCodeDesk}
                alt="Focused daily work illustration"
                className="w-full h-36"
              />
              <p className="text-[12.5px] text-[#52504A] leading-snug">
                Quick capture for tasks, notes, and active projects.
              </p>
            </div>

            <div className="p-5 flex items-center gap-3.5 bg-[#FAF9F6]/60">
              <BlushAssetImage
                src={BLUSH_ASSETS.clockCalendarPlanner}
                alt="Weekly review planner illustration"
                className="w-14 h-14 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#37352F]">
                  Weekly Review
                </p>
                <p className="text-[12px] text-[#6E6D68] leading-snug">
                  Keep your inbox clear in 10 minutes a week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'finance') {
    return (
      <div className="w-full rounded-[18px] border border-[#E9E9E7] bg-white overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#E9E9E7]">
          <div className="sm:col-span-7 bg-[#F4F8FC] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[11.5px] font-medium text-[#6E6D68]">
              <span>Finance Tracker</span>
              <span className="font-mono text-[#37352F]">Monthly Overview</span>
            </div>
            <BlushAssetImage
              src={BLUSH_ASSETS.savingsJarsCalendar}
              alt="Savings and budget allocation illustration"
              className="w-full h-52 sm:h-60"
            />
            <p className="pt-3 border-t border-[#E3ECF5] text-[12.5px] font-medium text-[#37352F]">
              Income · Expenses · Budgets · Savings Goals
            </p>
          </div>

          <div className="sm:col-span-5 flex flex-col divide-y divide-[#E9E9E7] bg-white">
            <div className="flex-1 p-5 flex flex-col justify-between gap-3">
              <span className="text-[11.5px] font-medium text-[#6E6D68]">
                Budget Breakdown
              </span>
              <BlushAssetImage
                src={BLUSH_ASSETS.boardroomPieChart}
                alt="Financial budget breakdown illustration"
                className="w-full h-36"
              />
              <p className="text-[12.5px] text-[#52504A] leading-snug">
                Clear monthly spending categories and net-worth tracking.
              </p>
            </div>

            <div className="p-5 flex items-center gap-3.5 bg-[#FAF9F6]/60">
              <BlushAssetImage
                src={BLUSH_ASSETS.expenseReceiptAlert}
                alt="Subscription tracker illustration"
                className="w-14 h-14 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#37352F]">
                  Subscription Tracker
                </p>
                <p className="text-[12px] text-[#6E6D68] leading-snug">
                  Track recurring bills and upcoming renewal dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-[18px] border border-[#E9E9E7] bg-white overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#E9E9E7]">
        <div className="sm:col-span-6 bg-[#F3F8F5] p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-[11.5px] font-medium text-[#6E6D68]">
            <span>Minimalist Setup</span>
            <span className="font-mono text-[#37352F]">Daily Habits</span>
          </div>
          <BlushAssetImage
            src={BLUSH_ASSETS.dualDeskStudio}
            alt="Minimalist desk setup illustration"
            className="w-full h-48 sm:h-56"
          />
          <p className="pt-3 border-t border-[#DFECE5] text-[12.5px] font-medium text-[#37352F]">
            Distraction-free layouts for daily planning and routines.
          </p>
        </div>

        <div className="sm:col-span-6 bg-white p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-[11.5px] font-medium text-[#6E6D68]">
            <span>Free Collection</span>
            <span className="font-mono text-[#37352F]">22 Templates</span>
          </div>
          <BlushAssetImage
            src={BLUSH_ASSETS.onlineCourseLecture}
            alt="Study and reading notes illustration"
            className="w-full h-48 sm:h-56"
          />
          <p className="pt-3 border-t border-[#E9E9E7] text-[12.5px] font-medium text-[#37352F]">
            Free Notion trackers for habits, reading lists, and study notes.
          </p>
        </div>
      </div>
    </div>
  );
};

export const AppIconGlyph: React.FC<{
  icon: 'grid' | 'book' | 'flask' | 'check-circle';
}> = ({ icon }) => {
  return (
    <div className="w-10 h-10 rounded-[8px] border border-[#E9E9E7] bg-[#F7F6F3] flex items-center justify-center text-[#37352F] shrink-0 transition-transform duration-300 group-hover:scale-105">
      {icon === 'grid' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      )}
      {icon === 'book' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )}
      {icon === 'flask' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 2v7.31L4.72 18.55A2 2 0 0 0 6.46 21.5h11.08a2 2 0 0 0 1.74-2.95L14 9.31V2" />
          <path d="M8.5 2h7" />
          <path d="M7 16h10" />
        </svg>
      )}
      {icon === 'check-circle' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )}
    </div>
  );
};
