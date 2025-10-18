export const SkillsCard = ({ skill, icon, type }) => {
  return (
    <div className="flex items-center gap-2 text-gray-400 border border-gray-700 rounded-md p-2 w-32 mb-2 hover:bg-gray-800 hover:text-white transition-colors">
      <box-icon type={type} name={icon} className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
      <p className="pointer-events-none">{skill}</p>
    </div>
  )
}
