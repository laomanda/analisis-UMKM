import hero from '../../../assets/hero.webp';

export function HeroPreviewCard() {
  return (
    <div className="hero-fade-up relative mx-auto mt-3 w-full max-w-[21rem] [animation-delay:120ms] sm:max-w-[23rem] md:ml-auto md:mr-0 md:mt-0 md:max-w-[26rem] lg:max-w-[29rem] xl:max-w-[31rem]">
      <div
        className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(circle_at_50%_35%,rgba(16,185,129,0.22),transparent_62%),linear-gradient(135deg,rgba(220,252,231,0.65),rgba(224,242,254,0.62))] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[34px] border border-white/80 bg-white/[0.78] p-2.5 shadow-[0_22px_58px_rgba(15,23,42,0.13)] backdrop-blur">
        <div className="rounded-[29px] border border-[var(--border)] bg-white p-2">
          <img
            src={hero}
            alt="Ilustrasi pemilik UMKM menggunakan WarasUsaha"
            className="aspect-[3/4] w-full rounded-[24px] object-cover"
          />
        </div>
      </div>

    </div>
  );
}
