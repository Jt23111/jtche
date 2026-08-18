"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqCategories = [
  {
    id: 'bot',
    label: 'THE BOT',
    items: [
      {
        q: "What is the Aureus trading bot?",
        a: "Aureus is a private algorithmic execution software that connects non-custodially to your personal broker or exchange account. It continuously analyzes market liquidity and executes trades according to predefined quantitative strategies."
      },
      {
        q: "How does the bot work?",
        a: "The engine ingests tick-by-tick orderbook data, processes statistical delta signals, validates them against your custom risk bounds, and routes sub-millisecond orders directly to connected exchanges."
      },
      {
        q: "What markets does it support?",
        a: "Aureus supports major cryptocurrency spot and perpetual futures (via Binance VIP, Bybit, Coinbase Prime, Kraken) as well as global equities and FX futures via Interactive Brokers."
      },
      {
        q: "Is it fully automated?",
        a: "Yes. Once configured, the engine operates 24/7/365 without requiring manual trade entries or constant supervision."
      },
      {
        q: "Do I need prior quantitative trading experience?",
        a: "No. Our white-glove setup team assists with non-custodial API key pairing and selecting pre-validated strategy templates tailored to your risk profile."
      }
    ]
  },
  {
    id: 'account',
    label: 'ACCOUNT',
    items: [
      {
        q: "How do I connect my exchange/broker account?",
        a: "You generate read & trade API keys inside your exchange account (with withdrawal privileges strictly disabled) and enter them in your encrypted Aureus client vault."
      },
      {
        q: "Can I stop the bot at any time?",
        a: "Yes. You maintain 100% control and can trigger an instant global kill-switch or disconnect API access at any second."
      },
      {
        q: "Can I change my risk settings later?",
        a: "Absoltely. Drawdown caps, position sizing limits, and strategy selections can be dynamically reconfigured in real time."
      },
      {
        q: "How do I monitor bot activity?",
        a: "You receive live telemetry updates through your private Web Command Portal as well as encrypted push alerts on Telegram and mobile."
      }
    ]
  },
  {
    id: 'performance',
    label: 'PERFORMANCE',
    items: [
      {
        q: "How is system performance measured?",
        a: "Performance is measured via net equity return, cumulative alpha over benchmark index, maximum drawdown, and Sharpe ratio calculations updated every 60 seconds."
      },
      {
        q: "Are profit results guaranteed?",
        a: "No. Capital markets involve substantial risk of loss. We do not make guaranteed profit claims. Aureus provides mathematical execution infrastructure, not financial promises."
      },
      {
        q: "Are historical results backtested?",
        a: "Yes. Our models are backtested against 7+ years of tick-by-tick orderbook depth and validated against live audited forward-testing data."
      },
      {
        q: "What are the primary risks involved?",
        a: "Key risks include unprecedented market black-swan liquidity gaps, extreme volatility slippage, and exchange infrastructure downtime."
      }
    ]
  },
  {
    id: 'delivery',
    label: 'DELIVERY',
    items: [
      {
        q: "How does physical hardware delivery work?",
        a: "Upon private access verification, your Titanium Hardware Key and authentication credentials are shipped via insured private courier with white-glove tracking."
      },
      {
        q: "What is included in the physical suite?",
        a: "The suite includes the Grade 5 Titanium USB Key, laser-engraved cryptographic keycard, luxury presentation case, and direct concierge setup credentials."
      },
      {
        q: "How long does initial setup take?",
        a: "Initial API pairing and strategy initialization typically take under 15 minutes with our onboarding specialist."
      }
    ]
  },
  {
    id: 'support',
    label: 'SUPPORT',
    items: [
      {
        q: "How do I contact technical support?",
        a: "All active clients receive a dedicated Signal/Telegram concierge channel and 24/7 direct access to our Zurich engineering team."
      },
      {
        q: "What happens if there is an exchange API outage?",
        a: "The engine immediately executes fail-safe position hedging or pauses order routing until API heartbeats return to 100% health."
      }
    ]
  }
];

export const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('bot');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({ '0': true });

  const currentCat = faqCategories.find((c) => c.id === activeCategory) || faqCategories[0];

  const toggleItem = (idx: number) => {
    setOpenItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="faq" className="relative py-28 sm:py-36 bg-[#07111F] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A45C]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
            Clear Transparency
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light mt-2">
            FREQUENTLY ASKED <span className="gold-text-gradient font-normal">QUESTIONS</span>
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 flex items-center justify-center gap-2 overflow-x-auto pb-4 no-scrollbar"
        >
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenItems({ '0': true });
              }}
              className={`px-4 py-2 rounded text-xs font-mono tracking-widest uppercase transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_15px_rgba(201,164,92,0.4)]'
                  : 'bg-[#050608] text-[#A5ACB5] border border-white/10 hover:border-[#C9A45C]/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Accordion List */}
        <div className="mt-10 space-y-4">
          {currentCat.items.map((item, idx) => {
            const isOpen = !!openItems[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel rounded-sm border border-white/10 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-lg sm:text-xl text-[#F4F0E8] hover:text-[#E4C77A] transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C9A45C] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#A5ACB5] font-sans font-light leading-relaxed border-t border-white/5 pt-4">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
