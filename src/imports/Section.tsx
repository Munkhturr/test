import svgPaths from "./svg-9r4l87al4h";
import imgSymbolAllaincePng1 from "../assets/45348f1cde110c9ebae7cf2871166588002d4d45.png";

function Container() {
  return <div className="bg-[#0075b4] blur-[100px] filter h-[348px] rounded-[1.67772e+07px] w-[668px]" data-name="Container" />;
}

function Container1() {
  return <div className="bg-[#44bba4] blur-[100px] filter h-[278px] rounded-[1.67772e+07px] w-[569.909px]" data-name="Container" />;
}

function Container2() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] blur-[80px] filter h-[298.896px] left-[229.29px] opacity-30 rounded-[1.67772e+07px] top-[99.55px] w-[688.423px]" data-name="Container" />;
}

function Container3() {
  return (
    <div className="absolute h-[498px] left-0 opacity-60 top-0 w-[1147px]" data-name="Container">
      <div className="absolute flex h-[730.366px] items-center justify-center left-[-358.02px] top-[-394.18px] w-[704.042px]" style={{ "--transform-inner-width": "668", "--transform-inner-height": "348" } as React.CSSProperties}>
        <div className="flex-none rotate-[311.665deg]">
          <Container />
        </div>
      </div>
      <div className="absolute bottom-[-216.59px] flex h-[590.592px] items-center justify-center right-[-419.52px] w-[607.524px]" style={{ "--transform-inner-width": "569.90625", "--transform-inner-height": "278" } as React.CSSProperties}>
        <div className="flex-none rotate-[317.351deg]">
          <Container1 />
        </div>
      </div>
      <Container2 />
      <div className="absolute h-[475px] left-[26px] top-[-147px] w-[414px]" data-name="symbol allaince.png 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgSymbolAllaincePng1} />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[#f0f6f6] h-[498px] left-0 overflow-clip top-0 w-[1147px]" data-name="Container">
      <Container3 />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[40px] left-[32px] top-0 w-[960px]" data-name="Heading 2">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[40px] left-[480.43px] text-[#0075b4] text-[36px] text-center top-0 translate-x-[-50%] w-[468px]">Зээлийн хүсэлт илгээх?</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[28px] left-[176px] top-[56px] w-[672px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[335.66px] not-italic text-[20px] text-[rgba(0,117,180,0.8)] text-center text-nowrap top-[-0.5px] translate-x-[-50%] whitespace-pre">Зээлийн хүсэлт илгээх - trust_fast_response</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[181.07px] size-[16px] top-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#0075b4] h-[48px] left-[166.56px] rounded-[1.67772e+07px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] top-0 w-[213.07px]" data-name="Button">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-[91px] not-italic text-[18px] text-center text-nowrap text-white top-[10px] translate-x-[-50%] whitespace-pre">Зээл хүсэлт өгөх</p>
      <Icon />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[rgba(0,117,180,0.1)] border border-[rgba(0,117,180,0.3)] border-solid h-[50px] left-[403.63px] rounded-[1.67772e+07px] top-0 w-[389.797px]" data-name="Button">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-[194px] not-italic text-[#0075b4] text-[18px] text-center text-nowrap top-[10px] translate-x-[-50%] whitespace-pre">{`Холбоо барих & Салбарын мэдээлэл`}</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[50px] left-[32px] top-[124px] w-[960px]" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3b957700} id="Vector" stroke="var(--stroke-0, #0075B4)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[47.5px] not-italic text-[14px] text-[rgba(0,117,180,0.8)] text-center text-nowrap top-[0.5px] tracking-[-0.1504px] translate-x-[-50%] whitespace-pre">trust_licensed</p>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[237.35px] top-0 w-[122.625px]" data-name="Home">
      <Icon1 />
      <Text />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p8e86300} id="Vector" stroke="var(--stroke-0, #0075B4)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[67.5px] not-italic text-[14px] text-[rgba(0,117,180,0.8)] text-center text-nowrap top-[0.5px] tracking-[-0.1504px] translate-x-[-50%] whitespace-pre">trust_fast_response</p>
      </div>
    </div>
  );
}

function Home1() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[391.98px] top-0 w-[161.883px]" data-name="Home">
      <Icon2 />
      <Text1 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3ac0b600} id="Vector" stroke="var(--stroke-0, #0075B4)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.66667" />
          <path d={svgPaths.p3c797180} id="Vector_2" stroke="var(--stroke-0, #0075B4)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[54.5px] not-italic text-[14px] text-[rgba(0,117,180,0.8)] text-center text-nowrap top-[0.5px] tracking-[-0.1504px] translate-x-[-50%] whitespace-pre">trust_customers</p>
      </div>
    </div>
  );
}

function Home2() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[585.86px] top-0 w-[136.789px]" data-name="Home">
      <Icon3 />
      <Text2 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute h-[20px] left-[32px] top-[222px] w-[960px]" data-name="Container">
      <Home />
      <Home1 />
      <Home2 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[242px] left-[61.5px] top-[128px] w-[1024px]" data-name="Container">
      <Heading />
      <Paragraph />
      <Container5 />
      <Container6 />
    </div>
  );
}

export default function Section() {
  return (
    <div className="relative size-full" data-name="Section">
      <Container4 />
      <Container7 />
    </div>
  );
}