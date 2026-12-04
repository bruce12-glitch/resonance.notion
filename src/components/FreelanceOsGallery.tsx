import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FreelanceOsWorkspaceTabs } from './FreelanceOsWorkspaceTabs';
import { RealScreenshotStrip } from './RealScreenshotStrip';
import freelancerMascotCardImg from '../assets/images/freelancer_mascot_card_1794923266919.jpg';
import freelanceHubHd from '../assets/images/freelance_os_hub_hd_1794922765448.jpg';
import freelanceClientsHd from '../assets/images/freelance_os_clients_hd_1794922767161.jpg';
import freelanceGrowthHd from '../assets/images/freelance_os_growth_hd_1794922765086.jpg';
import freelanceFinancesHd from '../assets/images/freelance_os_finances_hd_1794922767056.jpg';

export type FreelanceStudioFilterId =
  | 'all'
  | 'hub'
  | 'clients'
  | 'growth'
  | 'finances';

export const FreelanceOsGallery: React.FC<{
  variant?: 'home' | 'detail';
  onInspectTemplate?: () => void;
  activeViewFilter?: FreelanceStudioFilterId;
  onViewFilterChange?: (next: FreelanceStudioFilterId) => void;
  onOpenBuy?: () => void;
  isOwned?: boolean;
  price?: number;
  compareAt?: number;
}> = ({
  variant = 'detail',
  onInspectTemplate,
  onOpenBuy,
  isOwned = false,
  price = 79,
}) => {
  return (
    <div data-testid="freelance-os-gallery" className="space-y-10">
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div
          className={`${
            variant === 'home' ? 'lg:col-span-8' : 'lg:col-span-12'
          } space-y-3`}
        >
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2383E2]">
            {variant === 'home'
              ? 'Freelance OS · Solo Studio Workspace'
              : 'Live Interactive Preview'}
          </p>
          <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold tracking-[-0.03em] leading-[1.12] text-[#37352F] text-balance">
            {variant === 'home'
              ? 'Run your freelance studio from one Notion page.'
              : 'Click through Freelance OS. 13 tabs, 18 linked databases.'}
          </h2>
          <p className="text-[15px] text-[#52504A] leading-[1.55] max-w-[660px]">
            Check off studio tasks, inspect active client retainers, and mark invoices paid below before you duplicate.
          </p>

          {variant === 'home' && onInspectTemplate && (
            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={onInspectTemplate}
                className="btn-motion-primary h-11 px-5 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See Inside Freelance OS (${price})</span>
                <ArrowRight className="w-4 h-4 btn-arrow-slide" />
              </motion.button>
            </div>
          )}
        </div>

        {variant === 'home' && (
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              type="button"
              data-testid="home-freelance-mascot"
              onClick={onInspectTemplate}
              className="w-full max-w-[320px] rounded-[20px] bg-[#FAF9F6] border border-[#E5E4E0] hover:border-[#C7C5BE] p-4 flex items-center justify-center cursor-pointer transition-colors"
            >
              <img
                src={freelancerMascotCardImg}
                alt="Freelance OS studio illustration"
                referrerPolicy="no-referrer"
                className="w-full h-44 sm:h-48 object-contain mix-blend-multiply"
              />
            </button>
          </div>
        )}
      </div>

      {/* Interactive 13-Tab Notion Workspace Explorer */}
      <FreelanceOsWorkspaceTabs
        onOpenBuy={onOpenBuy}
        priceLabel={isOwned ? 'Open Delivery' : `Duplicate for $${price}`}
      />

      {variant === 'detail' && (
        <RealScreenshotStrip
          title="Inside the actual Notion pages"
          subtitle="See the Studio Home, Clients CRM, Growth Scorecard, and Finances P&L views."
          accentColor="#2383E2"
          testIdPrefix="freelance-os"
          items={[
            {
              id: 'hub-hd',
              src: freelanceHubHd,
              title: 'Main Studio Home',
              caption: 'Unpaid invoices, active projects, and weekly hours on one page.',
            },
            {
              id: 'clients-hd',
              src: freelanceClientsHd,
              title: 'Clients CRM & Retainers',
              caption: 'Kanban pipeline, proposals, outreach, and contract renewals.',
            },
            {
              id: 'growth-hd',
              src: freelanceGrowthHd,
              title: 'Growth & Strategy',
              caption: 'Annual revenue targets, goal health ring, and quarterly roadmap.',
            },
            {
              id: 'finances-hd',
              src: freelanceFinancesHd,
              title: 'Finances & P&L Ledger',
              caption: 'Overdue invoice aging, paid log, and tax-ready expenses.',
            },
          ]}
        />
      )}
    </div>
  );
};
