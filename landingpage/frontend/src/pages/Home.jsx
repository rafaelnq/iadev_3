import { Icons } from '../components/icons';

export default function Home() {
  return (
    <div className="bg-white relative w-full min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative h-[682px]">
        <div className="absolute bg-[#ffeaf5] h-[682px] right-0 top-0 w-[710px] max-w-[50%]">
          <div className="absolute flex h-[654px] items-center justify-center left-[-173px] top-[114px] w-[905px]">
            <div className="rotate-180 scale-y-[-1]">
              <img
                src="/assets/logo.png"
                alt="Hero"
                className="h-[654px] w-[905px] object-contain"
              />
            </div>
          </div>

          {/* Floating Cards */}
          <div className="absolute bg-white flex items-center gap-[19px] h-[71px] left-[447px] px-[27px] rounded-[56px] shadow-float top-[256px]">
            <Icons.House className="w-[30.65px] h-[30.65px]" />
            <p className="font-metropolis font-bold text-[18px] text-[#343434]">Home Loan</p>
          </div>

          <div className="absolute bg-white flex items-center gap-[19px] h-[71px] left-[-71px] px-[27px] rounded-[55px] shadow-float top-[144px]">
            <Icons.Car className="w-[30.65px] h-[30.65px]" />
            <p className="font-metropolis font-bold text-[18px] text-[#343434]">Car Loans</p>
          </div>
        </div>

        {/* Header */}
        <div className="absolute left-[135px] top-[27px] h-[53px] w-[109px]">
          <img src="/assets/logo-ipdc.png" alt="IPDC Finance" className="w-full h-full object-contain" />
        </div>

        <button className="absolute bg-primary px-[20px] py-[8px] right-[136px] rounded-[4px] top-[35px]">
          <span className="font-rubik font-medium text-[12px] text-white tracking-[2px]">iSERVICE</span>
        </button>

        <nav className="absolute flex items-center justify-between left-[380px] top-[41px] w-[823px]">
          <div className="flex items-center justify-between w-[620px] font-metropolis font-semibold text-[12px] text-black-100 tracking-[2px] uppercase">
            <a href="#retail" className="hover:text-primary transition-colors">Retail</a>
            <a href="#sme" className="hover:text-primary transition-colors">SME</a>
            <a href="#corporate" className="hover:text-primary transition-colors">Corporate</a>
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#covid" className="hover:text-primary transition-colors">Covid 19</a>
            <a href="#campaigns" className="hover:text-primary transition-colors">Campgains</a>
          </div>
          <Icons.Magnifier className="w-[24px] h-[24px] cursor-pointer" />
        </nav>

        {/* Hero Content */}
        <div className="absolute left-[135px] top-[222px]">
          <h1 className="font-metropolis font-black text-[63px] leading-[68px] text-black-100">
            Chase Your<br />Dream with us
          </h1>
        </div>

        <p className="absolute font-metropolis font-medium text-[16px] leading-[22px] left-[135px] text-black-60 top-[381px] w-[380px]">
          The harder you work for something, the greater you'll feel when you achieve it.
        </p>

        {/* CTA Buttons */}
        <div className="absolute flex gap-[20px] items-center left-[135px] top-[463px]">
          <button className="bg-primary h-[46px] px-[20px] rounded-[4px] hover:bg-primary-80 transition-colors">
            <span className="font-metropolis font-semibold text-[12px] text-white tracking-[2px] uppercase">
              Apply Online
            </span>
          </button>
          <button className="border border-primary h-[46px] px-[20px] rounded-[4px] hover:bg-primary-12 transition-colors">
            <span className="font-metropolis font-semibold text-[12px] text-primary tracking-[2px] uppercase">
              Loan Caclulator
            </span>
          </button>
        </div>

        {/* Contact Info */}
        <div className="absolute flex items-center gap-[11px] left-[135px] top-[694px]">
          <Icons.Phone className="w-[24px] h-[24px]" />
          <span className="font-metropolis font-semibold text-[17px] text-black-100 tracking-[1px]">16519</span>

          <div className="h-[24px] w-[1px] bg-black-20 mx-[20px]" />

          <div className="flex gap-[16px]">
            <Icons.Facebook className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
            <Icons.YouTube className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
            <Icons.LinkedIn className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
            <Icons.Instagram className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>
      </div>

      {/* Creating Extraordinary Customer Experience Section */}
      <section className="py-[100px] px-[135px]">
        <h2 className="font-metropolis font-bold text-[36px] leading-[43px] text-[#343434] text-center mb-[20px]">
          Creating Extraordinary Customer Experience
        </h2>
        <p className="font-metropolis font-medium text-[16px] leading-[22px] text-black-40 text-center max-w-[660px] mx-auto mb-[80px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam bibendum eget morbi dignissim eu pharetra consequat montes, sagittis.
        </p>

        {/* Features Grid - Row 1 */}
        <div className="grid grid-cols-4 gap-[50px] mb-[50px]">
          <FeatureCard
            icon={<Icons.CircleLayer className="w-[37px] h-[37px]" />}
            title="Integrity"
            description="Displaying the highest level of Integrity in the way we conduct our business"
          />
          <FeatureCard
            icon={<SceneryIcon />}
            title="Demonstrate"
            description="Demonstrating a strong Will to Win in the market place"
          />
          <FeatureCard
            icon={<ObjectUngroupIcon />}
            title="Diversity"
            description="Promoting Diversity in the work place and community"
          />
          <FeatureCard
            icon={<UserArrowsIcon />}
            title="Teamwork"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. A semper aenean id pen"
          />
        </div>

        {/* Features Grid - Row 2 */}
        <div className="grid grid-cols-4 gap-[50px]">
          <FeatureCard
            icon={<Icons.CircleLayer className="w-[37px] h-[37px]" />}
            title="Collaboration"
            description="Displaying the highest level of Integrity in the way we conduct our business"
          />
          <FeatureCard
            icon={<RocketIcon />}
            title="Technology"
            description="Harnessing the power of Technology to deliver better customer experience"
          />
          <FeatureCard
            icon={<BagIcon />}
            title="Corporate"
            description="Setting the standard for the best Corporate Citizenship in the communities we work"
          />
          <FeatureCard
            icon={<CubeIcon />}
            title="Digital"
            description="Setting the standard for the best Corporate Citizenship in the communities we work"
          />
        </div>
      </section>

      {/* Business Partners Section */}
      <section className="bg-[rgba(252,224,239,0.2)] py-[78px] px-[135px]">
        <h2 className="font-metropolis font-medium text-[23px] text-[#343434] tracking-[2.1px] text-center mb-[70px]">
          BUSINESS PARTNERS
        </h2>
        <div className="flex items-center justify-between max-w-[1170px] mx-auto">
          <img src="/assets/partner1.png" alt="Partner" className="h-[110px] w-auto object-contain" />
          <img src="/assets/partner2.png" alt="Partner" className="h-[110px] w-auto object-contain" />
          <img src="/assets/partner3.png" alt="Partner" className="h-[110px] w-auto object-contain" />
          <img src="/assets/partner4.png" alt="Partner" className="h-[110px] w-auto object-contain" />
        </div>
      </section>

      {/* IPDC At A Glance Section */}
      <section className="relative h-[610px]">
        <div className="absolute left-0 top-0 w-[43%] h-full">
          <img src="/assets/picture.png" alt="IPDC" className="w-full h-full object-cover" />
        </div>
        <div className="absolute left-[728px] top-[140px] max-w-[512px]">
          <h2 className="font-metropolis font-bold text-[32px] leading-[38px] text-[#343434] mb-[10px]">
            IPDC AT A GLANCE
          </h2>
          <p className="font-metropolis font-medium text-[16px] leading-[29px] text-black-60 mb-[44px]">
            IPDC Finance Limited (previously known as "Industrial Promotion and Development Company of Bangladesh Limited") is the first private sector financial institution of the country established in 1981 by a distinguished group of shareholders namely International Finance Corporation (IFC), USA, German Investment and Development Company (DEG), Germany, The Aga Khan Fund for Economic Development (AKFED), Switzerland, Commonwealth Development Corporation (CDC), UK and the Government of Bangladesh
          </p>
          <div className="flex items-center gap-[7px] cursor-pointer group">
            <span className="font-metropolis font-medium text-[19px] text-primary group-hover:underline">Read More</span>
            <Icons.ArrowRight className="w-[29px] h-[29px]" />
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="bg-[#fef9fc] py-[106px] px-[135px]">
        <h2 className="font-metropolis font-bold text-[36px] leading-[43px] text-[#343434] text-center mb-[20px]">
          Our Services
        </h2>
        <p className="font-metropolis font-medium text-[16px] leading-[22px] text-black-40 text-center mb-[86px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam, dapibus mattis vel feugiat erat tortor eleifend.
        </p>

        <div className="grid grid-cols-4 gap-[50px] max-w-[1170px] mx-auto">
          <ServiceCard
            image="/assets/image.png"
            title="IPDC SAVING SCHEMES"
          />
          <ServiceCard
            image="/assets/product1.png"
            title="IPDC Personal loan"
          />
          <ServiceCard
            image="/assets/product2.png"
            title="IPDC Deposit schemes"
          />
          <ServiceCard
            image="/assets/product3.png"
            title="IPDC auto loan"
          />
        </div>
      </section>

      {/* Our Best Results Section */}
      <section className="py-[100px] px-[135px]">
        <h2 className="font-metropolis font-bold text-[36px] leading-[43px] text-[#343434] text-center mb-[20px]">
          Our best results for the year
        </h2>
        <p className="font-metropolis font-medium text-[16px] leading-[22px] text-black-40 text-center max-w-[550px] mx-auto mb-[80px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam, dapibus mattis vel feugiat erat tortor eleifend.
        </p>

        <div className="max-w-[1170px] mx-auto space-y-[55px]">
          {/* Row 1 */}
          <div className="grid grid-cols-4 gap-[50px]">
            <StatCard value="57.6 bn" label="LOAN PORTFOLIO" isPrimary />
            <StatCard value="0.95%" label="CLASSIFIED LOAN PORTFOLIO" />
            <StatCard value="388.5%" label="CLASSIFIED LOAN Coverage" />
            <StatCard value="50.4 bn" label="Deposit" />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-4 gap-[50px]">
            <StatCard value="6.1 bn" label="Shareholders equity" />
            <StatCard value="18.51%" label="Capital Adequacy Ratio" />
            <StatCard value="8.5 bn" label="Market Capitalization" />
            <StatCard value="AAA" label="Credit Rating" />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#fef9fc] py-[80px] px-[135px]">
        <h2 className="font-metropolis font-bold text-[36px] leading-[43px] text-[#343434] text-center mb-[20px]">
          Newsletter
        </h2>
        <p className="font-metropolis font-medium text-[16px] leading-[22px] text-black-40 text-center mb-[40px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ac quis aliquam arcu lacus.
        </p>

        <div className="flex gap-[11px] justify-center max-w-[500px] mx-auto">
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 bg-white border border-black-20 px-[15px] py-[12px] rounded-[4px] font-metropolis font-medium text-[16px] focus:outline-none focus:border-primary"
          />
          <button className="bg-primary px-[24px] py-[13px] rounded-[4px] hover:bg-primary-80 transition-colors">
            <span className="font-metropolis font-semibold text-[12px] text-white tracking-[2px] uppercase">
              Subscribe
            </span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-[60px] px-[135px]">
        <div className="flex justify-between max-w-[1170px] mb-[40px]">
          <div className="w-[180px]">
            <h3 className="font-metropolis font-semibold text-[18px] text-text mb-[32px]">
              About the company
            </h3>
            <p className="font-metropolis font-medium text-[14px] leading-[22px] text-black-60 mb-[26px]">
              Learn To Love Growth And Change And You Will Be A Success. Microsoft Patch
            </p>
            <div className="flex gap-[16px]">
              <Icons.Facebook className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
              <Icons.YouTube className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
              <Icons.LinkedIn className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
              <Icons.Instagram className="w-[24px] h-[24px] cursor-pointer hover:opacity-80 transition-opacity" />
            </div>
          </div>

          <div className="w-[140px]">
            <h3 className="font-metropolis font-semibold text-[18px] text-text mb-[32px]">About</h3>
            <ul className="space-y-[10px]">
              <FooterLink text="IPDC at a Glance" />
              <FooterLink text="Mission, VIsion & Values" />
              <FooterLink text="Corporate Governanace" />
              <FooterLink text="Shareholders" />
              <FooterLink text="Investor Relations" />
            </ul>
          </div>

          <div className="w-[140px]">
            <h3 className="font-metropolis font-semibold text-[18px] text-text mb-[32px]">Get Started</h3>
            <ul className="space-y-[10px]">
              <FooterLink text="Career" />
              <FooterLink text="Contact Us" />
              <FooterLink text="Government Securities" />
              <FooterLink text="Examples" />
              <FooterLink text="NIS" />
            </ul>
          </div>

          <div className="w-[140px]">
            <h3 className="font-metropolis font-semibold text-[18px] text-text mb-[32px]">Products</h3>
            <ul className="space-y-[10px]">
              <FooterLink text="CSR Activities" />
              <FooterLink text="Green Banking" />
              <FooterLink text="News" />
              <FooterLink text="Ongoing Campgain" />
              <FooterLink text="Updates" />
            </ul>
          </div>

          <div className="flex items-start gap-[11px]">
            <Icons.Phone className="w-[24px] h-[24px]" />
            <span className="font-metropolis font-semibold text-[17px] text-black-100 tracking-[1px]">16519</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Components
function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-[24px] rounded-[8px] shadow-card">
      <div className="mb-[18px]">{icon}</div>
      <h3 className="font-metropolis font-bold text-[22px] text-text mb-[10px]">{title}</h3>
      <p className="font-metropolis font-medium text-[14px] leading-[24px] text-black-40">{description}</p>
    </div>
  );
}

