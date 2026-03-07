import React from "react";


const partners = [
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1754302008_TMaartWAiE.webp?v=1768911453009", alt: "Sybrid" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1746265365_ykpmOh2y4B.webp?v=1768911453009", alt: "Ufone" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1746265677_z8PGfZ4iAP.webp?v=1768911453009", alt: "Alfalah Insurance" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1746265385_b268nLBy9v.webp?v=1768911453009", alt: "easypaisa" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1746266255_ZNqPhWP3l9.webp?v=1768911453009", alt: "Faysal Bank" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722249302_pc0FRu0CLk.webp?v=1768911453009", alt: "Jubilee Life" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1721298500_XXw52qPcHo.webp?v=1768911453009", alt: "Faysal Bank" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248287_bM7yZgnLDT.webp?v=1768911453009", alt: "Zong" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722250852_Njn1tesThE.webp?v=1768911453009", alt: "Jazz" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722247974_67C3zLOA8x.webp?v=1768911453009", alt: "LUMS" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1763546290_2Uk0j9Q0dL.webp?v=1768911453009", alt: "Mobilink Microfinance Bank" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248073_NTrTw8STv8.webp?v=1768911453009", alt: "HBL" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715781471_DU8zV0JPA1.webp?v=1768911453009", alt: "Bank Alfalah Limited" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248256_sspFWhT3Xy.webp?v=1768911453009", alt: "TCS" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715683038_teybldiMJz.webp?v=1768911453009", alt: "Samba Bank" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715781201_ZPRPIKfCTl.webp?v=1768911453009", alt: "Shell Pakistan" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248929_7sLo83a2tx.webp?v=1768911453009", alt: "Infini" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248178_4SKBnUtDXS.webp?v=1768911453009", alt: "InDrive" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1720522318_35Ao3oaC1M.webp?v=1768911453009", alt: "USAID" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248156_Ny4xAd7vA7.webp?v=1768911453009", alt: "IGI Insurance" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1722248125_BHBcuwCqkP.webp?v=1768911453009", alt: "ibex" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715781118_FnWDi1Chpz.webp?v=1768911453009", alt: "Beiersdorf Pakistan" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1716214136_wHamppNkAD.webp?v=1768911453009", alt: "RAK Services" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715244293_IeeUy2tJxC.webp?v=1768911453009", alt: "Maqsad" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715244422_PnSBRsuwEz.webp?v=1768911453009", alt: "Gaper" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1720522421_5hNZJwNVx6.webp?v=1768911453009", alt: "FHM Engage" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715781268_zQK1sfkDBQ.webp?v=1768911453009", alt: "Byonyks" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715244009_pXAq5fKXe3.webp?v=1768911453009", alt: "BlinkCo" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1715244380_wecRRECK5X.webp?v=1768911453009", alt: "Glowfish Labs" },
  { src: "https://d1t78adged64l7.cloudfront.net/images/companies/1753359511_cBU75qfq9O.webp?v=1768911453009", alt: "The Chakor" }
];


export default function PartnerCarousel() {
  return (
    <div className="w-290 mx-auto overflow-hidden mb-8">
      <div className="relative">
        <div className="grid grid-rows-2 grid-flow-col animate-marquee">
          {[...partners, ...partners].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center
                         w-61.5 h-40.25
                         bg-[rgba(96,96,255,0.03)]
                         border border-[rgba(96,96,255,0.07)]
                         p-4 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="max-h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
