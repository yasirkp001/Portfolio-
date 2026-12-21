import Image from "next/image";

export function Portrait() {
  return (
    <figure className="relative my-3 w-[min(75vw,380px)] -rotate-3 self-center justify-self-center bg-[#fffefa] p-[3.2%] shadow-[0_2px_4px_#25190912,0_14px_35px_-10px_#25190938] ring-1 ring-black/5 wide:row-span-2 wide:w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:-rotate-1">
      <div className="relative aspect-square overflow-hidden bg-[#ded3c8]">
        <Image
          src="/yasir-studio.png"
          fill
          alt="Muhammed Yasir KP"
          sizes="(max-width: 510px) 82vw, (max-width: 780px) 415px, (max-aspect-ratio: 4/5) 415px, 35vw"
          className="origin-bottom scale-[1.09] object-cover grayscale contrast-110"
        />
      </div>
      <span aria-hidden="true" className="portrait-tape" />
    </figure>
  );
}
