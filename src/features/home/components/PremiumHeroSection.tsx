import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import LogoSymbol from "@/shared/imports/LogoSymbol";
import { useLanguage } from "@/shared/contexts/LanguageContext";

interface PremiumHeroSectionProps {
  onNavigate?: (page: "application" | "products") => void;
}

export function PremiumHeroSection({
  onNavigate,
}: PremiumHeroSectionProps) {
  const { t } = useLanguage();
  const [kpiValue, setKpiValue] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  // Animate KPI number count-up
  useEffect(() => {
    if (isInView) {
      const targetValue = 7985;
      const duration = 1200;
      const steps = 60;
      const increment = targetValue / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
          setKpiValue(targetValue);
          clearInterval(timer);
        } else {
          setKpiValue(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const chartBars = [
    { height: 45, delay: 0 },
    { height: 62, delay: 0.04 },
    { height: 38, delay: 0.08 },
    { height: 75, delay: 0.12 },
    { height: 55, delay: 0.16 },
    { height: 82, delay: 0.2 },
    { height: 68, delay: 0.24 },
    { height: 90, delay: 0.28 },
    { height: 58, delay: 0.32 },
    { height: 72, delay: 0.36 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-background py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")`,
      }}
    >
      {/* Animated gradient blob background */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: 0.48,
              ease: [0.25, 0.8, 0.25, 1],
            }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/10 rounded-full px-4 py-2 shadow-sm">
              <div className="w-8 h-8 flex items-center justify-center text-primary">
                <LogoSymbol variant="symbol" />
              </div>
              <span className="text-sm tracking-wide text-primary/80 uppercase font-black" style={{ fontFamily: 'var(--font-heading)' }}>
                БАНК БУС САНХҮҮГИЙН БАЙГУУЛЛАГА
              </span>
            </div>

            <h1 className="text-foreground mb-6 leading-tight font-heading font-bold">
              {t("home_hero_title").includes("санхүүгийн") ? (
                <>
                  {t("home_hero_title").split("санхүүгийн")[0]}
                  <span className="text-secondary">
                    санхүүгийн
                  </span>
                  {t("home_hero_title").split("санхүүгийн")[1]}
                </>
              ) : (
                t("home_hero_title")
              )}
            </h1>

            <p className="text-muted-foreground mb-8 leading-relaxed max-w-md text-lg">
              {t("home_hero_subtitle")}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-[18px] px-8 py-6 transition-all duration-200 hover:scale-[1.015] hover:shadow-lg"
                onClick={() => onNavigate?.("application")}
              >
                {t("nav_apply")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-input bg-transparent hover:bg-accent text-foreground rounded-[18px] px-8 py-6 transition-all duration-200"
                onClick={() => onNavigate?.("products")}
              >
                {t("learn_more")}
              </Button>
            </div>
          </motion.div>

          {/* Right Column - Floating Analytics Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: 0.48,
              delay: 0.2,
              ease: [0.25, 0.8, 0.25, 1],
            }}
            className="relative z-10"
          >
            <div className="relative">
              {/* Main KPI Card */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative bg-card rounded-[24px] p-8 lg:p-10 shadow-[0_12px_32px_rgba(0,0,0,0.06)] border border-border"
              >
                {/* Status Indicator */}
                <div className="flex items-center gap-2 mb-6">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.7, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-2.5 h-2.5 rounded-full bg-success"
                  />
                  <span className="text-sm text-muted-foreground">
                    {t("trust_licensed")}
                  </span>
                </div>

                {/* KPI Number */}
                <motion.div
                  className="mb-2"
                  initial={{ opacity: 0 }}
                  animate={
                    isInView ? { opacity: 1 } : { opacity: 0 }
                  }
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-foreground"
                    style={{
                      fontSize: "64px",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {kpiValue.toLocaleString()}
                  </h2>
                </motion.div>

                <p className="text-muted-foreground/70 mb-8">
                  {t("trust_customers")}
                  <br />
                  <span className="text-sm text-success">
                    +12.5%
                  </span>
                </p>

                {/* Mini Bar Chart */}
                <div className="flex items-end gap-2 h-24">
                  {chartBars.map((bar, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0, opacity: 0 }}
                      animate={
                        isInView
                          ? {
                              height: `${bar.height}%`,
                              opacity: 1,
                            }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.6,
                        delay: bar.delay,
                        ease: "easeOut",
                      }}
                      className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t-md"
                      style={{ minWidth: "8px" }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <span className="text-sm text-muted-foreground/70">
                    {t("trust_fast_response")}
                  </span>
                  <div className="flex items-center gap-1.5 text-success">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">+24.8%</span>
                  </div>
                </div>
              </motion.div>

              {/* Background Accent Card */}
              <motion.div
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  duration: 6,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -right-4 w-[85%] h-[60%] bg-gradient-to-br from-accent to-secondary/20 rounded-[24px] -z-10 shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
              />

              {/* Small floating badge */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 5,
                  delay: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-6 -left-6 bg-card rounded-[16px] px-5 py-3 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-border"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm text-card-foreground">
                    99.9% {t("benefit_secure_title")}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}