import ProgramCard from "./ProgramCard";

function Program() {
  return (
    <section id="program" className="pb-10 ">
      <h1 className="text-[28px] md:text-5xl item-center text-center pt-10">
        Programs designed for growth
      </h1>
      <p className="text-[18px] text-gray-600 item-center text-center pt-4">
        Every stage carefully structured for development
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 m-10">
        <ProgramCard
          title="Nursery"
          description="Building early learning skills through fun activities."
        />
        <ProgramCard
          title="Kindergarten"
          description="Preparing children for formal education with engaging lessons."
        />
        <ProgramCard
          title="Primary School"
          description="Providing a strong academic foundation for lifelong learning."
        />
      </div>
    </section>
  );
}
export default Program;
