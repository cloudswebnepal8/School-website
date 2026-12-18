function ProgramCard({ title, description }) {
  return (
    <div className=" p-10 rounded-xl border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-600 mt-3">{description}</p>
    </div>
  );
}

export default ProgramCard;