function ServiceCard({ image, title }) {
  return (
    <div className="rounded-[9px] overflow-hidden">
      <div className="h-[365px] mb-[22px]">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-[9px]" />
      </div>
      <div className="flex items-center justify-between gap-[22px]">
        <h3 className="flex-1 font-metropolis font-semibold text-[21px] leading-[35px] text-text tracking-[1px] uppercase">
          {title}
        </h3>
        <Icons.ArrowCircleRight className="w-[37px] h-[37px] flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity" />
      </div>
    </div>
  );
}

function StatCard({ value, label, isPrimary }) {
  const parts = value.split(' ');
  const mainValue = parts[0];
  const suffix = parts[1];

  return (
    <div className="text-center">
      <p className={`font-metropolis font-bold text-[40px] leading-[43px] mb-[8px] ${isPrimary ? 'text-primary' : 'text-[#343434]'}`}>
        {mainValue} {suffix && <span className="text-[30px]">{suffix}</span>}
      </p>
      <p className="font-metropolis font-medium text-[16px] leading-[25px] text-black-60 tracking-[1px] uppercase">
        {label}
      </p>
    </div>
  );
}

function FooterLink({ text }) {
  return (
    <li>
      <a href="#" className="font-metropolis font-medium text-[14px] leading-[22px] text-black-60 hover:text-primary transition-colors">
        {text}
      </a>
    </li>
  );
}

