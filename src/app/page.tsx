"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export default function HomePage() {
  const bannerText =
    "Navigating the world of web development can be both costly and complex. "

  const services = [
    {
      title: "Elevate Your Project to New Heights",
      icon: (
        <div className="relative flex size-[160px] items-center justify-center">
          <img
            src="/assets/services-elevate-base.svg"
            alt=""
            className="h-[80px] w-[80px]"
          />
          <img
            src="/assets/services-elevate-accent.svg"
            alt=""
            className="absolute h-[80px] w-[80px]"
          />
        </div>
      ),
    },
    {
      title: "Build scalable project from designs",
      icon: (
        <div className="relative flex size-[160px] items-center justify-center">
          <img
            src="/assets/services-account-tree-base.svg"
            alt=""
            className="h-[80px] w-[80px]"
          />
          <img
            src="/assets/services-account-tree-accent.svg"
            alt=""
            className="absolute h-[80px] w-[80px]"
          />
        </div>
      ),
    },
    {
      title: "Discover Ways to Boost Your team’s Efficiency",
      icon: (
        <div className="relative flex size-[160px] items-center justify-center">
          <img
            src="/assets/services-person-base.svg"
            alt=""
            className="h-[80px] w-[80px]"
          />
          <img
            src="/assets/services-person-accent.svg"
            alt=""
            className="absolute h-[80px] w-[80px]"
          />
          <img
            src="/assets/services-person-check.svg"
            alt=""
            className="absolute h-[80px] w-[80px]"
          />
        </div>
      ),
    },
    {
      title: "Unlock Advantage with Emerging Technology",
      icon: (
        <div className="relative flex size-[160px] items-center justify-center">
          <img
            src="/assets/services-sync-base.svg"
            alt=""
            className="h-[80px] w-[80px]"
          />
          <img
            src="/assets/services-sync-accent.svg"
            alt=""
            className="absolute h-[80px] w-[80px]"
          />
        </div>
      ),
    },
  ]

  const workItemsDesktop = [
    {
      title: "Oxford Scholastica Academy",
      year: "2024",
      type: "Web",
      image: "/assets/work-oxford-desktop.png",
    },
    {
      title: "MGM Gym",
      year: "2024",
      type: "Web",
      image: "/assets/work-mgm-desktop.png",
    },
    {
      title: "Taxzap",
      year: "2024",
      type: "Web",
      image: "/assets/work-taxzap-desktop.png",
    },
    {
      title: "Pepouze",
      year: "2023",
      type: "Web",
      image: "/assets/work-pepouze-desktop.png",
    },
  ]

  const workItemsMobile = [
    {
      title: "Oxford Scholastica Academy",
      year: "2024",
      type: "Web",
      image: "/assets/work-oxford-mobile.png",
    },
    {
      title: "MGM Gym",
      year: "2024",
      type: "Web",
      image: "/assets/work-mgm-mobile.png",
    },
    {
      title: "Taxzap",
      year: "2024",
      type: "Web",
      image: "/assets/work-taxzap-mobile.png",
    },
    {
      title: "Pepouze",
      year: "2024",
      type: "Web",
      image: "/assets/work-pepouze-mobile.png",
    },
  ]

  const workContainerRef = useRef<HTMLDivElement | null>(null)
  const workItemRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeWorkIndex, setActiveWorkIndex] = useState(0)

  const clientsRef = useRef<HTMLElement | null>(null)
  const teamRef = useRef<HTMLElement | null>(null)
  const [clientsDimmed, setClientsDimmed] = useState(false)

  useEffect(() => {
    const container = workContainerRef.current
    if (!container || !window.matchMedia("(min-width: 1024px)").matches) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.index ?? 0,
            )
            setActiveWorkIndex(index)
          }
        })
      },
      { root: container, threshold: 0.6 },
    )

    workItemRefs.current.forEach((item) => {
      if (item) {
        observer.observe(item)
      }
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleOverlap = () => {
      if (!clientsRef.current || !teamRef.current) {
        return
      }
      const clientsRect = clientsRef.current.getBoundingClientRect()
      const teamRect = teamRef.current.getBoundingClientRect()
      const overlapping =
        teamRect.top < clientsRect.bottom && teamRect.bottom > clientsRect.top
      setClientsDimmed(overlapping)
    }

    handleOverlap()
    window.addEventListener("scroll", handleOverlap)
    window.addEventListener("resize", handleOverlap)
    return () => {
      window.removeEventListener("scroll", handleOverlap)
      window.removeEventListener("resize", handleOverlap)
    }
  }, [])

  const scrollWorkBy = (direction: "left" | "right") => {
    const container = workContainerRef.current
    if (!container) {
      return
    }
    const scrollAmount = direction === "left" ? -540 : 540
    container.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="relative w-full bg-white">
        <div className="relative h-[800px] w-full bg-white pl-[80px] pr-[20px] py-[20px]">
          <div className="absolute right-[20px] top-[20px] h-[760px] w-[900px] overflow-hidden rounded-[24px]">
            <Image
              src="/assets/banner-image.png"
              alt="Developer agency banner"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 rounded-[24px] bg-black/35" />
          </div>
        </div>

        <div className="pointer-events-none absolute left-[20px] top-[240px]">
          <p className="marquee__text marquee__line text-white w-[5918px]">
            {bannerText}
            {bannerText}
          </p>
          <div className="absolute left-0 top-0 z-10 h-[165px] w-[500px] overflow-hidden">
            <p className="marquee__text marquee__line text-black w-[6120px]">
              {bannerText}
              {bannerText}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-[80px] pb-[120px] pt-[80px]">
        <div className="mx-auto flex h-[288px] w-[1060px] items-center justify-between">
          <p className="min-h-px min-w-px flex-1 text-center font-['Cabinet_Grotesk_Variable',sans-serif] text-[40px] font-medium leading-[1.2] tracking-[0.4px] text-[#0c0c0d]">
            Our unique model blends the affordability of junior developers with
            the expertise of seasoned professionals, minimizing oversight and
            maximizing efficiency. Enjoy the perfect balance of
            cost-effectiveness and professional excellence. Elevate your web
            development projects with JiNi. Contact us today to discover more.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#f2f2f2] px-[80px] pb-[100px] pt-[120px]">
        <div className="mx-auto flex w-[1280px] flex-col gap-[80px]">
          <h2 className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[48px] font-bold leading-[1.2] tracking-[0.48px] text-[#0c0c0d]">
            Services
          </h2>

          <div className="flex flex-wrap gap-[40px]">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex min-w-[260px] flex-1 flex-col items-center gap-[40px]"
              >
                {service.icon}
                <div className="w-full pb-[24px] text-center">
                  <p className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[28px] font-medium leading-[1.3] tracking-[0.28px] text-[#0c0c0d]">
                    {service.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[80px] flex items-center justify-center gap-[12px]">
          <p className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[28px] font-bold leading-[1.3] tracking-[0.28px] text-[#0c0c0d]">
            VIEW MORE
          </p>
          <div className="flex size-[36px] items-center justify-center rounded-[40px] bg-[#d8d9db]">
            <img src="/assets/services-arrow.svg" alt="" className="size-[18px]" />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#121212] px-[80px] pb-[100px] pt-[120px] text-white">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[80px]">
          <div className="flex items-center justify-between">
            <h2 className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[48px] font-bold leading-[1.2] tracking-[0.48px]">
              Our Work
            </h2>
            <div className="hidden items-center gap-[16px] lg:flex">
              <button
                type="button"
                aria-label="Scroll left"
                onClick={() => scrollWorkBy("left")}
                className="flex size-[44px] items-center justify-center rounded-[40px] bg-[#e3e4e5]"
              >
                <img src="/assets/work-arrow-left.svg" alt="" className="size-[12px]" />
              </button>
              <button
                type="button"
                aria-label="Scroll right"
                onClick={() => scrollWorkBy("right")}
                className="flex size-[44px] items-center justify-center rounded-[40px] bg-[#e3e4e5]"
              >
                <img src="/assets/work-arrow-right.svg" alt="" className="size-[12px]" />
              </button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div
              ref={workContainerRef}
              className="hide-scrollbar flex snap-x snap-mandatory gap-[24px] overflow-x-auto pb-[20px]"
            >
              {workItemsDesktop.map((item, index) => (
                <div
                  key={item.title}
                  ref={(el) => {
                    workItemRefs.current[index] = el
                  }}
                  data-index={index}
                  className={`snap-center transition-opacity duration-800 ${activeWorkIndex === index ? "opacity-100" : "opacity-50"
                    }`}
                >
                  <div className="flex w-[510px] flex-col gap-[30px]">
                    <div className="h-[339px] overflow-hidden rounded-[24px]">
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-[12px] pr-[24px]">
                      <div className="flex items-center gap-[12px] text-[#97999b]">
                        <span className="text-[22px] font-medium leading-[1.4] tracking-[0.22px]">
                          {item.year}
                        </span>
                        <img
                          src="/assets/work-dot-desktop.svg"
                          alt=""
                          className="size-[8px]"
                        />
                        <span className="text-[22px] font-medium leading-[1.4] tracking-[0.22px]">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-[40px] font-medium leading-[1.2] tracking-[0.4px] text-[#d8d9db]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[32px] lg:hidden">
            {workItemsMobile.map((item) => (
              <div key={item.title} className="flex flex-col gap-[16px]">
                <div className="h-[223px] w-[335px] overflow-hidden rounded-[24px]">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-[8px] pr-[12px]">
                  <div className="flex items-center gap-[4px] text-[#97999b]">
                    <span className="text-[16px] font-medium leading-normal tracking-[0.16px]">
                      {item.year}
                    </span>
                    <img
                      src="/assets/work-dot-mobile.svg"
                      alt=""
                      className="size-[4px]"
                    />
                    <span className="text-[16px] font-medium leading-normal tracking-[0.16px]">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-[24px] font-medium leading-[1.3] tracking-[0.24px] text-[#d8d9db]">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-[12px]">
            <p className="text-[28px] font-bold leading-[1.3] tracking-[0.28px] text-[#d8d9db]">
              VIEW MORE
            </p>
            <div className="flex size-[36px] items-center justify-center rounded-[40px] bg-[#d8d9db]">
              <img src="/assets/work-arrow-right.svg" alt="" className="size-[12px]" />
            </div>
          </div>
        </div>
      </section>

      <section
        ref={clientsRef}
        className={`w-full px-[80px] pb-[140px] pt-[120px] transition-colors duration-500 ${clientsDimmed ? "bg-[#e3e4e5]" : "bg-white"
          }`}
      >
        <div className="mx-auto flex w-[1060px] flex-col items-center gap-[40px]">
          <h2 className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[48px] font-bold leading-[1.2] tracking-[0.48px] text-[#0c0c0d]">
            Our Client
          </h2>
          <div className="flex w-full flex-col gap-[40px]">
            <div className="flex w-full items-center justify-between gap-[80px]">
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-melcion.png"
                  alt="Melcion Chassagne"
                  className="h-[180px] w-[180px] rounded-[4px] bg-white object-contain"
                />
              </div>
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-transparent.svg"
                  alt="Transparent"
                  className="h-[40px] w-[180px] object-contain"
                />
              </div>
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-plp.png"
                  alt="PLP"
                  className="h-[47px] w-[200px] rounded-[4px] bg-white object-contain"
                />
              </div>
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-oxford.png"
                  alt="Oxford Scholastica Academy"
                  className="h-[98px] w-[180px] object-contain grayscale"
                />
              </div>
            </div>
            <div className="flex w-full items-center justify-center gap-[80px]">
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-gembani.png"
                  alt="Gembani"
                  className="h-[165px] w-[164px] object-contain"
                />
              </div>
              <div className="flex size-[205px] items-center justify-center">
                <div className="flex h-[98px] w-[180px] flex-col justify-between overflow-hidden rounded-[4px] bg-white">
                  <img
                    src="/assets/client-mgm-top.png"
                    alt=""
                    className="h-[45px] w-full object-contain"
                  />
                  <img
                    src="/assets/client-mgm-bottom.png"
                    alt=""
                    className="h-[45px] w-full object-contain"
                  />
                </div>
              </div>
              <div className="flex size-[205px] items-center justify-center">
                <img
                  src="/assets/client-lehasard.png"
                  alt="Le Hasard Ludique"
                  className="h-[120px] w-[180px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={teamRef}
        className="relative z-10 -mt-[120px] w-full bg-[#f2f2f2] px-[80px] pb-[60px] pt-[120px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-start justify-between gap-[40px]">
          <h2 className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[48px] font-bold leading-[1.2] tracking-[0.48px] text-[#0c0c0d]">
            Team Member
          </h2>
          <div className="flex items-center gap-[40px]">
            <div className="flex flex-col gap-[30px]">
              <div className="relative h-[500px] w-[400px] overflow-hidden rounded-[24px]">
                <img
                  src="/assets/team-eugenie.png"
                  alt="Eugenie Ordonneau"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 rounded-[24px] bg-black mix-blend-saturation" />
              </div>
              <div className="flex flex-col gap-[12px]">
                <p className="text-[22px] font-medium leading-[1.4] tracking-[0.22px] text-[#53565a]">
                  Funder / Sr Engineer
                </p>
                <p className="text-[40px] font-medium leading-[1.2] tracking-[0.4px] text-[#0c0c0d]">
                  Eugenie Ordonneau
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-[30px]">
              <div className="relative h-[500px] w-[400px] overflow-hidden rounded-[24px]">
                <img
                  src="/assets/team-arthur.png"
                  alt="Arthur Police"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 rounded-[24px] bg-black mix-blend-saturation" />
              </div>
              <div className="flex flex-col gap-[12px]">
                <p className="text-[22px] font-medium leading-[1.4] tracking-[0.22px] text-[#53565a]">
                  Engineer
                </p>
                <p className="text-[40px] font-medium leading-[1.2] tracking-[0.4px] text-[#0c0c0d]">
                  Arthur Police
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f2f2f2] px-[80px] pb-[160px] pt-[120px] text-center text-black">
        <div className="mx-auto flex w-[1060px] flex-col items-center gap-[32px]">
          <p className="font-['Cabinet_Grotesk_Variable',sans-serif] text-[100px] font-normal leading-[1.1] tracking-[1px]">
            We’re here to help!
          </p>
          <p className="cta-underline font-['Cabinet_Grotesk_Variable',sans-serif] text-[100px] font-medium leading-[1.1] tracking-[1px]">
            Get in touch
          </p>
        </div>
      </section>
    </main>
  )
}
