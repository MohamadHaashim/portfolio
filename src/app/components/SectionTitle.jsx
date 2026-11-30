/* Centered section header. Pass light on dark backgrounds (e.g. the mobile Resume video). */
export default function SectionTitle({ title, light = false }) {
  return (
    <div className="w-full flex justify-center text-center mb-5">
      <h2
        className={`text-3xl font-bold text-center inline-block relative pb-2 ${
          light ? "text-white" : "text-black"
        }`}
      >
        {title}
        <span className="absolute left-0 bottom-0 w-full h-[3px] bg-gradient-to-r from-[#fba85a] to-[#f87295] rounded-full"></span>
      </h2>
    </div>
  );
}