// Additional Icon Components
function SceneryIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <circle cx="22" cy="12" r="3" fill="#FCE0EF" />
      <path d="M3 25L10 18L15 23L22 16L34 28V31H3V25Z" fill="#F899CC" />
      <path d="M15 28L18 25L25 32H3L8 27L15 28Z" fill="#ED017F" />
      <circle cx="10" cy="24" r="2" fill="#FCE0EF" />
    </svg>
  );
}

function ObjectUngroupIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <rect x="3" y="3" width="12" height="12" rx="2" fill="#F467B2" />
      <rect x="12" y="12" width="12" height="12" rx="2" fill="#ED017F" />
      <circle cx="7" cy="7" r="3" fill="#FCE0EF" />
      <rect x="18" y="18" width="8" height="8" rx="1" fill="#F467B2" />
      <circle cx="20" cy="28" r="2" fill="#FCE0EF" />
      <rect x="14" y="24" width="6" height="6" rx="1" fill="#F467B2" />
      <circle cx="25" cy="22" r="2" fill="#FCE0EF" />
    </svg>
  );
}

function UserArrowsIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <circle cx="18.5" cy="11" r="4" fill="#ED017F" />
      <path d="M26 31L29 28M29 28L32 31M29 28V20" stroke="#F899CC" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 15L13 12M13 12L10 9M13 12H5" stroke="#F467B2" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 28C12 24 14.5 21 18.5 21C22.5 21 25 24 25 28" stroke="#F13499" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <path d="M18.5 3C18.5 3 28 6 28 15L24 18L20 16L18 20L15 16C15 16 5 13 5 7L18.5 3Z" fill="#ED017F" />
      <circle cx="20" cy="12" r="2" fill="#F899CC" />
      <path d="M12 22L8 26L10 30L14 28L12 22Z" fill="#F899CC" />
      <path d="M24 22L28 26L26 30L22 28L24 22Z" fill="#F899CC" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <path d="M3 12H34V32C34 33 33 34 32 34H5C4 34 3 33 3 32V12Z" fill="#ED017F" />
      <path d="M12 9V12H25V9C25 6 23 4 20 4H17C14 4 12 6 12 9Z" fill="#F899CC" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg className="w-[37px] h-[37px]" viewBox="0 0 37 37" fill="none">
      <path d="M18.5 3L31 10V27L18.5 34L6 27V10L18.5 3Z" fill="none" stroke="#ED017F" strokeWidth="2" />
      <path d="M18.5 11L26 15V23L18.5 27L11 23V15L18.5 11Z" fill="#F899CC" />
      <path d="M18.5 3V11M18.5 11L26 15M18.5 11L11 15M6 10L18.5 17M31 10L18.5 17M18.5 27V34" stroke="#FCE0EF" strokeWidth="2" />
    </svg>
  );
}
